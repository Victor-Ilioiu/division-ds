// Reads each component's real props from the TypeScript program, so a docs table can be checked
// against them. Used by src/components/docs/meta.test.ts and scripts/build-agent-docs.mjs.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

export const TIERS = ['atoms', 'molecules', 'organisms']

/** The Type cell of a row that documents a prop as deliberately not offered. */
export const NOT_OFFERED = '—'

/** Every component folder: `{ tier, slug, dir, metaFile, sourceFiles }`. */
export function componentFolders(root) {
  const folders = []
  for (const tier of TIERS) {
    const tierDir = path.join(root, 'src/components', tier)
    for (const slug of fs.readdirSync(tierDir).sort()) {
      const dir = path.join(tierDir, slug)
      if (!fs.statSync(dir).isDirectory()) continue
      const files = fs.readdirSync(dir)
      folders.push({
        tier,
        slug,
        dir,
        metaFile: files.filter(f => f.endsWith('.meta.ts')).map(f => path.join(dir, f))[0],
        sourceFiles: files
          .filter(f => f.endsWith('.tsx') && !f.endsWith('.test.tsx') && !f.endsWith('Docs.tsx'))
          .map(f => path.join(dir, f)),
      })
    }
  }
  return folders
}

export function createProgram(root) {
  const config = ts.readConfigFile(path.join(root, 'tsconfig.app.json'), ts.sys.readFile)
  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root)
  return ts.createProgram(parsed.fileNames, parsed.options)
}

const isOwn = (declaration, root) => {
  const file = path.resolve(declaration.getSourceFile().fileName)
  return file.startsWith(path.resolve(root, 'src')) && !file.includes('node_modules')
}

/** What a tier's barrel exports from each folder: `{ [slug]: { values, types } }`. The barrel is
 *  the public surface; anything a component file exports for its neighbours only is not in it. */
export function publicExports(root, tier) {
  const file = path.join(root, 'src/components', tier, 'index.ts')
  const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true)
  const bySlug = {}
  for (const statement of source.statements) {
    if (!ts.isExportDeclaration(statement) || !statement.exportClause || !statement.moduleSpecifier) continue
    const slug = statement.moduleSpecifier.text.split('/')[1]
    const entry = (bySlug[slug] ??= { values: [], types: [], from: [] })
    entry.from.push(statement.moduleSpecifier.text)
    for (const element of statement.exportClause.elements) {
      const isType = statement.isTypeOnly || element.isTypeOnly
      entry[isType ? 'types' : 'values'].push(element.name.text)
    }
  }
  return { ...bySlug, ...OUTSIDE_BARREL[tier] }
}

/** Components deliberately not re-exported by their tier's barrel, because a barrel import would
 *  put a heavy library in every screen that imports the barrel. They are still public: their docs
 *  page gives the direct import. */
const OUTSIDE_BARREL = {
  organisms: {
    terminal: { values: ['Terminal'], types: ['TerminalHandle', 'TerminalProps', 'TerminalStatus'], from: ['./terminal/Terminal'] },
  },
}

/** What a folder's files export, read from the type checker:
 *  - `components[name] = { all, own }` for everything callable with a props object. `all` is every
 *    prop the type accepts; `own` is the subset declared in this repository, which is what a docs
 *    table has to cover (nobody lists every native attribute). A prop typed `never` is one a
 *    union member forbids, not one it takes, so it is in neither.
 *  - `types[name] = [members]` for exported object types, such as the options a hook takes. */
