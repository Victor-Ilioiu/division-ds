// "When to use" and look-alikes: the section every component page opens with, and its gate.
//
// A meta's `whenToUse` is a list of situations, in the shape of a DSDS 0.25 guidelines section with
// `framing: when-to-use` (designsystemdocspec.org): a situation that calls for the component is
// `should`, one that does not is `should-not` and names the better component in
// `alternatives: [{ to, note }]`. The meta's own `alternatives` are its look-alikes (DSDS's
// entry-level `alternatives`). Every `note` is the deciding condition, written to follow
// "Use <to> instead when", so each alternative renders as one sentence:
// "Use AlertDialog instead when the person must confirm a destructive action before anything else."
//
// Pure functions, shared by the generator (scripts/lib/agent-docs.mjs), the docs page
// (ComponentDocs.tsx), the MCP tools and the gate (scripts/check-rules.mjs).

import { statementProblems, TAG } from './rules.mjs'

/** The levels a when-to-use item takes, in the order they are written. */
export const WHEN_LEVELS = ['should', 'should-not']

/** Said under the heading, on the markdown page and on the docs site. */
export const WHEN_TO_USE_INTRO =
  'Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.'

/** The one sentence an alternative renders as: `Use AlertDialog instead when <note>` */
export const alternativeSentence = (alternative, name = alternative.to) => `Use ${name} instead when ${alternative.note}`

/** The first `should` situation: the "best for" line on llms.txt, the MCP list and the registry. */
export const bestFor = entry => entry.whenToUse.find(item => item.level === 'should')?.statement ?? ''

/** The first `should-not` situation, with the components it points to:
 *  "A setting that takes effect at once. Use Switch instead." */
export function notFor(entry) {
  const item = entry.whenToUse.find(candidate => candidate.level === 'should-not')
  if (!item) return ''
  const to = (item.alternatives ?? []).map(alternative => alternative.to)
  return `${item.statement}${to.length ? ` Use ${to.join(' or ')} instead.` : ''}`
}

/** Every component this one names, in its situations and its look-alikes, once each. */
export const namedComponents = meta => [
  ...new Set([...(meta.whenToUse ?? []).flatMap(item => (item.alternatives ?? []).map(a => a.to)), ...(meta.alternatives ?? []).map(a => a.to)]),
]

/** `## When to use`, as markdown lines. `link(name)` turns a component name into how the page
 *  writes it (a relative link to its page). */
export function whenToUseMarkdown(entry, link = name => name) {
  const out = ['## When to use', '', WHEN_TO_USE_INTRO, '']
  for (const item of entry.whenToUse) {
    const alternatives = (item.alternatives ?? []).map(alternative => ` ${alternativeSentence(alternative, link(alternative.to))}`).join('')
    out.push(`- **${TAG[item.level]}** · ${item.statement}${alternatives}`)
  }
  out.push('')
  if (entry.alternatives?.length) {
    out.push('### Similar components', '', ...entry.alternatives.map(alternative => `- ${alternativeSentence(alternative, link(alternative.to))}`), '')
  }
  return out
}

/** The same, one line each, for a tool answer. */
export function whenToUseLines(entry) {
  return [
    ...entry.whenToUse.map(item => `- ${TAG[item.level]}: ${item.statement}${(item.alternatives ?? []).map(a => ` ${alternativeSentence(a)}`).join('')}`),
    ...(entry.alternatives ?? []).map(alternative => `- Similar: ${alternativeSentence(alternative)}`),
  ]
}

