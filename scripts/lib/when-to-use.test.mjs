import { describe, expect, it } from 'vitest'
import { alternativeSentence, bestFor, notFor, whenToUseMarkdown, whenToUseProblems } from './when-to-use.mjs'

const meta = (name, whenToUse, alternatives) => ({
  name,
  slug: name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase(),
  whenToUse,
  ...(alternatives ? { alternatives } : {}),
})
const should = statement => ({ level: 'should', statement })
const shouldNot = (statement, alternatives) => ({ level: 'should-not', statement, ...(alternatives ? { alternatives } : {}) })

const dialog = meta('Dialog', [should('A focused task on top of the page.'), shouldNot('Confirming a destructive action.', [{ to: 'AlertDialog', note: 'the person must confirm a destructive action before anything else.' }])])
const alertDialog = meta('AlertDialog', [should('Confirming a delete.'), shouldNot('A form or a task.')], [{ to: 'Dialog', note: 'the overlay holds a task, not a yes-or-no question.' }])

describe('whenToUseProblems', () => {
  it('passes look-alikes that name each other, each with its own condition', () => {
    expect(whenToUseProblems([dialog, alertDialog])).toEqual([])
  })

  it('fails a one-way pair, on the page that names the other', () => {
    const silent = meta('AlertDialog', [should('Confirming a delete.'), shouldNot('A form or a task.')])
    expect(whenToUseProblems([dialog, silent])).toEqual([
      "dialog (when to use): names AlertDialog, and AlertDialog does not name Dialog back; add { to: 'Dialog', note } to AlertDialog's alternatives (or to one of its should-not situations), with the condition that picks Dialog",
    ])
  })

  it('needs a should and a should-not situation, should first', () => {
    expect(whenToUseProblems([meta('Thing', [should('Naming a thing.')])])).toEqual(['thing (when to use): no should-not situation; give at least one'])
    expect(whenToUseProblems([meta('Thing', [shouldNot('Naming several things.'), should('Naming a thing.')])])).toEqual([
      'thing (when to use), "Naming a thing.": the should situations come first, then should-not',
    ])
    expect(whenToUseProblems([meta('Thing', [])])).toEqual(['thing (when to use): whenToUse is missing; give at least one should and one should-not situation'])
    expect(whenToUseProblems([meta('Thing', [should('Naming a thing.'), { level: 'must', statement: 'Naming it.' }])]).join()).toMatch(/a when-to-use situation is should or should-not/)
  })

  it('fails an alternative to a component that does not exist, to itself, or without a note', () => {
    const thing = meta('Thing', [
      should('Naming a thing.'),
      shouldNot('Naming several things.', [{ to: 'Things', note: 'there is more than one.' }, { to: 'Thing', note: 'it is itself.' }, { to: 'Dialog' }]),
    ])
    const problems = whenToUseProblems([thing, dialog, alertDialog], { only: new Set(['thing']) }).join('\n')
    expect(problems).toMatch(/Things is not a component in this system/)
    expect(problems).toMatch(/names the component itself/)
    expect(problems).toMatch(/has no note/)
    expect(problems).toMatch(/names Dialog, and Dialog does not name Thing back/)
  })

  it('holds a note to the condition that follows "Use X instead when"', () => {
    const noted = note => whenToUseProblems([meta('A', [should('One.'), shouldNot('Two.', [{ to: 'B', note }])]), meta('B', [should('One.'), shouldNot('Two.', [{ to: 'A', note: 'it is a.' }])])])
    expect(noted('When it is b.').join()).toMatch(/starts with a capital/)
    expect(noted('when it is b.').join()).toMatch(/repeats the frame/)
    expect(noted('it is b').join()).toMatch(/has no full stop/)
    expect(noted('it is b. It is not a.').join()).toMatch(/more than one sentence/)
    expect(noted('it is b, such as `b.tsx`.')).toEqual([])
  })

  it('holds a situation to one sentence, and names a look-alike once', () => {
    expect(whenToUseProblems([meta('Thing', [should('Naming a thing. Or two.'), shouldNot('Never.')])]).join('\n')).toMatch(/more than one sentence[\s\S]*opens with "Never"/)
    const twice = meta('Dialog', dialog.whenToUse, [{ to: 'AlertDialog', note: 'it is a delete.' }])
    expect(whenToUseProblems([twice, alertDialog])).toEqual([
      'dialog (when to use): AlertDialog is named in a should-not situation and again as a look-alike; name it once',
    ])
  })

  it('keeps alternatives off should situations', () => {
    const odd = meta('Dialog', [{ ...should('A focused task.'), alternatives: [{ to: 'AlertDialog', note: 'it is a delete.' }] }, shouldNot('A toast.')])
    expect(whenToUseProblems([odd, alertDialog]).join()).toMatch(/a should situation names no alternatives/)
  })
})

describe('rendering', () => {
  it('writes each alternative as one sentence', () => {
    expect(alternativeSentence({ to: 'AlertDialog', note: 'the person must confirm a destructive action before anything else.' })).toBe(
      'Use AlertDialog instead when the person must confirm a destructive action before anything else.'
    )
  })

  it('takes best for and not for from the first situation of each level', () => {
    expect(bestFor(dialog)).toBe('A focused task on top of the page.')
    expect(notFor(dialog)).toBe('Confirming a destructive action. Use AlertDialog instead.')
    expect(notFor(alertDialog)).toBe('A form or a task.')
  })

  it('renders the section with level tags, linked names and the similar components last', () => {
    const link = name => `[${name}](x.md)`
    expect(whenToUseMarkdown(dialog, link)).toContain(
      '- **SHOULD NOT** · Confirming a destructive action. Use [AlertDialog](x.md) instead when the person must confirm a destructive action before anything else.'
    )
    const lines = whenToUseMarkdown(alertDialog, link)
    expect(lines[0]).toBe('## When to use')
    expect(lines).toContain('- **SHOULD** · Confirming a delete.')
    expect(lines.slice(lines.indexOf('### Similar components'))).toContain('- Use [Dialog](x.md) instead when the overlay holds a task, not a yes-or-no question.')
  })
})