export function exportsOfFolder(program, root, sourceFiles) {
  const checker = program.getTypeChecker()
  const components = {}
  const types = {}
  for (const file of sourceFiles) {
    const source = program.getSourceFile(file)
    const moduleSymbol = source && checker.getSymbolAtLocation(source)
    if (!moduleSymbol) continue
    for (const exported of checker.getExportsOfModule(moduleSymbol)) {
      const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported
      if (symbol.flags & (ts.SymbolFlags.TypeAlias | ts.SymbolFlags.Interface)) {
        types[exported.name] = checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(symbol)).map(p => p.name)
        continue
      }
      const declaration = symbol.valueDeclaration
      if (!declaration || !/^[A-Z]/.test(exported.name)) continue
      const signature = checker.getTypeOfSymbolAtLocation(symbol, declaration).getCallSignatures()[0]
      if (!signature || signature.parameters.length === 0) continue
      const propsType = checker.getTypeOfSymbolAtLocation(signature.parameters[0], declaration)
      const all = new Set()
      const own = new Set()
      for (const member of propsType.isUnion() ? propsType.types : [propsType]) {
        for (const prop of checker.getPropertiesOfType(member)) {
          const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(prop, declaration))
          if (type.flags & ts.TypeFlags.Never) continue
          all.add(prop.name)
          if ((prop.declarations ?? []).some(d => isOwn(d, root))) own.add(prop.name)
        }
      }
      components[exported.name] = { all: [...all].sort(), own: [...own].sort() }
    }
  }
  return { components, types }
}

/** The shape of one type, as far as a trait cares: `{ kind: 'boolean' }`, `{ kind: 'enum', values }`
 *  for a union of string or number literals (values as strings, in declaration order), or
 *  `{ kind: 'other' }`. `undefined` and `null` are dropped first, so an optional prop reads the same
 *  as a required one. A union that mixes literals with anything else (`'auto' | number`) is other:
 *  its values cannot be listed. */
export function literalShape(checker, type) {
  const members = (type.isUnion() ? type.types : [type]).filter(
    member => !(member.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null | ts.TypeFlags.Never))
  )
  if (members.length === 0) return { kind: 'other' }
  if (members.every(member => member.flags & (ts.TypeFlags.BooleanLiteral | ts.TypeFlags.Boolean))) {
    return { kind: 'boolean' }
  }
  if (members.every(member => member.isStringLiteral() || member.isNumberLiteral())) {
    return { kind: 'enum', values: members.map(member => String(member.value)) }
  }
  // `boolean | 'indeterminate'` (Checkbox's checked): true and false become values beside the rest.
  if (members.every(member => member.isStringLiteral() || member.isNumberLiteral() || member.flags & ts.TypeFlags.BooleanLiteral)) {
    return {
      kind: 'enum',
      values: members.map(member => (member.flags & ts.TypeFlags.BooleanLiteral ? checker.typeToString(member) : String(member.value))),
    }
  }
  return { kind: 'other' }
}

/** Every prop of each component a folder exports, with its shape and whether this repository
 *  declares it: `{ [component]: { [prop]: { ...shape, own } } }` (see `literalShape`). A prop that a discriminated union
 *  declares in several members (Badge's `tone`, typed `never` where `color` is passed) is the
 *  union of what those members accept, so the values are everything a caller can write. Values
 *  keep their declaration order, which the docs compare as a set. */
export function propShapesOfFolder(program, root, sourceFiles) {
  const checker = program.getTypeChecker()
  const shapes = {}
  for (const file of sourceFiles) {
    const source = program.getSourceFile(file)
    const moduleSymbol = source && checker.getSymbolAtLocation(source)
    if (!moduleSymbol) continue
    for (const exported of checker.getExportsOfModule(moduleSymbol)) {
      const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported
      if (!/^[A-Z]/.test(exported.name)) continue
      // An exported object type (ToastOptions, StatusTrackerItem): its members, so a trait can
      // name the type in appliesTo. `<Name>Props` is the component's own props, read below.
      if (symbol.flags & (ts.SymbolFlags.TypeAlias | ts.SymbolFlags.Interface)) {
        if (exported.name.endsWith('Props')) continue
        const declared = checker.getDeclaredTypeOfSymbol(symbol)
        const location = symbol.declarations?.[0]
        if (location && checker.getPropertiesOfType(declared).length > 0) {
          shapes[exported.name] = propShapes(checker, root, declared, location)
        }
        continue
      }
      const declaration = symbol.valueDeclaration
      if (!declaration) continue
      const signature = checker.getTypeOfSymbolAtLocation(symbol, declaration).getCallSignatures()[0]
      if (!signature || signature.parameters.length === 0) continue
      const propsType = checker.getTypeOfSymbolAtLocation(signature.parameters[0], declaration)
      shapes[exported.name] = propShapes(checker, root, propsType, declaration)
    }
  }
  return shapes
}

