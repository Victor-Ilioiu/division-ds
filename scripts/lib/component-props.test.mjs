import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { BEHAVIOUR_ONLY, checkPropsTable, checkTraits, NOT_OFFERED, parseRowName, REPO_ROOT, resolvePart } from './component-props.mjs'
import { resolveTrait, restatesName, VOCABULARIES } from '../../src/components/docs/traits.ts'

const exportsOf = {
  components: {
    Dialog: { all: ['children', 'open'], own: ['children', 'open'] },
    DialogContent: { all: ['className', 'side', 'title'], own: ['side', 'title'] },
    ProductGrid: { all: ['products'], own: ['products'] },
    Internal: { all: ['secret'], own: ['secret'] },
  },
  types: { ToastOptions: ['title', 'tone'] },
}
const meta = rows => ({ name: 'Dialog', props: rows.map(name => (typeof name === 'string' ? { name, type: 'x' } : name)) })
const PUBLIC = ['Dialog', 'DialogContent', 'ProductGrid']
const COVERED = ['open', 'side (Content)', 'title (Content)', 'products (Grid)']

describe('parseRowName', () => {
  it('reads each form a table uses', () => {
    expect(parseRowName('...rest')).toEqual({ rest: true })
    expect(parseRowName('useToast()')).toEqual({ call: 'useToast' })
    expect(parseRowName('side')).toEqual({ props: ['side'] })
    expect(parseRowName('side (Content)')).toEqual({ props: ['side'], part: 'Content' })
    expect(parseRowName('aria-label / aria-labelledby (RadioGroup)')).toEqual({
      props: ['aria-label', 'aria-labelledby'],
      part: 'RadioGroup',
    })
  })
})

describe('resolvePart', () => {
  it('finds a part by its own name, by the component prefix, as Root, and by its ending', () => {
    expect(resolvePart('DialogContent', 'Dialog', exportsOf)).toEqual({ kind: 'component', name: 'DialogContent' })
    expect(resolvePart('Content', 'Dialog', exportsOf)).toEqual({ kind: 'component', name: 'DialogContent' })
    expect(resolvePart('Root', 'Dialog', exportsOf)).toEqual({ kind: 'component', name: 'Dialog' })
    expect(resolvePart('Grid', 'ProductCard', exportsOf)).toEqual({ kind: 'component', name: 'ProductGrid' })
  })

  it('finds an exported type, and reads a part written as words', () => {
    expect(resolvePart('ToastOptions', 'Toast', exportsOf)).toEqual({ kind: 'type', name: 'ToastOptions' })
    expect(resolvePart('toast options', 'Toast', exportsOf)).toEqual({ kind: 'type', name: 'ToastOptions' })
  })

  it('returns nothing for a part no export matches', () => {
    expect(resolvePart('child', 'Dialog', exportsOf)).toBeUndefined()
  })
})

describe('checkPropsTable', () => {
  it('passes a table that covers every own prop of every public component', () => {
    expect(checkPropsTable(meta(COVERED), exportsOf, PUBLIC)).toEqual([])
  })

  it('does not ask for children, or for the props of an export the barrel leaves out', () => {
    const problems = checkPropsTable(meta(COVERED), exportsOf, PUBLIC)
    expect(problems.join()).not.toMatch(/children|secret/)
  })

  it('names a row whose prop does not exist', () => {
    expect(checkPropsTable(meta([...COVERED, 'modal']), exportsOf, PUBLIC)).toEqual([
      '"modal": no such prop on Dialog, DialogContent, ProductGrid. Remove the row or fix the name.',
    ])
    expect(checkPropsTable(meta([...COVERED, 'open (Content)']), exportsOf, PUBLIC)).toEqual([
      '"open (Content)": no such prop on DialogContent. Remove the row or fix the name.',
    ])
  })

  it('names an own prop with no row', () => {
    expect(checkPropsTable(meta(COVERED.filter(row => row !== 'side (Content)')), exportsOf, PUBLIC)).toEqual([
      'DialogContent takes "side", which the props table does not list. Add a row.',
    ])
  })

  it('checks a row against an exported type, and a hook against the barrel', () => {
    expect(checkPropsTable(meta([...COVERED, 'tone (ToastOptions)']), exportsOf, PUBLIC)).toEqual([])
    expect(checkPropsTable(meta([...COVERED, 'duration (ToastOptions)']), exportsOf, PUBLIC)).toHaveLength(1)
    expect(checkPropsTable(meta([...COVERED, 'useToast()']), exportsOf, [...PUBLIC, 'useToast'])).toEqual([])
    expect(checkPropsTable(meta([...COVERED, 'useToast()']), exportsOf, PUBLIC)).toHaveLength(1)
  })

  it('holds a "not offered" row the other way round', () => {
    const notOffered = name => ({ name, type: NOT_OFFERED })
    expect(checkPropsTable(meta([...COVERED, notOffered('fullWidth')]), exportsOf, PUBLIC)).toEqual([])
    expect(checkPropsTable(meta([...COVERED.slice(1), notOffered('open')]), exportsOf, PUBLIC)).toEqual([
      '"open" is documented as not offered, but the type accepts it.',
    ])
  })

  it('names a part that matches no export', () => {
    expect(checkPropsTable(meta([...COVERED, 'label (child)']), exportsOf, PUBLIC)).toHaveLength(1)
  })
})