/** What is wrong with one note: the deciding condition, read after "Use X instead when". */
function noteProblems(note) {
  if (typeof note !== 'string' || !note.trim()) return ['has no note: say the condition that picks it ("Use X instead when <note>")']
  const problems = []
  if (/\n/.test(note)) problems.push('a note spans lines')
  if (!/^[a-z`]/.test(note)) problems.push(`the note "${note}" starts with a capital; write it in lower case, since it reads after "Use X instead when"`)
  if (/^(when|use|if)\b/i.test(note)) problems.push(`the note "${note}" repeats the frame: it is read after "Use X instead when", so start with the condition itself`)
  if (!/\.$/.test(note.trim())) problems.push(`the note "${note}" has no full stop at the end`)
  const plain = note.replace(/`[^`]*`/g, 'CODE').replace(/"[^"]*"/g, 'QUOTE')
  if (/[.!?]['")\]]*\s+[A-Z0-9(]/.test(plain)) problems.push(`the note "${note}" is more than one sentence`)
  return problems
}

/** Every finding for every meta, as `<slug> (when to use): what is wrong`. `metas` is every
 *  component's meta: the gate needs them all, to know which names exist and that each look-alike
 *  names this one back. `only` limits which components are reported (all are still read). */
export function whenToUseProblems(metas, { only } = {}) {
  const byName = new Map(metas.map(meta => [meta.name, meta]))
  const findings = []
  for (const meta of metas) {
    if (only && !only.has(meta.slug)) continue
    const where = `${meta.slug} (when to use)`
    const items = meta.whenToUse
    if (!Array.isArray(items) || items.length === 0) {
      findings.push(`${where}: whenToUse is missing; give at least one should and one should-not situation`)
      continue
    }
    for (const level of WHEN_LEVELS) {
      if (!items.some(item => item.level === level)) findings.push(`${where}: no ${level} situation; give at least one`)
    }
    let last = 0
    for (const item of items) {
      const at = `${where}, "${item.statement}"`
      const rank = WHEN_LEVELS.indexOf(item.level)
      if (rank < 0) {
        findings.push(`${at}: the level is "${item.level}"; a when-to-use situation is should or should-not`)
        continue
      }
      if (rank < last) findings.push(`${at}: the should situations come first, then should-not`)
      last = Math.max(last, rank)
      for (const problem of statementProblems(item.statement, item.level)) findings.push(`${at}: ${problem}`)
      if (item.level === 'should' && item.alternatives?.length) findings.push(`${at}: a should situation names no alternatives; they belong to should-not situations or to the meta's alternatives`)
      for (const alternative of item.alternatives ?? []) findings.push(...alternativeProblems(meta, alternative, byName).map(problem => `${at}: ${problem}`))
    }
    const own = (meta.alternatives ?? []).map(alternative => alternative.to)
    for (const alternative of meta.alternatives ?? []) findings.push(...alternativeProblems(meta, alternative, byName).map(problem => `${where}, look-alike ${alternative.to}: ${problem}`))
    for (const to of own.filter((to, index) => own.indexOf(to) !== index)) findings.push(`${where}: look-alike ${to} is listed twice`)
    const inSituations = new Set(items.flatMap(item => (item.alternatives ?? []).map(alternative => alternative.to)))
    for (const to of own.filter(to => inSituations.has(to))) {
      findings.push(`${where}: ${to} is named in a should-not situation and again as a look-alike; name it once`)
    }
    // Look-alikes name each other: a reader who lands on either page learns of the other, with the
    // condition that picks it, written on that page.
    for (const to of namedComponents(meta)) {
      const other = byName.get(to)
      if (other && to !== meta.name && !namedComponents(other).includes(meta.name)) {
        findings.push(`${where}: names ${to}, and ${to} does not name ${meta.name} back; add { to: '${meta.name}', note } to ${to}'s alternatives (or to one of its should-not situations), with the condition that picks ${meta.name}`)
      }
    }
  }
  return findings
}

function alternativeProblems(meta, alternative, byName) {
  const problems = []
  if (!alternative || typeof alternative.to !== 'string') return ['an alternative needs a component name in `to`']
  if (alternative.to === meta.name) problems.push('names the component itself')
  else if (!byName.has(alternative.to)) problems.push(`${alternative.to} is not a component in this system; \`to\` is a component's export name, as in components.json`)
  const extra = Object.keys(alternative).filter(key => key !== 'to' && key !== 'note')
  if (extra.length) problems.push(`an alternative has only to and note, not ${extra.join(', ')}`)
  problems.push(...noteProblems(alternative.note))
  return problems
}
