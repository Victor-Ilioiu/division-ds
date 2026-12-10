// The component index: every name an agent might use for a component, and the names of things the
// system does not have. One lookup for the MCP tools, the gate that keeps the names unambiguous,
// the generated index page (public/docs/components/README.md) and the count gate.
//
// ARC MR-12 (zeroheight, 2026-12-09): "No page lists the components, so an agent cannot check
// whether something exists." llms.txt did list them, but a crawler that reads the repository's
// Markdown never opened a .txt file, and README.md said 75 where llms.txt said 88. The index is a
// Markdown page in the components folder, which GitHub shows for the folder, and every count of
// components a person types is held to the manifest here.

/** A name in the form lookups compare: lower case, letters and digits only, so `Tree view`,
 *  `TreeView` and `tree-view` are the same name. */
export const nameKey = name => String(name ?? '').toLowerCase().replace(/[^a-z0-9]/g, '')

/** Every export a page documents, the component's own name first (Card, CardBody, CardHeader...). */
const exportNames = entry => [entry.name, ...entry.imports.flatMap(line => line.names).filter(name => /^[A-Z]/.test(name) && name !== entry.name)]

/**
 * The names, as `Map<nameKey, hit>`, where a hit is
 *   { kind: 'component', entry, via: 'name' | 'export' | 'alias', as }  or
 *   { kind: 'absent', absent, as }
 * `as` is the name as written in the data. A name taken twice keeps its first hit; `indexFindings`
 * reports the clash, and the generator stops on it, so the published data has none.
 */
export function nameTable(entries, absent = []) {
  const table = new Map()
  const add = (name, hit) => {
    const key = nameKey(name)
    if (key && !table.has(key)) table.set(key, { ...hit, as: name })
  }
  for (const entry of entries) {
    add(entry.name, { kind: 'component', entry, via: 'name' })
    add(entry.slug, { kind: 'component', entry, via: 'name' })
    add(entry.title, { kind: 'component', entry, via: 'name' })
  }
  for (const entry of entries) for (const name of exportNames(entry).slice(1)) add(name, { kind: 'component', entry, via: 'export' })
  for (const entry of entries) for (const alias of entry.aliases ?? []) add(alias, { kind: 'component', entry, via: 'alias' })
  for (const item of absent) for (const name of [item.name, ...(item.aliases ?? [])]) add(name, { kind: 'absent', absent: item })
  return table
}

/** What `name` is: a component (by its name, slug, title, an export on its page or an alias), a
 *  name in the "Not in this system" list, or undefined. */
export const lookupName = (table, name) => table.get(nameKey(name))

/**
 * What is wrong with the names, as sentences. Empty when every name points at one thing.
 * `ruleIds` is the AGENTS.md rule ids, which an alternative may point at as `division-ds#<id>`.
 */
export function indexFindings(entries, absent, ruleIds) {
  const findings = []
  const owner = new Map()
  const claim = (name, who) => {
    const key = nameKey(name)
    if (!key) return findings.push(`${who}: an empty name.`)
    const before = owner.get(key)
    if (before && before !== who) findings.push(`"${name}" (${who}) is already ${before}. A name points at one thing: drop one of them.`)
    else if (before === who) findings.push(`"${name}" (${who}) is listed twice, or is the same name written another way.`)
    else owner.set(key, who)
  }
  for (const entry of entries) {
    const own = new Set([entry.name, entry.slug, entry.title].map(nameKey))
    for (const key of own) owner.set(key, `the component ${entry.name}`)
  }
  for (const entry of entries) {
    for (const name of exportNames(entry).slice(1)) {
      const key = nameKey(name)
      if (!owner.has(key)) owner.set(key, `an export on ${entry.name}'s page`)
    }
  }
  for (const entry of entries) {
    for (const alias of entry.aliases ?? []) {
      const key = nameKey(alias)
      if (owner.get(key) === `the component ${entry.name}`) findings.push(`${entry.name}: the alias "${alias}" is its own name. An alias is another name.`)
      else claim(alias, `an alias of ${entry.name}`)
    }
  }
  const names = new Set(entries.map(entry => entry.name))
  for (const item of absent) {
    claim(item.name, `"${item.name}" in not-in-system.ts`)
    for (const alias of item.aliases ?? []) claim(alias, `an alias of "${item.name}" in not-in-system.ts`)
    if (!item.why?.trim()) findings.push(`not-in-system.ts "${item.name}": no why.`)
    if (!item.alternatives?.length) findings.push(`not-in-system.ts "${item.name}": no alternatives. Say what to use instead.`)
    for (const alternative of item.alternatives ?? []) {
      const rule = /^division-ds#([a-z0-9-]+)$/.exec(alternative.to)
      const ok = rule ? ruleIds.has(rule[1]) : names.has(alternative.to)
      if (!ok) findings.push(`not-in-system.ts "${item.name}": the alternative "${alternative.to}" is neither a component name nor a system rule address (division-ds#<id>).`)
      if (!alternative.note?.trim()) findings.push(`not-in-system.ts "${item.name}": the alternative "${alternative.to}" has no note.`)
    }
  }
  return findings
}

const TIERS = ['atoms', 'molecules', 'organisms']
const capital = word => word[0].toUpperCase() + word.slice(1)
const cell = text => String(text ?? '').replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|')
const firstSentence = text => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text

/** An alternative as Markdown, relative to the components folder: a component links its page, a
 *  rule shows its address and links the rules file. */
export function alternativeLink(alternative, entries, base = '') {
  const entry = entries.find(item => item.name === alternative.to)
  if (entry) return `[${entry.name}](${base}${entry.slug}.md)`
  return `[\`${alternative.to}\`](${base}../../llms-guidelines.txt)`
}

