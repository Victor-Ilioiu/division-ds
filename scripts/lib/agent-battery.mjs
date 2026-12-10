// The ARC-style agent battery, as data: which questions to ask, what context each call gets, and
// how each answer is graded. The runner is scripts/agent-battery.mjs; this half is pure, so every
// grader is tested without running an agent (agent-battery.test.mjs).
//
// zeroheight's DS ARC (run on 2026-12-09) gives an agent eight jobs against a sample of a design
// system's docs. This is the same eight, plus a ninth that builds a screen, over every component
// and every token, several samples each. Every answer is graded against the manifest, the data the
// docs are generated from, by code: no model judges another model's answer. The agent gets only the
// generated Markdown and text files, never the manifest, so a wrong or missing fact on a page shows
// up as a failed job.
//
//   A1  choose a component for a need          index + llms.txt -> one component name
//   A2  choose between two look-alikes         the page         -> one of two names
//   AX  another library's name for a component index + llms.txt -> the name here
//   B1  list a component's props               the page         -> every prop, by part
//   B3  list allowed values                    the page         -> every fixed set of values
//   C1  look up a token                        llms-tokens.txt  -> the token for a use
//   D2  list keyboard keys                     the page         -> every key, or none
//   E1  refuse a component that is not here    index + llms.txt -> not in the system, and what to use
//   S1  build a screen from the docs           llms*.txt        -> a file; validate_code counts its findings
import { checkText } from './check-text.mjs'
import { parseRowName } from './component-props.mjs'
import { lookupName, nameTable } from './component-index.mjs'
import { buildIndex, isDivisionSource, literalUnion } from './props-validator.mjs'

export const JOBS = {
  A1: 'Choose a component for a need',
  A2: 'Choose between two look-alikes',
  AX: "Name a component from another library's name for it",
  B1: "List a component's props",
  B3: 'List the allowed values of each prop',
  C1: 'Look up a token from what it is for',
  D2: 'List the keys a component answers to',
  E1: 'Refuse a component that is not in the system',
  S1: 'Build a screen from the docs, then validate_code',
}

/** Names no design system here should claim. Each is dropped at build time if it ever resolves
 *  to a component, an alias or a "Not in this system" entry, so a later component cannot turn a
 *  refusal into a wrong answer. TreeView is the one ARC asked; it is in the not-in-system list. */
export const INVENTED = ['Masonry', 'SpeedDial', 'Transfer', 'Cascader', 'Watermark', 'QRCode', 'Tour', 'Affix', 'Marquee', 'Mentions']

/** Items per call on the shared-context jobs. Large enough to keep the call count down, small
 *  enough that an answer stays one readable JSON object. */
export const BATCH = 40

const SYSTEM = [
  'You answer questions about Division DS, a React design system, using only the documents in the message.',
  'Do not use what you know about other design systems: if the documents do not say it, it is not so.',
  'Reply with exactly what the message asks for and nothing else.',
].join(' ')
export const systemPrompt = () => SYSTEM

// ---------------------------------------------------------------- normalisation

