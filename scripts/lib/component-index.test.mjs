import { describe, expect, it } from 'vitest'
import { absentAnswer, absentLine, countFindings, indexFindings, lookupName, nameKey, nameTable } from './component-index.mjs'

const entry = (name, extra = {}) => ({
  name,
  slug: name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(),
  title: name,
  tier: 'atoms',
  summary: `${name}.`,
  imports: [{ names: [name], from: `src/components/atoms/x/${name}` }],
  ...extra,
})

const dialog = entry('Dialog', { aliases: ['Modal'], imports: [{ names: ['Dialog', 'DialogFooter'], from: 'x' }] })
const select = entry('Select')
const popover = { name: 'Popover', aliases: ['Flyout'], why: 'Because.', alternatives: [{ to: 'Select', note: 'One value.' }, { to: 'division-ds#focus-ring', note: 'A rule.' }] }
const rules = new Set(['focus-ring'])

describe('nameKey and lookupName', () => {
  it('compare names without case, spaces or dashes', () => {
    expect(nameKey('Tree view')).toBe(nameKey('tree-view'))
    expect(nameKey('TreeView')).toBe('treeview')
  })

  it('find a component by name, slug, export and alias, and a missing thing by any of its names', () => {
    const table = nameTable([dialog, select], [popover])
    expect(lookupName(table, 'dialog')).toMatchObject({ kind: 'component', via: 'name', entry: { name: 'Dialog' } })
    expect(lookupName(table, 'DialogFooter')).toMatchObject({ kind: 'component', via: 'export' })
    expect(lookupName(table, 'modal')).toMatchObject({ kind: 'component', via: 'alias', as: 'Modal' })
    expect(lookupName(table, 'flyout')).toMatchObject({ kind: 'absent', absent: { name: 'Popover' } })
    expect(lookupName(table, 'Nothing')).toBeUndefined()
  })
})

describe('indexFindings', () => {
  it('passes names that each point at one thing', () => {
    expect(indexFindings([dialog, select], [popover], rules)).toEqual([])
  })

  it('fails an alias that is another component, an export, its own name or a missing thing', () => {
    const findings = indexFindings(
      [entry('Dialog', { aliases: ['Select', 'Modal', 'dialog'] }), select, entry('Sheet', { aliases: ['modal'] })],
      [{ ...popover, aliases: ['Select'] }],
      rules
    )
    expect(findings.join('\n')).toMatch(/"Select" \(an alias of Dialog\) is already the component Select/)
    expect(findings.join('\n')).toMatch(/"modal" \(an alias of Sheet\) is already an alias of Dialog/)
    expect(findings.join('\n')).toMatch(/Dialog: the alias "dialog" is its own name/)
    expect(findings.join('\n')).toMatch(/"Select" \(an alias of "Popover" in not-in-system\.ts\) is already the component Select/)
  })

  it('fails an alternative that is neither a component nor a system rule, and one with no note', () => {
    const findings = indexFindings([select], [{ name: 'Popover', why: 'Because.', alternatives: [{ to: 'Menu', note: 'x' }, { to: 'division-ds#nope', note: 'x' }, { to: 'Select', note: '' }] }], rules)
    expect(findings).toHaveLength(3)
    expect(findings[0]).toContain('"Menu" is neither a component name nor a system rule address')
    expect(findings[1]).toContain('"division-ds#nope"')
    expect(findings[2]).toContain('has no note')
  })
})

describe('the missing-thing answers', () => {
  it('say what to use instead, naming the alias that was asked for', () => {
    expect(absentLine(popover)).toBe('- Popover (also Flyout): use Select or division-ds#focus-ring.')
    expect(absentAnswer(popover, 'flyout')).toMatch(/^flyout \(Popover\) is not in Division DS\. Do not build one\. Because\.\n\nUse instead:\n- Select: One value\./)
  })
})

describe('countFindings', () => {
  const texts = count => ({
    'public-repo/README.md': `<img src="https://img.shields.io/badge/components-${count}-d93e00" alt="${count} components">\n| **${count} React components** |`,
    'AGENTS.md': `A design system: ${count} components, tokens.`,
    'index.html': `<meta content="${count} React components" />`,
    'src/showcase/pages/Home.tsx': `{ label: 'Components', value: ${count} },\n'${count} accessible components'`,
  })

  it('passes when every hand-typed count is the manifest count', () => {
    expect(countFindings(texts(88), 88)).toEqual([])
  })

  it('names the file and line of a count that disagrees', () => {
    const wrong = { ...texts(88), 'AGENTS.md': 'Intro.\nA design system: 75 components.' }
    expect(countFindings(wrong, 88)).toEqual(['AGENTS.md:2: says 75 components; the manifest has 88.'])
  })

  it('fails a file whose wording no longer matches, so it cannot drop out of the check', () => {
    const reworded = { ...texts(88), 'index.html': 'Lots of components.' }
    expect(countFindings(reworded, 88)[0]).toMatch(/^index\.html: nothing matches/)
  })
})
