// Compiles the code in each combination (`combos[].example` in <Name>.meta.ts) with this
// repository's own TypeScript settings, so the page cannot claim a type guard the types do not
// have, and cannot show a fix that does not compile. Used by combos.test.mjs; nothing ships it.
//
// Each snippet is wrapped in a module of its own, in memory, as if it were a file in
// src/__combo-snippets__/: the component's imports (from the manifest), any Lucide icon it names,
// and a function that returns the snippet inside a fragment. No file is written.
import path from 'node:path'
import ts from 'typescript'
import { parseTarget, targetCode } from './combos.mjs'

/** Diagnostics that say nothing about the snippet: an import the snippet does not use. */
const UNUSED = new Set([6133, 6192, 6196, 6198])

/** Diagnostics that mean the snippet is broken rather than rejected: a name or module that does
 *  not exist, or a syntax error. A `types` combination's wrong code must fail for the props it
 *  passes, never for one of these. */
export const BROKEN = code => code < 2000 || [2304, 2305, 2307, 2552, 2724].includes(code)

const SNIPPET_DIR = 'src/__combo-snippets__'

/** The module one snippet compiles as. `entry` is the component's manifest entry. */
export function snippetModule(entry, snippet) {
  const names = entry.imports.flatMap(item => item.names)
  const lines = entry.imports.map(({ names: list, from }) => `import { ${list.join(', ')} } from '../${from.replace(/^src\//, '')}'`)
  // A capitalised tag the component does not export is an icon: `<Settings aria-hidden="true" />`.
  const icons = [...new Set([...snippet.matchAll(/<([A-Z][A-Za-z0-9]*)/g)].map(match => match[1]))].filter(name => !names.includes(name))
  if (icons.length) lines.push(`import { ${icons.join(', ')} } from 'lucide-react'`)
  return `${lines.join('\n')}\n\nexport function Snippet() {\n  return (\n    <>\n${snippet}\n    </>\n  )\n}\n`
}

/**
 * Type-checks in-memory modules against the repository: `files` is `[{ name, text }]`, `name` a
 * file name such as `button-1-wrong.tsx`. Returns `Map<name, [{ code, message }]>`, the semantic
 * and syntactic errors of each file, unused imports left out. One program for every file, so the
 * components are read once.
 */
export function compileSnippets(root, files) {
  const config = ts.readConfigFile(path.join(root, 'tsconfig.app.json'), ts.sys.readFile)
  const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, root)
  const slash = name => path.resolve(name).split(path.sep).join('/').toLowerCase()
  const virtual = new Map(files.map(file => [slash(path.join(root, SNIPPET_DIR, file.name)), file]))
  const host = ts.createCompilerHost(options)
  const { fileExists, readFile, getSourceFile } = host
  host.fileExists = name => virtual.has(slash(name)) || fileExists.call(host, name)
  host.readFile = name => virtual.get(slash(name))?.text ?? readFile.call(host, name)
  host.getSourceFile = (name, language, ...rest) => {
    const file = virtual.get(slash(name))
    return file ? ts.createSourceFile(name, file.text, language, true, ts.ScriptKind.TSX) : getSourceFile.call(host, name, language, ...rest)
  }
  const roots = files.map(file => path.join(root, SNIPPET_DIR, file.name))
  const program = ts.createProgram(roots, { ...options, noEmit: true }, host)
  const result = new Map()
  for (const [index, rootName] of roots.entries()) {
    const source = program.getSourceFile(rootName)
    const diagnostics = [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)]
      .filter(diagnostic => !UNUSED.has(diagnostic.code))
      .map(diagnostic => ({ code: diagnostic.code, message: ts.flattenDiagnosticMessageText(diagnostic.messageText, ' ') }))
    result.set(files[index].name, diagnostics)
  }
  return result
}

/**
 * For a combination the types hold: one snippet per item, made from the right code with the
 * subject and that item added to the component's opening tag, so every item is proven to be
 * rejected, not only the one the wrong example happens to show. `traits` is the entry's resolved
 * traits by id. An enum named without a value gets its first value.
 */
export function itemProbes(entry, combo, traits) {
  const subjectTrait = traits.get(parseTarget(combo.subject).trait)
  const tag = subjectTrait?.appliesTo?.[0] ?? entry.name
  const attribute = target => {
    const { trait: id, value } = parseTarget(target)
    const trait = traits.get(id)
    if (value !== undefined || trait.kind === 'boolean') return targetCode(target)
    return targetCode(`${id}.${(trait.values[0].id ?? trait.values[0])}`)
  }
  const has = (text, target) => new RegExp(`[\\s<]${parseTarget(target).trait}(?=[\\s=/>])`).test(text)
  const right = combo.example.right
  return combo.items.map(item => {
    const add = [combo.subject, item].filter(target => !has(right, target)).map(attribute)
    return { item, text: right.replace(new RegExp(`<${tag}(?=[\\s/>])`), `<${tag} ${add.join(' ')}`) }
  })
}