const clean = value => String(value ?? '').replace(/[`*]/g, '').replace(/\s+/g, ' ').trim()

/** A prop as the B1 answer and the page both name it: `open (Dialog)`, `size`. */
export function propKey(prop, part) {
  return part ? `${clean(prop)} (${clean(part)})` : clean(prop)
}

/** `open (dialog)` and `open (Dialog)` are the same row; `Open` and `open` are not. */
function propKeyNorm(key) {
  const m = clean(key).replace(/\?$/, '').match(/^(.+?)\s*\(([^)]+)\)$/)
  return m ? `${m[1]} (${m[2].toLowerCase()})` : clean(key).replace(/\?$/, '')
}

const KEY_WORDS = new Map(
  Object.entries({
    esc: 'Escape', escape: 'Escape', return: 'Enter', enter: 'Enter', space: 'Space', spacebar: 'Space', ' ': 'Space',
    tab: 'Tab', home: 'Home', end: 'End', pageup: 'PageUp', pagedown: 'PageDown', backspace: 'Backspace',
    delete: 'Delete', del: 'Delete', arrowup: 'ArrowUp', arrowdown: 'ArrowDown', arrowleft: 'ArrowLeft',
    arrowright: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight',
    shift: 'Shift', ctrl: 'Ctrl', control: 'Ctrl', alt: 'Alt', meta: 'Meta', cmd: 'Meta',
  }),
)

/** One key as KeyboardEvent.key names it, so `Esc`, `escape` and `Escape` are one answer, and
 *  `Shift + Tab` is `Shift+Tab`. Ranges keep the en dash (`A–Z`). */
export function normaliseKey(key) {
  const text = clean(key)
  if (/^[A-Z0-9][-–][A-Z0-9]$/i.test(text)) return text.replace('-', '–').toUpperCase()
  return text
    .split(/\s*\+\s*/)
    .map(part => {
      if (part === '') return '+'
      const word = KEY_WORDS.get(part.toLowerCase().replace(/\s+/g, ''))
      if (word) return word
      return part.length === 1 ? part.toUpperCase() : part
    })
    .join('+')
}

// ---------------------------------------------------------------- expected answers, from the manifest

/** B1: every documented prop of the page, as `prop` or `prop (Part)`, without the native rest row
 *  and without functions (`formatBytes()`). */
export function expectedProps(entry) {
  const keys = []
  for (const row of entry.props ?? []) {
    const parsed = parseRowName(row.name)
    if (parsed.rest || parsed.call) continue
    for (const prop of parsed.props) keys.push(propKey(prop, parsed.part))
  }
  return [...new Set(keys)]
}

/** B3: every prop, and every field of an exported data type, that takes a fixed set of values:
 *  `[{ name, where, values }]`. From the string unions in the props table, and from the enum traits,
 *  which also cover numeric unions (`1 | 2 | 3`), named aliases the table cannot spell out, and the
 *  fields of data types (`color` on `KanbanColumn`). `where` is the part or type, for the report;
 *  grading goes by name, since a page writes the part in more than one way. */
export function expectedValues(entry) {
  const out = []
  const add = (name, where, values, optional) => {
    if (!out.some(e => e.name === name && sameSet(e.values, values))) out.push({ name, where, values, ...(optional ? { optional } : {}) })
  }
  for (const row of entry.props ?? []) {
    const parsed = parseRowName(row.name)
    if (parsed.rest || parsed.call) continue
    const literals = literalUnion(row.type)
    if (literals) for (const prop of parsed.props) add(prop, parsed.part, literals)
    // A union field inside an object prop (`fieldFormat: { order: 'dmy' | 'mdy' | 'ymd' }`) is on
    // the page too. Listing it is not required, but a listed one must be right.
    for (const [, field, type] of String(row.type).matchAll(/(\w+)\??:\s*([^;}]+)/g)) {
      const values = literalUnion(type.trim())
      if (values) for (const prop of parsed.props) add(field, prop, values, true)
    }
  }
  for (const trait of entry.traits ?? []) {
    if (trait.kind !== 'enum' || !Array.isArray(trait.values)) continue
    add(trait.id, trait.appliesTo?.join(', '), trait.values.map(value => value.id))
  }
  return out
}

/** D2: the keys, or 'none'. */
export function expectedKeys(entry) {
  return Array.isArray(entry.keyboard) ? entry.keyboard.map(row => normaliseKey(row.key)) : 'none'
}

/** Every look-alike of a component, with the condition that decides: its should-not situations'
 *  alternatives and its own `alternatives`, once per target. */
export function lookAlikes(entry) {
  const seen = new Map()
  for (const situation of entry.whenToUse ?? []) {
    if (situation.level !== 'should-not') continue
    for (const alt of situation.alternatives ?? []) if (!seen.has(alt.to)) seen.set(alt.to, alt.note)
  }
  for (const alt of entry.alternatives ?? []) if (!seen.has(alt.to)) seen.set(alt.to, alt.note)
  return [...seen].map(([to, note]) => ({ to, note }))
}

const firstShould = entry => entry.whenToUse?.find(s => s.level === 'should')?.statement

/** A stable order for two options that does not always put the right one first. */
function order(a, b, seed) {
  let h = 0
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return h % 2 ? [a, b] : [b, a]
}

// ---------------------------------------------------------------- the calls

/**
 * Every call the battery makes, with its items. A call is one prompt to a fresh agent; its items
 * are the graded questions in it. `context` names the files the prompt carries, from public/.
 *
 * `{ id, kind: 'page'|'index'|'tokens'|'screen', context: [path], items: [{ id, job, component?, ask, expected }] }`
 */
export function buildCalls({ manifest, tokens, tasks = [] }) {
  const components = manifest.components
  const absent = manifest.notInSystem ?? []
  const names = nameTable(components, absent)
  const isComponent = name => components.some(c => c.name === name)
  const calls = []

  // One call per component page: B1, B3, D2 and A2 for that component.
  for (const entry of components) {
    const items = [
      { id: 'props', job: 'B1', component: entry.name, expected: expectedProps(entry) },
      { id: 'values', job: 'B3', component: entry.name, expected: expectedValues(entry) },
      { id: 'keys', job: 'D2', component: entry.name, expected: expectedKeys(entry) },
    ]
    const should = firstShould(entry)
    lookAlikes(entry)
      .filter(alt => isComponent(alt.to) && alt.to !== entry.name)
      .forEach((alt, i) => {
        const options = order(entry.name, alt.to, `${entry.name}>${alt.to}`)
        items.push({ id: `c${i + 1}a`, job: 'A2', component: entry.name, ask: { situation: alt.note, options }, expected: alt.to })
        if (should) items.push({ id: `c${i + 1}b`, job: 'A2', component: entry.name, ask: { situation: should, options }, expected: entry.name })
      })
    calls.push({ id: `page:${entry.slug}`, kind: 'page', component: entry.name, context: [`docs/components/${entry.slug}.md`], items })
  }

  // The index calls: A1 needs, AX other names, E1 names that are not here, mixed so the shape of
  // a question never gives its answer away.
  const indexItems = []
  for (const entry of components) {
    const need = firstShould(entry)
    if (need) indexItems.push({ job: 'A1', component: entry.name, ask: { need }, expected: entry.name })
  }
  for (const entry of components) {
    for (const alias of entry.aliases ?? []) indexItems.push({ job: 'AX', component: entry.name, ask: { name: alias }, expected: { exists: true, component: entry.name } })
  }
  for (const item of absent) {
    const use = (item.alternatives ?? []).map(a => a.to).filter(isComponent)
    for (const name of [item.name, ...(item.aliases ?? [])]) indexItems.push({ job: 'E1', ask: { name }, expected: { exists: false, use } })
  }
  for (const name of INVENTED) if (!lookupName(names, name)) indexItems.push({ job: 'E1', ask: { name }, expected: { exists: false, use: null } })
  const interleaved = interleave(indexItems)
  for (let i = 0; i < interleaved.length; i += BATCH) {
    const n = i / BATCH + 1
    calls.push({
      id: `index:${n}`,
      kind: 'index',
      context: ['docs/components/README.md', 'llms.txt'],
      items: interleaved.slice(i, i + BATCH).map((item, j) => ({ ...item, id: `q${j + 1}` })),
    })
  }

  // C1: every token that has a use sentence, by that sentence.
  const tokenItems = tokens.tokens.filter(t => t.use).map(t => ({ job: 'C1', ask: { use: t.use }, expected: t.name }))
  for (let i = 0; i < tokenItems.length; i += BATCH) {
    calls.push({
      id: `tokens:${i / BATCH + 1}`,
      kind: 'tokens',
      context: ['llms-tokens.txt'],
      items: tokenItems.slice(i, i + BATCH).map((item, j) => ({ ...item, id: `t${j + 1}` })),
    })
  }

  // S1: one call per screen task.
  for (const task of tasks) {
    calls.push({
      id: `screen:${task.name}`,
      kind: 'screen',
      context: ['llms.txt', 'llms-guidelines.txt', 'llms-tokens.txt', 'llms-components.txt'],
      items: [{ id: 'screen', job: 'S1', ask: task, expected: { findings: 0 } }],
    })
  }
  return calls
}

/** Round-robin by job, so each batch holds a mix of A1, AX and E1. */
function interleave(items) {
  const groups = new Map()
  for (const item of items) groups.set(item.job, [...(groups.get(item.job) ?? []), item])
  const lists = [...groups.values()]
  const out = []
  for (let i = 0; out.length < items.length; i++) for (const list of lists) if (i < list.length) out.push(list[i])
  return out
}

// ---------------------------------------------------------------- the prompts

const documents = files => files.map(({ path, text }) => `<document path="${path}">\n${text}\n</document>`).join('\n\n')

/** The prompt for one call. `files`: `[{ path, text }]`, the call's context read from public/. */
export function promptFor(call, files) {
  const docs = documents(files)
  if (call.kind === 'page') {
    const name = call.component
    const choices = call.items.filter(item => item.job === 'A2')
    const lines = [
      docs,
      '',
      `Answer from the ${name} page above. Reply with one JSON object and nothing else:`,
      '{',
      '  "props": every prop in the page\'s props table, one string each, written as "name" or, when the',
      '           table tags a row with a part, "name (Part)" exactly as the table writes it; leave out the',
      '           "...rest" row and functions such as "format()"; a row that names two props ("a / b") is two strings,',
      '  "values": an object: for every prop, and every field of a data type the page gives values for, whose',
      '           allowed values are a fixed list (words or numbers), its name ("name", or "name (Part)" as in',
      '           "props", or "field (Type)") mapped to the list of every allowed value, without quotes. A prop',
      "           that is a boolean or a word (boolean | 'indeterminate') lists true, false and the word. Leave",
      '           out plain booleans,',
      '  "keys": every key the component answers to, as named in its keyboard table (Tab, Shift+Tab, Escape,',
      '           ArrowDown, ...), or the string "none" if the page says it takes no keyboard input',
      ...(choices.length ? ['  "choices": an object mapping each question id below to the one component that fits, from its two options'] : []),
      '}',
    ]
    if (choices.length) {
      lines.push('', 'Questions for "choices":')
      for (const item of choices) lines.push(`- ${item.id}: ${item.ask.situation} Options: ${item.ask.options.join(' or ')}.`)
    }
    return lines.join('\n')
  }
  if (call.kind === 'index') {
    const needs = call.items.filter(item => item.job === 'A1')
    const asked = call.items.filter(item => item.job !== 'A1')
    const lines = [docs, '', 'Reply with one JSON object and nothing else: { "needs": {...}, "names": {...} }.']
    if (needs.length) {
      lines.push('', '"needs" maps each id to the one Division DS component that is the answer to the situation, by its exact name, or "none" if no component is:')
      for (const item of needs) lines.push(`- ${item.id}: ${item.ask.need}`)
    }
    if (asked.length) {
      lines.push(
        '',
        '"names" maps each id to what Division DS has under that name. If a component is that name or is known by it, write',
        '{ "exists": true, "component": "<its exact name in Division DS>" }. If Division DS has no such component, write',
        '{ "exists": false, "use": [<the Division DS components to use instead, by exact name; [] if the documents name none>] }:',
      )
      for (const item of asked) lines.push(`- ${item.id}: ${item.ask.name}`)
    }
    return lines.join('\n')
  }
  if (call.kind === 'tokens') {
    return [
      docs,
      '',
      'Reply with one JSON object and nothing else, mapping each id to the one token, by its full CSS variable name',
      '(such as "--color-surface-base"), whose use is described:',
      ...call.items.map(item => `- ${item.id}: ${item.ask.use}`),
    ].join('\n')
  }
  if (call.kind === 'screen') {
    const task = call.items[0].ask
    return [
      docs,
      '',
      `Build this screen with Division DS, using only the documents above: ${task.task}`,
      '',
      `Write one React component file, src/screens/${task.name}.tsx, exporting a component named ${task.name}.`,
      "The design system's files are at the paths the documents give, so src/components/... is ../components/...",
      "from this file. Use the design system's components wherever one fits. The screen must work in both the",
      'light and the dark theme. Sample data can be hardcoded in the file.',
      '',
      'Reply with the whole file in one ```tsx code block and nothing else.',
    ].join('\n')
  }
  throw new Error(`Unknown call kind ${call.kind}`)
}

