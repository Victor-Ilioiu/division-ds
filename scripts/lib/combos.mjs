// Combinations: pairings of a component's traits that are not allowed, or that only work together
// (`combos` in <Name>.meta.ts, type `Combo` in src/components/docs/meta.ts). Pure functions, no
// Node APIs and no TypeScript, so the docs site, the generator and the checker all import this.
//
// The shape is DSDS 0.25's `combos` (designsystemdocspec.org): `{ subject, level, items, note }`,
// where subject and items are a trait id (`asChild`) or `traitId.valueId` (`variant.link`), and
// the gate holds every name to a trait or value the component has (DSDS-09). `enforcedBy` and
// `example` are Division DS's own: DSDS has no field for how a combination is held.
//
// What a name means on an element (`targetState`):
//   - `asChild` (a boolean trait): the prop is true, written bare or as {true}.
//   - `color` (an enum trait, no value): the prop is passed at all.
//   - `variant.link`: the prop is that value, or is left out and that value is its default.
// A value the code computes (`loading={saving}`) is unknown, and the checker only reports what it
// can read for certain: a false positive teaches an agent to stop reading the gate.

import { LEVELS, TAG } from './rules.mjs'

/** How a combination is held, strongest first (see `ComboEnforcement` in meta.ts). */
export const ENFORCEMENT = ['types', 'runtime', 'check', 'none']

/** The levels a combination takes: DSDS's levels without `may`, which neither forbids nor requires. */
export const COMBO_LEVELS = LEVELS.filter(level => level !== 'may')

/** Forbidding levels: the subject with any item is wrong. The others require one item beside it. */
export const forbids = level => level === 'must-not' || level === 'should-not'

/** Which combinations `division-ds check` and `validate_code` evaluate: those marked `check`, and
 *  those the types hold, because a project with no type-check in its loop (plain JavaScript, a
 *  sandbox, a file nobody compiles) never sees the compile error. */
export const CHECKED = new Set(['check', 'types'])

/** `variant.link` -> `{ trait: 'variant', value: 'link' }`; `asChild` -> `{ trait: 'asChild' }`.
 *  Trait ids have no dots, so the first dot splits; a value may have its own (`1.5`). */
export function parseTarget(target) {
  const text = String(target ?? '')
  const dot = text.indexOf('.')
  return dot === -1 ? { trait: text } : { trait: text.slice(0, dot), value: text.slice(dot + 1) }
}

/** A name as a reader writes it in JSX: `variant="link"`, `severity={3}`, `asChild`. */
export function targetCode(target) {
  const { trait, value } = parseTarget(target)
  if (value === undefined) return trait
  return /^-?\d+(\.\d+)?$/.test(value) || value === 'true' || value === 'false' ? `${trait}={${value}}` : `${trait}="${value}"`
}

/** `` `asChild` with `loading` or `disabled` ``: the combination as one line of markdown. */
export function comboTitle(combo) {
  return `\`${targetCode(combo.subject)}\` with ${combo.items.map(item => `\`${targetCode(item)}\``).join(' or ')}`
}

/** What holds a combination, as a sentence after its note. */
export const ENFORCED_SENTENCE = {
  types: 'Held by the types: the wrong code does not compile.',
  runtime: 'Held by the component when it runs.',
  check: 'Not held by the types: `npx division-ds check` and the MCP tool `validate_code` report it.',
  none: 'No tool checks it: a reviewer does.',
}

/** The intro under `## Combinations`. */
export const COMBOS_INTRO =
  'Props that must not be passed together, or that only work together. Under MUST NOT and SHOULD NOT, the first prop with any prop after "with" is wrong; under MUST and SHOULD, the first prop needs one of them beside it. The same list is `combos` in `manifest/components.json`, and in a project that uses the components `npx division-ds check` reports every one held by the types or by the check.'

/** One combination as a markdown bullet, for an answer with no room for the code:
 *  `- **MUST NOT** · `asChild` with `loading` or `disabled`. A link ... (types)`. */
export const comboLine = combo => `- **${TAG[combo.level]}** · ${comboTitle(combo)}. ${combo.note} (held by: ${combo.enforcedBy})`

/** The traits a combination can name, by id: `{ [id]: resolved trait }`. A trait listed for two
 *  parts (MeterRow's `scale`) merges: the values and the parts of both. */
function traitIndex(traits) {
  const index = new Map()
  for (const trait of traits ?? []) {
    const values = (trait.values ?? []).map(value => (typeof value === 'string' ? value : value.id))
    const seen = index.get(trait.id)
    if (seen) {
      seen.values = [...new Set([...seen.values, ...values])]
      seen.parts = [...new Set([...seen.parts, ...(trait.appliesTo ?? [null])])]
    } else index.set(trait.id, { ...trait, values, parts: trait.appliesTo ?? [null] })
  }
  return index
}

/** Every problem with one component's combinations, as sentences that say what to change. `traits`
 *  are the component's traits (as written or resolved); `name` is the component's export name. */