describe('restatesName', () => {
  it('fails a meaning that only says the name again', () => {
    expect(restatesName('Small.', ['sm', 'size'])).toBe(true)
    expect(restatesName('The small size.', ['sm', 'size'])).toBe(true)
    expect(restatesName('Shows the value.', ['showValue'])).toBe(true)
    expect(restatesName('The ok tone.', ['ok', 'tone'])).toBe(true)
    expect(restatesName('', ['ok'])).toBe(true)
    expect(restatesName(undefined, ['ok'])).toBe(true)
  })

  it('passes a meaning that says what the value is for', () => {
    expect(restatesName('32px tall, for dense rows.', ['sm', 'size'])).toBe(false)
    expect(restatesName('Done or healthy: paid, delivered, passing.', ['ok', 'tone'])).toBe(false)
  })
})

describe('checkTraits', () => {
  const helpers = { resolveTrait, restatesName, vocabularies: VOCABULARIES }
  const shapes = {
    Badge: {
      tone: { kind: 'enum', values: ['neutral', 'ok', 'hostile'], own: true },
      dot: { kind: 'boolean', own: true },
      asChild: { kind: 'boolean', own: true },
      title: { kind: 'other', own: true },
      hidden: { kind: 'boolean', own: false },
    },
    BadgeGroup: { level: { kind: 'enum', values: ['2', '3'], own: true } },
  }
  const PUBLIC_BADGE = ['Badge', 'BadgeGroup']
  const tone = { id: 'tone', traitType: 'variant', kind: 'enum', vocabulary: 'status-tone', values: ['neutral', 'ok', 'hostile'] }
  const dot = { id: 'dot', traitType: 'variant', kind: 'boolean', description: 'Adds a square marker before the text.', useWhen: 'A column of badges needs a marker that scans fast.' }
  const level = { id: 'level', traitType: 'variant', kind: 'enum', vocabulary: 'heading-level', appliesTo: ['BadgeGroup'], values: ['3', '2'] }
  const badge = (traits, props = [{ name: 'tone', type: 'x', default: "'neutral'" }, { name: 'level (BadgeGroup)', type: 'x', default: '3' }]) => ({
    name: 'Badge',
    props,
    traits,
  })

  it('passes traits that cover every union and boolean with meanings, default first', () => {
    expect(checkTraits(badge([tone, dot, level]), shapes, PUBLIC_BADGE, helpers)).toEqual([])
  })

  it('fails a union prop with no trait, and a boolean that is neither a trait nor behaviour only', () => {
    const problems = checkTraits(badge([level]), shapes, PUBLIC_BADGE, helpers)
    expect(problems).toHaveLength(2)
    expect(problems[0]).toMatch(/^Badge takes "tone" \('neutral' \| 'ok' \| 'hostile'\), which has no trait/)
    expect(problems[1]).toMatch(/^Badge takes the boolean "dot", which has no trait/)
  })

  it('fails a value added in code without a meaning, and a listed value the code no longer takes', () => {
    const drifted = { ...tone, values: ['neutral', 'ok', 'retired'] }
    expect(checkTraits(badge([drifted, dot, level]), shapes, PUBLIC_BADGE, helpers)).toEqual([
      `trait "tone": Badge.tone takes 'hostile', which the trait does not list. Add each with its meaning.`,
      `trait "tone" lists 'retired', which Badge.tone no longer takes. Remove it.`,
      `trait "tone", value 'retired': the description must say what it is for, not repeat its name. "Small" for sm repeats it; "32px tall, for dense rows" does not.`,
      `trait "tone", value 'retired': a variant's value needs a useWhen, the situation that calls for it.`,
    ])
  })

  it('fails a meaning that only repeats the name, and a variant value with no use when', () => {
    const lazy = { ...tone, vocabulary: undefined, description: 'The status the badge shows, as a colour.', values: [{ id: 'neutral', description: 'Neutral tone.', useWhen: 'A draft or an archived item with no status.' }, 'ok', 'hostile'] }
    const problems = checkTraits(badge([lazy, dot, level]), shapes, PUBLIC_BADGE, helpers)
    expect(problems.filter(p => p.includes("value 'neutral'"))).toEqual([
      `trait "tone", value 'neutral': the description must say what it is for, not repeat its name. "Small" for sm repeats it; "32px tall, for dense rows" does not.`,
    ])
    expect(problems.filter(p => p.includes("value 'ok'"))).toHaveLength(2)
  })

  it('wants the default first', () => {
    const late = { ...tone, values: ['ok', 'neutral', 'hostile'] }
    expect(checkTraits(badge([late, dot, level]), shapes, PUBLIC_BADGE, helpers)).toEqual([
      `trait "tone": the props table's default is 'neutral', so list it first (the first value is the default).`,
    ])
  })

  it('fails a trait whose prop or kind is wrong, or whose vocabulary does not exist', () => {
    const wrong = [
      { id: 'title', traitType: 'variant', kind: 'enum', vocabulary: 'status-tone', values: ['ok'] },
      { id: 'missing', traitType: 'state', kind: 'boolean', vocabulary: 'disabled' },
      { ...dot, vocabulary: 'nope' },
    ]
    const problems = checkTraits(badge([tone, level, ...wrong]), shapes, PUBLIC_BADGE, helpers)
    expect(problems).toContain('trait "title" is kind enum, but Badge.title is other.')
    expect(problems).toContain('trait "missing": Badge has no prop "missing". Trait ids copy the prop\'s name exactly.')
    expect(problems).toContain('trait "dot" names the vocabulary "nope", which src/components/docs/traits.ts does not define.')
  })

  it('allows a trait on a native prop, and asks for none on a behaviour-only boolean', () => {
    const hidden = { id: 'hidden', traitType: 'state', kind: 'boolean', vocabulary: 'disabled' }
    expect(checkTraits(badge([tone, dot, level, hidden]), shapes, PUBLIC_BADGE, helpers)).toEqual([])
    expect(BEHAVIOUR_ONLY.asChild).toBeTruthy()
  })

  it('asks for a trait on a union in a public object type, named in appliesTo', () => {
    const withType = { ...shapes, BadgeOptions: { tone: { kind: 'enum', values: ['ok', 'hostile'], own: true }, quiet: { kind: 'boolean', own: true } } }
    const options = { ...helpers, publicTypes: ['BadgeOptions'] }
    expect(checkTraits(badge([tone, dot, level]), withType, PUBLIC_BADGE, options)).toEqual([
      `BadgeOptions.tone ('ok' | 'hostile') has no trait. Add { id: 'tone', appliesTo: ['BadgeOptions'] } to traits, every value with its meaning.`,
    ])
    const optionsTone = { ...tone, appliesTo: ['BadgeOptions'], values: ['ok', 'hostile'] }
    // A part's own row (`tone (BadgeOptions)`) decides its default, not the component's row.
    const props = [...badge([]).props, { name: 'tone (BadgeOptions)', type: 'x' }]
    expect(checkTraits(badge([tone, dot, level, optionsTone], props), withType, PUBLIC_BADGE, options)).toEqual([])
  })

  it('asks for the traits array itself', () => {
    expect(checkTraits({ name: 'Badge', props: [] }, shapes, PUBLIC_BADGE, helpers)).toEqual([
      'Badge has no traits array. Add traits: [] at least.',
    ])
  })
})

describe('the shared vocabularies', () => {
  // AGENTS.md states the status tones in one line for an agent that reads only the rules. Same six
  // words, same order, so the two definitions cannot drift apart.
  it('list the status tones AGENTS.md lists, in its order', () => {
    const line = readFileSync(join(REPO_ROOT, 'AGENTS.md'), 'utf8').match(/\*\*Status tones\.\*\*([^]*?)\n\n/)[1]
    const named = [...line.matchAll(/`([a-z]+)`/g)].map(match => match[1])
    expect(named).toEqual(Object.keys(VOCABULARIES['status-tone'].values))
  })

  it('give every value a meaning that says more than its name', () => {
    for (const [id, vocabulary] of Object.entries(VOCABULARIES)) {
      expect(restatesName(vocabulary.description, [id]), id).toBe(false)
      for (const [value, meaning] of Object.entries(vocabulary.values ?? {})) {
        expect(restatesName(meaning.description, [value, id]), `${id}.${value}`).toBe(false)
        expect(restatesName(meaning.useWhen, [value, id]), `${id}.${value} useWhen`).toBe(false)
      }
    }
  })
})