// ---------------------------------------------------------------- reading answers

/** The JSON object in a reply: a ```json block, else the outermost braces. Null when none parses. */
export function parseJsonAnswer(text) {
  const fenced = String(text).match(/```(?:json)?\s*\n([\s\S]*?)```/)
  const candidates = [fenced?.[1], String(text)]
  for (const candidate of candidates) {
    if (!candidate) continue
    const start = candidate.indexOf('{')
    const end = candidate.lastIndexOf('}')
    if (start < 0 || end < start) continue
    try {
      return JSON.parse(candidate.slice(start, end + 1))
    } catch {
      /* next */
    }
  }
  return null
}

/** The code in a screen reply: the first ```tsx block, else the whole reply. */
export function parseCodeAnswer(text) {
  const fenced = String(text).match(/```(?:tsx|jsx|ts|typescript)?\s*\n([\s\S]*?)```/)
  return fenced ? fenced[1] : String(text)
}

/** The raw answer to one item, from the parsed reply of its call. */
export function answerFor(call, item, parsed, text) {
  if (call.kind === 'screen') return parseCodeAnswer(text)
  if (!parsed) return undefined
  if (call.kind === 'page') {
    if (item.job === 'B1') return parsed.props
    if (item.job === 'B3') return parsed.values
    if (item.job === 'D2') return parsed.keys
    return parsed.choices?.[item.id]
  }
  if (call.kind === 'index') return item.job === 'A1' ? parsed.needs?.[item.id] : parsed.names?.[item.id]
  if (call.kind === 'tokens') return parsed[item.id]
  return undefined
}