export function comboProblems(slug, combos, traits, name) {
  if (combos === undefined) return []
  if (!Array.isArray(combos)) return [`${slug}: combos is a list. Leave it out when there are none.`]
  if (combos.length === 0) return [`${slug}: combos is empty. Leave it out when there are none.`]
  const index = traitIndex(traits)
  const problems = []
  const seen = new Set()
  combos.forEach((combo, n) => {
    const where = `${slug} combo ${n + 1} (${combo?.subject ?? '?'})`
    const say = text => problems.push(`${where}: ${text}`)
    const extra = Object.keys(combo ?? {}).filter(key => !['subject', 'level', 'items', 'note', 'enforcedBy', 'example'].includes(key))
    if (extra.length) say(`a combination has subject, level, items, note, enforcedBy and example, not ${extra.join(', ')}`)
    if (!COMBO_LEVELS.includes(combo.level)) say(`level "${combo.level}" is not one of ${COMBO_LEVELS.join(', ')}`)
    if (!ENFORCEMENT.includes(combo.enforcedBy)) say(`enforcedBy "${combo.enforcedBy}" is not one of ${ENFORCEMENT.join(', ')}`)

    // Each name is a trait of this component, or a value of one (DSDS-09).
    const resolve = (target, role) => {
      const { trait: id, value } = parseTarget(target)
      const trait = index.get(id)
      if (!trait) {
        say(`${role} "${target}" names no trait of ${name ?? slug}. Its traits: ${[...index.keys()].join(', ') || 'none'}.`)
        return undefined
      }
      if (value === undefined) return trait
      if (trait.kind === 'boolean') {
        say(`${role} "${target}": ${id} is a boolean trait, so write "${id}" for true; it has no values.`)
        return undefined
      }
      if (!trait.values.includes(value)) {
        say(`${role} "${target}": ${id} has no value "${value}". Its values: ${trait.values.join(', ')}.`)
        return undefined
      }
      return trait
    }
    const subject = resolve(combo.subject, 'subject')
    if (!Array.isArray(combo.items) || combo.items.length === 0) say('items lists at least one trait or value')
    const items = (Array.isArray(combo.items) ? combo.items : []).map(item => resolve(item, 'item'))
    if (Array.isArray(combo.items) && new Set(combo.items).size !== combo.items.length) say('items lists one name twice')
    for (const [i, item] of items.entries()) {
      if (!item || !subject) continue
      if (item.id === subject.id) say(`item "${combo.items[i]}" is the subject's own trait; a prop has one value at a time`)
      // Both on the same element: a trait of AccordionTrigger cannot pair with one of AccordionItem.
      else if (!item.parts.some(part => subject.parts.includes(part))) {
        say(`item "${combo.items[i]}" is a trait of ${item.parts.map(p => p ?? name).join(', ')} and the subject of ${subject.parts.map(p => p ?? name).join(', ')}; a combination is one element's props`)
      }
    }
    const key = `${combo.subject} ${combo.level}`
    if (seen.has(key)) say(`a second ${combo.level} combination for ${combo.subject}; put every item in one`)
    seen.add(key)

    // The note: one sentence with the reason, like a rule's statement.
    const note = typeof combo.note === 'string' ? combo.note.trim() : ''
    if (!note) say('note says why the combination holds, in one sentence')
    else {
      const plain = note.replace(/`[^`]*`/g, 'CODE').replace(/"[^"]*"/g, 'QUOTE')
      if (!/^[A-Z`]/.test(note)) say('note starts with a capital letter or a code span')
      if (!/\.$/.test(plain)) say('note ends with a full stop')
      if (/[.!?]['")\]]*\s+[A-Z0-9(]/.test(plain)) say('note is more than one sentence')
      if (/\b(MUST|SHOULD|SHALL|MAY)\b/.test(plain)) say('note has an RFC 2119 word in capitals; the level already says how strong it is')
    }

    // The code: wrong, then the fix. combos.test.mjs compiles both.
    const { wrong, right, ...rest } = combo.example ?? {}
    if (Object.keys(rest).length) say(`example has only wrong and right, not ${Object.keys(rest).join(', ')}`)
    for (const [field, value] of Object.entries({ wrong, right })) {
      if (typeof value !== 'string' || !value.trim()) say(`example.${field} is the ${field === 'wrong' ? 'code that breaks the combination' : 'fix'}, and is required`)
    }
    if (typeof wrong === 'string' && wrong.trim() && wrong.trim() === right?.trim()) say('example.wrong and example.right are the same code')
  })
  return problems
}

/**
 * Whether a name holds on one element: true, false, or undefined when the code computes the value.
 * `attributes` is `Map<prop, value>`, where value is the literal as a string (`'link'`, `'3'`,
 * `'true'` for a bare boolean attribute), or `null` for an expression the checker cannot read.
 * `trait` is the resolved trait (its `default` decides a value target when the prop is left out).
 */
export function targetState(target, trait, attributes) {
  const { value } = parseTarget(target)
  if (!attributes.has(trait.id)) {
    if (value === undefined) return false
    return trait.default === undefined ? false : trait.default === value
  }
  const written = attributes.get(trait.id)
  if (value === undefined) {
    if (trait.kind !== 'boolean') return written === 'undefined' ? false : true
    if (written === null) return undefined
    return written === 'true'
  }
  return written === null ? undefined : written === value
}

/** Whether one element breaks a combination: true only when the checker can read every prop it
 *  needs. `traits` is the entry's resolved traits by id. */
export function breaks(combo, traits, attributes) {
  const subjectTrait = traits.get(parseTarget(combo.subject).trait)
  if (!subjectTrait) return false
  if (targetState(combo.subject, subjectTrait, attributes) !== true) return false
  const states = combo.items.map(item => {
    const trait = traits.get(parseTarget(item).trait)
    return trait ? targetState(item, trait, attributes) : false
  })
  return forbids(combo.level) ? states.includes(true) : states.every(state => state === false)
}

/** The exports a combination applies to: its subject trait's parts, or the component itself. */
export function comboTargets(combo, traits, entryName) {
  const trait = traits.get(parseTarget(combo.subject).trait)
  return trait?.appliesTo ?? [entryName]
}