/** The members of one props or object type, each with its shape (see `propShapesOfFolder`). */
function propShapes(checker, root, propsType, location) {
  const byProp = {}
  for (const member of propsType.isUnion() ? propsType.types : [propsType]) {
    for (const prop of checker.getPropertiesOfType(member)) {
      const own = (prop.declarations ?? []).some(d => isOwn(d, root))
      const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(prop, location))
      if (type.flags & ts.TypeFlags.Never) continue
      const shape = { ...literalShape(checker, type), own }
      const seen = byProp[prop.name]
      if (!seen) byProp[prop.name] = shape
      else if (seen.kind === 'enum' && shape.kind === 'enum') {
        seen.values = [...new Set([...seen.values, ...shape.values])]
      } else if (seen.kind !== shape.kind) byProp[prop.name] = { kind: 'other', own: seen.own || own }
    }
  }
  return byProp
}

/** One docs row name, in the forms the tables use:
 *  `'...rest'` -> `{ rest: true }`; `'useToast()'` -> `{ call: 'useToast' }`;
 *  `'side (Content)'` -> `{ props: ['side'], part: 'Content' }`;
 *  `'aria-label / aria-labelledby'` -> `{ props: ['aria-label', 'aria-labelledby'] }`. */
export function parseRowName(name) {
  if (name.startsWith('...')) return { rest: true }
  if (name.endsWith('()')) return { call: name.slice(0, -2) }
  const match = name.match(/^(.+) \(([^)]+)\)$/)
  const props = (match ? match[1] : name).split(' / ')
  return match ? { props, part: match[2] } : { props }
}

const pascal = text => text.replace(/(^|\s+)(\w)/g, (_, _space, letter) => letter.toUpperCase())

/** Which export a `(Part)` qualifier names. Tried in order: the part as written, prefixed with
 *  the component's name, `Root` for the component itself, then the one export ending in it
 *  (`Grid` -> `ProductGrid`). Returns `{ kind: 'component' | 'type', name }` or undefined. */
export function resolvePart(part, componentName, { components, types }) {
  const names = [part, componentName + part, pascal(part), componentName + pascal(part)]
  for (const name of names) if (components[name]) return { kind: 'component', name }
  for (const name of names) if (types[name]) return { kind: 'type', name }
  if (part === 'Root' && components[componentName]) return { kind: 'component', name: componentName }
  const ending = Object.keys(components).filter(name => name.endsWith(pascal(part)))
  return ending.length === 1 ? { kind: 'component', name: ending[0] } : undefined
}

/** Every disagreement between one docs props table and the real props, as sentences that say
 *  what to change. An empty array is a pass. `publicNames` is the barrel's value exports for the
 *  folder: an unqualified row is looked up on those, and coverage is asked of those only. */