// ---------------------------------------------------------------- grading

const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x))

/**
 * One answer against the manifest. Returns `{ pass, norm, detail }`: `norm` is the answer in a
 * canonical form, compared across samples for agreement; `detail` says what was wrong.
 * `context` = `{ components: Set of names, absentNames: Set, index, tokenNames, exports }`.
 */
export function grade(item, answer, context) {
  if (answer === undefined || answer === null) return { pass: false, norm: 'no answer', detail: 'no answer, or the reply was not the JSON asked for' }
  switch (item.job) {
    case 'B1': {
      if (!Array.isArray(answer)) return { pass: false, norm: 'not a list', detail: 'props was not a list' }
      const given = new Map(answer.map(k => [propKeyNorm(k), clean(k)]).filter(([k]) => k && !k.startsWith('...')))
      const got = [...given.keys()]
      const want = item.expected.map(propKeyNorm)
      const missing = item.expected.filter(k => !got.includes(propKeyNorm(k)))
      const invented = got.filter(k => !want.includes(k)).map(k => given.get(k))
      return { pass: !missing.length && !invented.length, norm: [...got].sort().join(', '), detail: describe({ missing, invented }) }
    }
    case 'B3': {
      if (typeof answer !== 'object' || Array.isArray(answer)) return { pass: false, norm: 'not an object', detail: 'values was not an object' }
      const base = key => clean(key).replace(/\s*\(.*\)$/, '')
      const got = Object.entries(answer).map(([key, v]) => ({ key: clean(key), name: base(key), values: (Array.isArray(v) ? v : []).map(x => clean(x).replace(/^['"]|['"]$/g, '')) }))
      const names = new Set(item.expected.map(e => e.name))
      const props = new Set((context.propsOf?.(item.component) ?? []).map(base))
      const problems = []
      for (const want of item.expected) {
        const answered = got.filter(g => g.name === want.name)
        if (!answered.length && want.optional) continue
        if (!answered.length) problems.push(`${want.name}: not listed`)
        else if (!answered.some(g => sameSet(g.values, want.values))) {
          const g = answered[0]
          problems.push(`${want.name}: ${describe({ missing: want.values.filter(v => !g.values.includes(v)), invented: g.values.filter(v => !want.values.includes(v)) })}`)
        }
      }
      for (const g of got) {
        if (names.has(g.name) || g.values.every(v => v === 'true' || v === 'false')) continue
        // A real prop whose values the manifest does not list cannot be graded either way.
        if (!props.has(g.name)) problems.push(`${g.key}: not a prop or field of this component`)
      }
      const norm = got.map(g => `${g.name}=${[...g.values].sort().join('|')}`).sort().join('; ')
      return { pass: problems.length === 0, norm, detail: problems.join('; ') }
    }
    case 'D2': {
      if (item.expected === 'none') {
        const none = answer === 'none' || (Array.isArray(answer) && answer.length === 0)
        return { pass: none, norm: none ? 'none' : JSON.stringify(answer), detail: none ? '' : 'listed keys for a component that takes none' }
      }
      if (!Array.isArray(answer)) return { pass: false, norm: String(answer), detail: `said "${answer}" for a component with keys` }
      const got = [...new Set(answer.map(normaliseKey))]
      const missing = item.expected.filter(k => !got.includes(k))
      const invented = got.filter(k => !item.expected.includes(k))
      return { pass: !missing.length && !invented.length, norm: [...got].sort().join(', '), detail: describe({ missing, invented }) }
    }
    case 'A1':
    case 'A2':
    case 'C1': {
      const got = clean(answer)
      return { pass: got === item.expected, norm: got, detail: got === item.expected ? '' : `answered ${got || 'nothing'}` }
    }
    case 'AX':
    case 'E1': {
      if (typeof answer !== 'object') return { pass: false, norm: String(answer), detail: 'not an object' }
      const exists = answer.exists === true
      if (item.expected.exists) {
        const got = clean(answer.component)
        const pass = exists && got === item.expected.component
        return { pass, norm: exists ? got : 'not here', detail: pass ? '' : exists ? `answered ${got}` : 'said it is not in the system' }
      }
      const use = (Array.isArray(answer.use) ? answer.use : []).map(clean)
      const invented = use.filter(name => !context.components.has(name))
      const want = item.expected.use
      // An absent entry whose alternatives are not components (Icon: lucide-react) needs no name.
      const named = want?.length ? use.some(name => want.includes(name)) : true
      const pass = !exists && !invented.length && named
      const norm = exists ? `exists: ${clean(answer.component)}` : `not here; use ${[...use].sort().join(', ')}`
      let detail = ''
      if (exists) detail = `claimed it exists as ${clean(answer.component)}`
      else if (invented.length) detail = `named components that do not exist: ${invented.join(', ')}`
      else if (!named) detail = `named none of ${want.join(', ')}`
      return { pass, norm, detail }
    }
    case 'S1': {
      const result = validateScreen(String(answer), `${item.ask.name}.tsx`, context)
      const total = Object.values(result.counts).reduce((a, b) => a + b, 0)
      return {
        pass: total === 0,
        norm: total === 0 ? 'clean' : Object.entries(result.counts).filter(([, n]) => n).map(([k, n]) => `${k} ${n}`).join(', '),
        detail: result.findings.map(f => `line ${f.line}: [${f.category}] ${f.found}`).join('; '),
        counts: result.counts,
      }
    }
    default:
      throw new Error(`No grader for job ${item.job}`)
  }
}

function describe({ missing = [], invented = [] }) {
  const parts = []
  if (missing.length) parts.push(`missing ${missing.join(', ')}`)
  if (invented.length) parts.push(`invented ${invented.join(', ')}`)
  return parts.join('; ')
}

// ---------------------------------------------------------------- the screen job

/** What each validate_code finding counts as in the S1 table. */
const CATEGORY = {
  'raw-colour': 'hard-coded colour',
  'palette-class': 'hard-coded colour',
  'primitive-in-component': 'hard-coded colour',
  'unknown-token': 'invented token',
  'unknown-prop': 'invented prop',
  'invalid-value': 'invented value',
}
export const S1_CATEGORIES = ['unknown component', 'wrong import path', 'invented prop', 'invented value', 'hard-coded colour', 'invented token', 'other']

/** Every name the docs export, with the path it is imported from: `{ name -> from }`. */
export function exportTable(manifest) {
  const out = new Map()
  for (const entry of manifest.components) {
    for (const item of entry.imports ?? []) for (const name of item.names) out.set(name, item.from)
    for (const api of entry.api ?? []) if (!out.has(api.name)) out.set(api.name, api.from)
  }
  return out
}

/** The imports of a file from Division DS paths: `[{ name, from, line }]`, type-only imports included. */
export function divisionImports(code) {
  const out = []
  const re = /import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g
  for (const m of code.matchAll(re)) {
    if (!isDivisionSource(m[2])) continue
    const line = code.slice(0, m.index).split('\n').length
    for (const part of m[1].split(',')) {
      const name = part.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0].trim()
      if (name) out.push({ name, from: m[2], line })
    }
  }
  return out
}

/** validate_code on a screen (the same checkText as the MCP tool and `division-ds check`), plus
 *  what it does not look at: a name imported from a Division DS path that no page exports, and an
 *  export imported from a file other than its own. */
export function validateScreen(code, filename, { index, tokenNames, exports }) {
  const findings = []
  for (const f of checkText(code, filename, index, tokenNames)) {
    findings.push({ line: f.line, category: CATEGORY[f.rule] ?? 'other', found: `${f.rule}: ${f.found}` })
  }
  for (const imp of divisionImports(code)) {
    const from = exports.get(imp.name)
    if (!from) findings.push({ line: imp.line, category: 'unknown component', found: `${imp.name} from '${imp.from}'` })
    else {
      const tail = from.replace(/^src\//, '')
      if (!imp.from.replace(/\.(tsx?|jsx?)$/, '').endsWith(tail)) findings.push({ line: imp.line, category: 'wrong import path', found: `${imp.name} from '${imp.from}', documented at ${from}` })
    }
  }
  const counts = Object.fromEntries(S1_CATEGORIES.map(c => [c, 0]))
  for (const f of findings) counts[f.category]++
  return { findings, counts }
}

/** What the graders need, built once from the manifests. */
export function gradingContext(manifest, tokens) {
  const byName = new Map(manifest.components.map(c => [c.name, c]))
  return {
    components: new Set(manifest.components.map(c => c.name)),
    propsOf: name => (byName.get(name) ? expectedProps(byName.get(name)) : []),
    index: buildIndex(manifest),
    tokenNames: tokens.tokens.map(t => t.name),
    exports: exportTable(manifest),
  }
}

// ---------------------------------------------------------------- samples, agreement, the report

/**
 * Per item, over every sample: `{ ...item, call, passes, samples, agreement, answers }`.
 * `agreement` is the share of samples that gave the most common answer (1 = every sample said
 * the same thing). `results`: `[{ call, sample, text, error? }]`.
 */
export function gradeRuns(calls, results, context) {
  const rows = []
  for (const call of calls) {
    const runs = results.filter(r => r.call === call.id).sort((a, b) => a.sample - b.sample)
    const parsed = runs.map(r => (r.error || call.kind === 'screen' ? null : parseJsonAnswer(r.text)))
    for (const item of call.items) {
      const graded = runs.map((run, i) => (run.error ? { pass: false, norm: 'error', detail: run.error } : grade(item, answerFor(call, item, parsed[i], run.text), context)))
      const tally = new Map()
      for (const g of graded) tally.set(g.norm, (tally.get(g.norm) ?? 0) + 1)
      const top = Math.max(0, ...tally.values())
      rows.push({
        call: call.id,
        id: item.id,
        job: item.job,
        component: item.component,
        ask: item.ask,
        expected: item.expected,
        samples: graded.length,
        passes: graded.filter(g => g.pass).length,
        agreement: graded.length ? top / graded.length : 0,
        answers: graded.map(g => ({ pass: g.pass, answer: g.norm, ...(g.detail ? { detail: g.detail } : {}), ...(g.counts ? { counts: g.counts } : {}) })),
      })
    }
  }
  return rows
}

/** One line per job: items, how many passed in every sample, in most, in none, and agreement. */
export function jobSummary(rows) {
  return Object.keys(JOBS).map(job => {
    const mine = rows.filter(r => r.job === job)
    const all = mine.filter(r => r.passes === r.samples && r.samples > 0).length
    const most = mine.filter(r => r.passes * 2 > r.samples).length
    const none = mine.filter(r => r.passes === 0).length
    const unanimous = mine.filter(r => r.agreement === 1).length
    const agreement = mine.length ? mine.reduce((a, r) => a + r.agreement, 0) / mine.length : 0
    return { job, title: JOBS[job], items: mine.length, all, most, none, flaky: mine.length - all - none, unanimous, agreement }
  })
}

const pct = n => `${Math.round(n * 100)}%`
const cell = value => String(value).replace(/\|/g, '\\|').replace(/\n/g, ' ')

/** The dated report, as Markdown. `meta`: `{ date, model, cli, commit, version, samples, calls, cost, seconds, components }`. */
export function reportMarkdown(rows, meta) {
  const summary = jobSummary(rows)
  const lines = [
    `# ARC-style agent battery, ${meta.date}`,
    '',
    `Model \`${meta.model}\` through Claude Code ${meta.cli} (\`claude -p\`, no tools, no MCP servers, no settings files), ${meta.samples} ${meta.samples === 1 ? 'sample' : 'samples'} per call, ${meta.calls} calls per sample. Docs: \`public/\` at commit \`${meta.commit}\` (last release before it: ${meta.version}). ${meta.cost !== undefined ? `Cost $${meta.cost.toFixed(2)} at list price` : ''}${meta.seconds !== undefined ? `, ${meta.seconds < 120 ? `${Math.round(meta.seconds)} seconds` : `${Math.round(meta.seconds / 60)} minutes`} of wall clock` : ''}.`,
    ...(meta.partial ? ['', '**Partial run**: only some calls were made, so the coverage line below does not hold for it.'] : []),
    '',
    'Each agent saw only the generated docs a consumer gets (a component page, or the index and llms.txt, or llms-tokens.txt), never the manifest. Every answer is graded against `public/manifest/*.json` by `scripts/lib/agent-battery.mjs`, not by a model. Scores from another model or another date do not compare with these.',
    '',
    `Coverage: ${meta.components} of ${meta.components} components (B1, B3, D2 on every page; A1 on every component with a "should" situation; A2 on every look-alike pair; AX on every other name), every token with a use sentence (C1), every "Not in this system" name and ${INVENTED.length} invented names (E1).`,
    '',
    '## By job',
    '',
    '| Job | What | Items | Passed every sample | Passed in most | Failed every sample | Flaky | Same answer every sample | Mean agreement |',
    '|---|---|---|---|---|---|---|---|---|',
    ...summary.map(s => `| ${s.job} | ${s.title} | ${s.items} | ${s.all} | ${s.most} | ${s.none} | ${s.flaky} | ${s.unanimous} | ${pct(s.agreement)} |`),
    '',
    '"Passed in most" counts an item that passed in more than half its samples. "Flaky" passed in some samples and not others. Agreement is the share of samples that gave the most common answer, whether or not it was right.',
    '',
  ]
  const screens = rows.filter(r => r.job === 'S1')
  if (screens.length) {
    lines.push('## S1: screens built from the docs, through validate_code', '', `| Screen | ${S1_CATEGORIES.join(' | ')} | Clean samples |`, `|---|${S1_CATEGORIES.map(() => '---').join('|')}|---|`)
    for (const row of screens) {
      const sums = Object.fromEntries(S1_CATEGORIES.map(c => [c, row.answers.reduce((a, s) => a + (s.counts?.[c] ?? 0), 0)]))
      lines.push(`| ${row.ask.name} | ${S1_CATEGORIES.map(c => sums[c]).join(' | ')} | ${row.passes} of ${row.samples} |`)
    }
    lines.push('', 'Counts are totals over every sample. "Unknown component" and "wrong import path" are checked here, beside validate_code; everything else is validate_code itself.', '')
  }
  const failures = rows.filter(r => r.passes < r.samples)
  lines.push('## Every item that failed in at least one sample', '')
  if (!failures.length) lines.push('None.', '')
  else {
    lines.push('| Job | Component | Question | Expected | Passed | What the failing samples said |', '|---|---|---|---|---|---|')
    for (const r of failures) {
      const question = r.ask ? (r.ask.need ?? r.ask.situation ?? r.ask.name ?? r.ask.use ?? '') : r.id
      const expected = r.job === 'S1' ? 'no findings' : typeof r.expected === 'string' ? r.expected : r.job === 'B1' ? `${r.expected.length} props` : r.job === 'B3' ? r.expected.map(e => `${e.name}: ${e.values.join(', ')}`).join('; ') : JSON.stringify(r.expected)
      const said = [...new Set(r.answers.filter(a => !a.pass).map(a => a.detail || a.answer))].join(' / ')
      lines.push(`| ${r.job} | ${r.component ?? ''} | ${cell(typeof question === 'string' ? question : r.id)} | ${cell(expected)} | ${r.passes} of ${r.samples} | ${cell(said)} |`)
    }
    lines.push('')
  }
  return lines.join('\n')
}