/** The sentence every count of components is held to. */
export const countSentence = count => `${count} components`

/**
 * `public/docs/components/README.md`: every component by tier with its other names and one line,
 * then the other names in alphabetical order, then what the system does not have. GitHub shows
 * a folder's README.md under its file list, so this is the page a crawler of the repository finds.
 */
export function componentIndexPage(entries, absent) {
  const out = [
    '# Division DS components',
    '',
    `> ${countSentence(entries.length)}: ${TIERS.map(tier => `${entries.filter(entry => entry.tier === tier).length} ${tier}`).join(', ')}. This list is complete: a component that is not named here, by its name or by one of its other names, is not in Division DS.`,
    '',
    'Generated from each component\'s `<Name>.meta.ts` and from `src/components/docs/not-in-system.ts` by `npm run agent-docs`. The same list, one line each with best for and not for, is [`llms.txt`](../../llms.txt); as data, [`manifest/components.json`](../../manifest/components.json).',
    '',
    'Looking for something by another name? Search this page for it: [Other names](#other-names) maps the names other libraries use (Modal, Toggle, Drawer) to the component here, and [Not in this system](#not-in-this-system) lists what Division DS does not have, with what to use instead.',
    '',
  ]
  for (const tier of TIERS) {
    const group = entries.filter(entry => entry.tier === tier)
    out.push(`## ${capital(tier)} (${group.length})`, '', '| Component | Other names | What it is |', '|---|---|---|')
    for (const entry of group) {
      out.push(`| [${entry.name}](${entry.slug}.md) | ${cell((entry.aliases ?? []).join(', '))} | ${cell(firstSentence(entry.summary))} |`)
    }
    out.push('')
  }
  const aliases = entries
    .flatMap(entry => (entry.aliases ?? []).map(alias => ({ alias, entry })))
    .sort((a, b) => a.alias.localeCompare(b.alias, 'en', { sensitivity: 'base' }))
  out.push('## Other names', '', 'The name other libraries use, and the component that is that thing here.', '', '| Other name | In Division DS |', '|---|---|')
  for (const { alias, entry } of aliases) out.push(`| ${cell(alias)} | [${entry.name}](${entry.slug}.md) |`)
  out.push('')
  out.push(
    '## Not in this system',
    '',
    'Names agents reach for that Division DS does not have. Do not build one: use what the last column names, which keeps the keyboard, focus and theme behaviour the system already tests.',
    '',
    '| Not here | Also called | Why | Use instead |',
    '|---|---|---|---|'
  )
  for (const item of absent) {
    const instead = item.alternatives.map(alternative => `${alternativeLink(alternative, entries)}: ${alternative.note}`).join('<br>')
    out.push(`| ${item.name} | ${cell((item.aliases ?? []).join(', '))} | ${cell(item.why)} | ${cell(instead)} |`)
  }
  out.push('')
  return out.join('\n')
}

/** One line per missing thing, for llms.txt, which has no room for the reasons (the index page
 *  and the MCP answer carry them): `- Popover (also Flyout): use DropdownMenu, Tooltip, Select
 *  or Dialog.` */
export function absentLine(item) {
  const to = item.alternatives.map(alternative => alternative.to)
  const list = to.length === 1 ? to[0] : `${to.slice(0, -1).join(', ')} or ${to.at(-1)}`
  return `- ${item.name}${item.aliases?.length ? ` (also ${item.aliases.join(', ')})` : ''}: use ${list}.`
}

/** The whole answer for a name in the "Not in this system" list. */
export function absentAnswer(item, asked) {
  const named = nameKey(asked) === nameKey(item.name) ? item.name : `${asked} (${item.name})`
  return [
    `${named} is not in Division DS. Do not build one. ${item.why}`,
    '',
    'Use instead:',
    ...item.alternatives.map(alternative => `- ${alternative.to}: ${alternative.note}`),
  ].join('\n')
}

/**
 * The hand-written places that say how many components there are, and the patterns that find the
 * number in each. Every match must equal the manifest's count, and every file must have one, so
 * a file whose wording changed cannot drop out of the check unnoticed.
 */
export const COUNTED_FILES = [
  { path: 'public-repo/README.md', patterns: [/badge\/components-(\d+)-/g, /alt="(\d+) components"/g, /\*\*(\d+) React components\*\*/g] },
  { path: 'AGENTS.md', patterns: [/\b(\d+) components\b/g] },
  { path: 'index.html', patterns: [/\b(\d+) (?:React )?components\b/g] },
  { path: 'src/showcase/pages/Home.tsx', patterns: [/\b(\d+) (?:accessible )?components\b/g, /label: 'Components', value: (\d+)/g] },
]

/** `texts` is `{ [path]: text }` for the files above. Returns sentences, empty when all agree. */
export function countFindings(texts, count) {
  const findings = []
  for (const { path, patterns } of COUNTED_FILES) {
    const text = texts[path]
    if (text === undefined) {
      findings.push(`${path}: missing, so its component count cannot be checked.`)
      continue
    }
    for (const pattern of patterns) {
      const matches = [...text.matchAll(pattern)]
      if (matches.length === 0) findings.push(`${path}: nothing matches ${pattern}. The wording changed: update COUNTED_FILES in scripts/lib/component-index.mjs.`)
      for (const match of matches) {
        if (Number(match[1]) !== count) {
          const line = text.slice(0, match.index).split('\n').length
          findings.push(`${path}:${line}: says ${match[1]} components; the manifest has ${count}.`)
        }
      }
    }
  }
  return findings
}