export function checkPropsTable(meta, folderExports, publicNames) {
  const { components, types } = folderExports
  const publicComponents = publicNames.filter(name => components[name])
  const problems = []
  const listed = new Set()
  for (const row of meta.props) {
    const parsed = parseRowName(row.name)
    if (parsed.rest) continue
    if (parsed.call) {
      if (!publicNames.includes(parsed.call)) {
        problems.push(`"${row.name}": nothing named ${parsed.call} is exported from the barrel.`)
      }
      continue
    }
    let holders = publicComponents
    let members
    if (parsed.part) {
      const target = resolvePart(parsed.part, meta.name, folderExports)
      if (!target) {
        problems.push(`"${row.name}": no export matches the part "${parsed.part}". Name an exported component or type.`)
        continue
      }
      if (target.kind === 'type') members = types[target.name]
      holders = target.kind === 'component' ? [target.name] : []
    }
    const absent = row.type === NOT_OFFERED
    for (const prop of parsed.props) {
      const accepted = members ? members.includes(prop) : holders.some(name => components[name].all.includes(prop))
      if (absent && accepted) problems.push(`"${row.name}" is documented as not offered, but the type accepts it.`)
      if (!absent && !accepted) {
        problems.push(`"${row.name}": no such prop on ${members ? parsed.part : holders.join(', ')}. Remove the row or fix the name.`)
      }
      for (const name of holders) listed.add(`${name}.${prop}`)
    }
  }
  for (const name of publicComponents) {
    for (const prop of components[name].own) {
      if (prop !== 'children' && !listed.has(`${name}.${prop}`)) {
        problems.push(`${name} takes "${prop}", which the props table does not list. Add a row.`)
      }
    }
  }
  return problems
}

/** Boolean props that change what a component does, not how it looks or which state it is in, so
 *  they are not traits. Every other boolean declared in this repository must have one. A new
 *  name here needs its reason. */
export const BEHAVIOUR_ONLY = {
  asChild: 'renders the child element in place of its own; the look is the same',
  defaultChecked: 'the starting value of an uncontrolled checkbox; checked is the state',
  defaultOpen: 'where an uncontrolled overlay starts; open is the state',
  autoFocus: 'where focus lands on mount',
  live: 'whether a screen reader announces it on arrival; nothing on screen changes',
  announceOutput: 'whether a screen reader announces new output; nothing on screen changes',
  creatable: 'whether typing can add a value that is not in the list',
  editableSuggestions: 'whether a suggestion fills the field instead of sending at once',
  shortcut: 'whether a keyboard shortcut opens it',
  closeOnEscape: 'whether Escape closes it',
}

const quoteList = values => values.map(value => `'${value}'`).join(' | ')

/** Every disagreement between one meta's `traits` and the real props, as sentences that say what
 *  to change. An empty array is a pass.
 *
 *  - every union prop declared here, on every public component, has a trait, and every boolean
 *    declared here has one or is in BEHAVIOUR_ONLY; so does every union member of a public object
 *    type the barrel exports (ToastOptions.tone, StatusTrackerItem.status), named in appliesTo;
 *  - a trait's prop exists on each component it applies to, with the trait's kind;
 *  - an enum trait lists exactly the union's values, and its first value is the props table's
 *    default when the table gives one;
 *  - every trait and every value has a description (its own or its vocabulary's) that says more
 *    than the name, and a variant's values and boolean variants say when to use them.
 *
 *  `shapes` is `propShapesOfFolder` for the folder, `publicNames` the barrel's value exports,
 *  `publicTypes` its type exports,
 *  `resolveTrait` and `restatesName` come from src/components/docs/traits.ts. */
