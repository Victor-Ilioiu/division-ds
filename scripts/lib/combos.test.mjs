import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { beforeAll, describe, expect, it } from 'vitest'
import { BROKEN, compileSnippets, itemProbes, snippetModule } from './combo-snippets.mjs'
import { breaks, CHECKED, comboProblems, comboTitle, forbids, parseTarget, targetCode, targetState } from './combos.mjs'
import { buildIndex, findPropViolations } from './props-validator.mjs'

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const manifest = JSON.parse(readFileSync(join(REPO_ROOT, 'public/manifest/components.json'), 'utf8'))
const withCombos = manifest.components.filter(entry => entry.combos?.length)
const traitsOf = entry => new Map(entry.traits.map(trait => [trait.id, trait]))

/** Button's traits, as a meta writes them: enough to exercise every kind of name. */
const TRAITS = [
  { id: 'variant', traitType: 'variant', kind: 'enum', values: ['primary', 'secondary', 'link'] },
  { id: 'size', traitType: 'variant', kind: 'enum', values: ['md', 'sm'] },
  { id: 'asChild', traitType: 'variant', kind: 'boolean' },
  { id: 'loading', traitType: 'state', kind: 'boolean' },
  { id: 'level', traitType: 'variant', kind: 'enum', values: ['3', '2'], appliesTo: ['CardTitle'] },
]
const good = {
  subject: 'asChild',
  level: 'must-not',
  items: ['loading', 'variant.link'],
  note: 'A link cannot be busy, so the types remove `loading` on that path.',
  enforcedBy: 'types',
  example: { wrong: '<Button asChild loading />', right: '<Button asChild />' },
}
const problems = combo => comboProblems('button', [combo], TRAITS, 'Button')

describe('the combinations gate (DSDS-09)', () => {
  it('passes a combination whose names are all traits or values of the component', () => {
    expect(problems(good)).toEqual([])
    expect(comboProblems('button', undefined, TRAITS, 'Button')).toEqual([])
  })

  it('fails a subject or an item that is not a trait of the component', () => {
    expect(problems({ ...good, subject: 'asChlid' })).toEqual([expect.stringMatching(/subject "asChlid" names no trait of Button\. Its traits: variant, size, asChild/)])
    expect(problems({ ...good, items: ['busy'] })).toEqual([expect.stringMatching(/item "busy" names no trait of Button/)])
  })

  it('fails a value the trait does not have, and a value on a boolean', () => {
    expect(problems({ ...good, items: ['variant.danger'] })).toEqual([expect.stringMatching(/variant has no value "danger"\. Its values: primary, secondary, link/)])
    expect(problems({ ...good, items: ['loading.true'] })).toEqual([expect.stringMatching(/loading is a boolean trait, so write "loading"/)])
  })

  it('fails a pairing of a trait with itself, or of two different elements', () => {
    expect(problems({ ...good, subject: 'size.sm', items: ['size'] })).toEqual([expect.stringMatching(/the subject's own trait/)])
    expect(problems({ ...good, items: ['level.2'] })).toEqual([expect.stringMatching(/a trait of CardTitle and the subject of Button/)])
  })

  it('needs a level that forbids or requires, a known enforcement, a note and both halves of the code', () => {
    expect(problems({ ...good, level: 'may' })).toEqual([expect.stringMatching(/level "may" is not one of must, should, should-not, must-not/)])
    expect(problems({ ...good, enforcedBy: 'lint' })).toEqual([expect.stringMatching(/enforcedBy "lint" is not one of types, runtime, check, none/)])
    expect(problems({ ...good, note: 'Busy. Not a link.' })).toEqual([expect.stringMatching(/note is more than one sentence/)])
    expect(problems({ ...good, note: 'It MUST stay a link.' })).toEqual([expect.stringMatching(/RFC 2119 word in capitals/)])
    expect(problems({ ...good, example: { wrong: '<Button asChild loading />' } })).toEqual([expect.stringMatching(/example\.right is the fix, and is required/)])
    expect(problems({ ...good, example: { wrong: '<X />', right: '<X />' } })).toEqual([expect.stringMatching(/the same code/)])
    expect(problems({ ...good, items: [] })).toEqual([expect.stringMatching(/at least one/)])
  })

  it('fails two combinations for one subject at one level, and an empty list', () => {
    expect(comboProblems('button', [good, good], TRAITS, 'Button')).toEqual([expect.stringMatching(/a second must-not combination for asChild/)])
    expect(comboProblems('button', [], TRAITS, 'Button')).toEqual(['button: combos is empty. Leave it out when there are none.'])
  })

  it('fails the real Button meta once a combination names a trait it does not have', async () => {
    const { meta } = await import('../../src/components/atoms/button/Button.meta.ts')
    expect(comboProblems(meta.slug, meta.combos, meta.traits, meta.name)).toEqual([])
    const renamed = meta.combos.map((combo, n) => (n === 0 ? { ...combo, items: ['busy', 'disabled'] } : combo))
    expect(comboProblems(meta.slug, renamed, meta.traits, meta.name)).toEqual([expect.stringContaining('item "busy" names no trait of Button')])
  })
})

describe('reading a combination on one element', () => {
  const traits = new Map([
    ['variant', { id: 'variant', kind: 'enum', default: 'primary' }],
    ['tone', { id: 'tone', kind: 'enum', default: 'signal' }],
    ['loading', { id: 'loading', kind: 'boolean', default: 'false' }],
    ['disabled', { id: 'disabled', kind: 'boolean', default: 'false' }],
  ])
  const attrs = entries => new Map(entries)

  it('writes names the way JSX does', () => {
    expect(parseTarget('variant.link')).toEqual({ trait: 'variant', value: 'link' })
    expect([targetCode('variant.link'), targetCode('severity.3'), targetCode('asChild')]).toEqual(['variant="link"', 'severity={3}', 'asChild'])
    expect(comboTitle({ subject: 'color', items: ['tone', 'severity'] })).toBe('`color` with `tone` or `severity`')
  })

  it('reads a value left out as its default, and a computed one as unknown', () => {
    expect(targetState('variant.primary', traits.get('variant'), attrs([]))).toBe(true)
    expect(targetState('variant.link', traits.get('variant'), attrs([['variant', 'link']]))).toBe(true)
    expect(targetState('variant.link', traits.get('variant'), attrs([['variant', null]]))).toBeUndefined()
    expect(targetState('loading', traits.get('loading'), attrs([['loading', 'true']]))).toBe(true)
    expect(targetState('loading', traits.get('loading'), attrs([['loading', 'false']]))).toBe(false)
    expect(targetState('loading', traits.get('loading'), attrs([['loading', null]]))).toBeUndefined()
    expect(targetState('tone', traits.get('tone'), attrs([['tone', null]]))).toBe(true)
  })

  it('reports a forbidden pairing or a missing partner only when it is certain', () => {
    const forbid = { subject: 'loading', level: 'should-not', items: ['disabled'] }
    expect(breaks(forbid, traits, attrs([['loading', 'true'], ['disabled', 'true']]))).toBe(true)
    expect(breaks(forbid, traits, attrs([['loading', 'true'], ['disabled', null]]))).toBe(false)
    expect(breaks(forbid, traits, attrs([['loading', null], ['disabled', 'true']]))).toBe(false)
    const need = { subject: 'tone', level: 'must', items: ['variant.link'] }
    expect(breaks(need, traits, attrs([['tone', 'neutral']]))).toBe(true)
    expect(breaks(need, traits, attrs([['tone', 'neutral'], ['variant', 'link']]))).toBe(false)
    expect(breaks(need, traits, attrs([['tone', 'neutral'], ['variant', null]]))).toBe(false)
    expect(breaks(need, traits, attrs([]))).toBe(false)
  })
})

describe('the combinations in the docs', () => {
  it('cover the pairings the types already reject: Badge tone, color and severity, and asChild on Button and IconButton', () => {
    const find = (name, subject) => manifest.components.find(entry => entry.name === name)?.combos?.find(combo => combo.subject === subject)
    expect(find('Badge', 'color')).toMatchObject({ level: 'must-not', items: ['tone', 'severity'], enforcedBy: 'types' })
    expect(find('Badge', 'severity')).toMatchObject({ level: 'must-not', items: ['tone'], enforcedBy: 'types' })
    expect(find('Button', 'asChild')).toMatchObject({ level: 'must-not', items: ['loading', 'disabled'], enforcedBy: 'types' })
    expect(find('IconButton', 'asChild')).toMatchObject({ level: 'must-not', items: ['disabled'], enforcedBy: 'types' })
  })

  // Every example compiled with the repository's tsconfig, in one program: the fix always
  // compiles; the wrong code fails exactly when the combination says the types hold it, and for a
  // reason in its props (not a missing name or a syntax error). A `types` combination also has
  // each item added to its fix on its own, and each of those must fail too.
  const cases = withCombos.flatMap(entry =>
    entry.combos.flatMap((combo, n) => {
      const base = `${entry.slug}-${n + 1}`
      const own = [
        { name: `${base}-right.tsx`, entry, combo, half: 'right', text: snippetModule(entry, combo.example.right) },
        { name: `${base}-wrong.tsx`, entry, combo, half: 'wrong', text: snippetModule(entry, combo.example.wrong) },
      ]
      const probes = combo.enforcedBy === 'types' && forbids(combo.level)
        ? itemProbes(entry, combo, traitsOf(entry)).map(probe => ({
            name: `${base}-probe-${probe.item.replace(/[^\w]/g, '_')}.tsx`,
            entry,
            combo,
            half: `with ${probe.item}`,
            text: snippetModule(entry, probe.text),
          }))
        : []
      return [...own, ...probes]
    })
  )
  let compiled
  beforeAll(() => {
    compiled = compileSnippets(REPO_ROOT, cases)
  }, 120_000)
  const label = item => `${item.entry.name}: ${item.combo.subject} ${item.combo.level} ${item.combo.items.join(', ')}, ${item.half}`

  it('has some to compile', () => {
    expect(cases.filter(item => item.combo.enforcedBy === 'types').length).toBeGreaterThan(4)
  })

  it.each(cases.filter(item => item.half === 'right').map(item => [label(item), item]))('%s compiles', (_label, item) => {
    expect(compiled.get(item.name)).toEqual([])
  })

  it.each(cases.filter(item => item.half !== 'right').map(item => [label(item), item]))('%s fails to compile exactly when the types hold it', (_label, item) => {
    const errors = compiled.get(item.name)
    if (item.combo.enforcedBy === 'types') {
      expect(errors.length, 'the types were said to reject this, and it compiled').toBeGreaterThan(0)
      expect(errors.filter(error => BROKEN(error.code))).toEqual([])
    } else {
      expect(errors, 'this compiles nowhere near the types: mark the combination enforcedBy "types"').toEqual([])
    }
  })
})

describe('division-ds check and validate_code on the combinations', () => {
  const index = buildIndex(manifest)
  // As a project writes it: the imports from the component path, the snippet in a component.
  const screen = (entry, snippet) => snippetModule(entry, snippet).replace(/from '\.\.\/components\//g, "from './components/")
  const found = (entry, snippet) => findPropViolations(screen(entry, snippet), 'src/Screen.tsx', index).filter(v => v.rule === 'combination')
  const checked = withCombos.flatMap(entry => entry.combos.filter(combo => CHECKED.has(combo.enforcedBy)).map(combo => [`${entry.name}: ${combo.subject} ${combo.level} ${combo.items.join(', ')}`, entry, combo]))

  it('checks every combination marked check, and those the types hold', () => {
    expect(checked.length).toBe(withCombos.flatMap(entry => entry.combos).filter(combo => ['check', 'types'].includes(combo.enforcedBy)).length)
    expect(checked.some(([, , combo]) => combo.enforcedBy === 'check')).toBe(true)
  })

  it.each(checked)('%s: reports the wrong code and passes the fix', (_label, entry, combo) => {
    expect(found(entry, combo.example.wrong).map(v => v.prop)).toEqual([combo.subject])
    expect(found(entry, combo.example.right)).toEqual([])
  })

  it('says what is wrong, why, and what to write instead', () => {
    const button = manifest.components.find(entry => entry.name === 'Button')
    const [finding] = found(button, '<Button tone="neutral">Order 4471</Button>')
    expect(finding.found).toBe('<Button> MUST · tone with variant="link"')
    expect(finding.fix).toMatch(/^Only the link variant reads `tone`.* Instead: <Button variant="link" tone="neutral">Fuel cell order<\/Button> See Combinations on https:\/\/.*button\.md\.$/)
  })

  it('leaves a value it cannot read, and an element with a spread, alone', () => {
    const button = manifest.components.find(entry => entry.name === 'Button')
    expect(found(button, '<Button loading={saving} disabled>Save</Button>')).toEqual([])
    expect(found(button, '<Button tone="neutral" {...rest}>Save</Button>')).toEqual([])
    expect(found(button, '<Button variant={kind} tone="neutral">Save</Button>')).toEqual([])
    expect(found(button, '<Button loading={true} disabled={true}>Save</Button>').map(v => v.prop)).toEqual(['loading'])
  })
})