export function checkTraits(meta, shapes, publicNames, { resolveTrait, restatesName, vocabularies, publicTypes = [] }) {
  const problems = []
  const traits = meta.traits ?? []
  if (!Array.isArray(meta.traits)) return [`${meta.name} has no traits array. Add traits: [] at least.`]
  const publicComponents = publicNames.filter(name => shapes[name])
  const covered = new Set()

  const seenIds = new Set()
  for (const trait of traits) {
    const where = `trait "${trait.id}"`
    const key = `${trait.id}@${(trait.appliesTo ?? [meta.name]).join(',')}`
    if (seenIds.has(key)) problems.push(`${where} is listed twice. Keep one.`)
    seenIds.add(key)
    if (trait.vocabulary && !vocabularies[trait.vocabulary]) {
      problems.push(`${where} names the vocabulary "${trait.vocabulary}", which src/components/docs/traits.ts does not define.`)
    }
    const targets = trait.appliesTo ?? [meta.name]
    for (const target of targets) {
      const shape = shapes[target]?.[trait.id]
      if (!shapes[target]) {
        problems.push(`${where} applies to ${target}, which this folder does not export as a component or an object type.`)
        continue
      }
      if (!shape) {
        problems.push(`${where}: ${target} has no prop "${trait.id}". Trait ids copy the prop's name exactly.`)
        continue
      }
      covered.add(`${target}.${trait.id}`)
      if (shape.kind !== trait.kind) {
        problems.push(`${where} is kind ${trait.kind}, but ${target}.${trait.id} is ${shape.kind === 'enum' ? `the union ${quoteList(shape.values)}` : shape.kind}.`)
        continue
      }
      if (trait.kind === 'enum') {
        const listed = (trait.values ?? []).map(value => (typeof value === 'string' ? value : value.id))
        const missing = shape.values.filter(value => !listed.includes(value))
        const extra = listed.filter(value => !shape.values.includes(value))
        if (missing.length) problems.push(`${where}: ${target}.${trait.id} takes ${quoteList(missing)}, which the trait does not list. Add each with its meaning.`)
        if (extra.length) problems.push(`${where} lists ${quoteList(extra)}, which ${target}.${trait.id} no longer takes. Remove it.`)
        if (new Set(listed).size !== listed.length) problems.push(`${where} lists a value twice.`)
      }
    }

    const resolved = resolveTrait(meta, trait, vocabularies)
    if (restatesName(resolved.description, [trait.id])) {
      problems.push(`${where} needs a description that says what it changes, not only its name${trait.vocabulary ? '' : ' (or a vocabulary that has one)'}.`)
    }
    if (trait.kind === 'boolean') {
      if (trait.values) problems.push(`${where} is boolean and lists values. A boolean trait has none; its description says what true does.`)
      if (trait.traitType === 'variant' && restatesName(resolved.useWhen, [trait.id])) {
        problems.push(`${where} is a boolean variant and needs a useWhen: the situation that calls for it.`)
      }
      continue
    }
    if (!trait.values?.length) {
      problems.push(`${where} is an enum with no values.`)
      continue
    }
    if (resolved.default !== undefined && resolved.values[0].id !== resolved.default) {
      problems.push(`${where}: the props table's default is '${resolved.default}', so list it first (the first value is the default).`)
    }
    for (const value of resolved.values) {
      if (restatesName(value.description, [value.id, trait.id])) {
        problems.push(`${where}, value '${value.id}': the description must say what it is for, not repeat its name. "Small" for sm repeats it; "32px tall, for dense rows" does not.`)
      }
      if (trait.traitType === 'variant' && restatesName(value.useWhen, [value.id, trait.id])) {
        problems.push(`${where}, value '${value.id}': a variant's value needs a useWhen, the situation that calls for it.`)
      }
    }
  }

  for (const name of publicComponents) {
    for (const [prop, shape] of Object.entries(shapes[name])) {
      if (!shape.own || covered.has(`${name}.${prop}`)) continue
      const target = name === meta.name ? '' : `, with appliesTo: ['${name}']`
      if (shape.kind === 'enum') {
        problems.push(`${name} takes "${prop}" (${quoteList(shape.values)}), which has no trait. Add { id: '${prop}'${target} } to traits, every value with its meaning.`)
      } else if (shape.kind === 'boolean' && !(prop in BEHAVIOUR_ONLY)) {
        problems.push(`${name} takes the boolean "${prop}", which has no trait. Add one (a variant if it changes the look, a state if it is a condition the component is in${target}), or add it to BEHAVIOUR_ONLY in scripts/lib/component-props.mjs with the reason it changes neither.`)
      }
    }
  }
  for (const name of publicTypes.filter(type => shapes[type])) {
    for (const [prop, shape] of Object.entries(shapes[name])) {
      if (shape.own && shape.kind === 'enum' && !covered.has(`${name}.${prop}`)) {
        problems.push(`${name}.${prop} (${quoteList(shape.values)}) has no trait. Add { id: '${prop}', appliesTo: ['${name}'] } to traits, every value with its meaning.`)
      }
    }
  }
  return problems
}
