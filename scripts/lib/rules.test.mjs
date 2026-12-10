import { describe, expect, it } from 'vitest'
import {
  checkProblems,
  checksLine,
  LEVELS,
  parseSystemRules,
  resolveRules,
  retiredProblems,
  ruleLine,
  ruleLines,
  ruleProblems,
  statementProblems,
  withSystemChecks,
} from './rules.mjs'

const rule = (id, level, statement, extra = {}) => ({ id, level, statement, ...extra })
const system = new Map([['focus-ring', { id: 'focus-ring', level: 'must', statement: 'Draw the ring.', address: 'division-ds#focus-ring' }]])

describe('a rule', () => {
  it('passes with a level, a kebab-case id and one sentence', () => {
    expect(ruleProblems('button', [rule('one-primary', 'must-not', 'Put two primary buttons on a page, because the colour means less.')])).toEqual([])
  })

  it('needs a level from the list, lowercase', () => {
    expect(LEVELS).toEqual(['must', 'should', 'may', 'should-not', 'must-not'])
    expect(ruleProblems('button', [rule('a', 'MUST', 'Do a thing.')]).join()).toMatch(/level "MUST" is not one of/)
    expect(ruleProblems('button', [rule('a', 'required', 'Do a thing.')]).join()).toMatch(/is not one of/)
  })

  it('needs a kebab-case id, unique in its entry', () => {
    expect(ruleProblems('button', [rule('No_Danger', 'must', 'Do a thing.')]).join()).toMatch(/lowercase words joined by dashes/)
    expect(ruleProblems('button', [rule('a', 'must', 'Do a thing.'), rule('a', 'must', 'Do another thing.')]).join()).toMatch(/used twice/)
  })

  it('goes in level order, must to must-not', () => {
    const problems = ruleProblems('button', [rule('a', 'should', 'Do a thing.'), rule('b', 'must', 'Do another thing.')])
    expect(problems.join()).toMatch(/button#b: out of order: must after should/)
  })

  it('is one sentence: code, quotes and a reason after a comma do not count as a second', () => {
    expect(statementProblems('Import `src/lib/money.ts` by path, so "a.b" works.', 'must')).toEqual([])
    expect(statementProblems('Use it. It is good.', 'should').join()).toMatch(/more than one sentence/)
    expect(statementProblems('Use `x`. `y` too.', 'should').join()).toMatch(/more than one sentence/)
    expect(statementProblems('use it.', 'should').join()).toMatch(/starts with a capital/)
    expect(statementProblems('Use it', 'should').join()).toMatch(/ends with a full stop/)
  })

  it('has no RFC 2119 word in capitals: the level carries the strength', () => {
    expect(statementProblems('You MUST label it.', 'must').join()).toMatch(/"MUST" in capitals/)
    expect(statementProblems('It SHOULD NOT move.', 'should-not').join()).toMatch(/"SHOULD" in capitals/)
    // An ordinary "must" in the sentence is fine: DSDS retired the capitals check for this reason.
    expect(statementProblems('Keep it in the tab order when a button must stay reachable.', 'must')).toEqual([])
  })

  it('names the thing itself when it is negative, and is negative only at a negative level', () => {
    expect(statementProblems("Don't use danger for an undoable action.", 'must-not').join()).toMatch(/tag already says not/)
    expect(statementProblems('Never nest dialogs.', 'should-not').join()).toMatch(/tag already says not/)
    expect(statementProblems("Don't nest dialogs.", 'should').join()).toMatch(/is should-not or must-not/)
    expect(statementProblems('Use danger for an action that can be undone.', 'must-not')).toEqual([])
  })

  it("shows the wrong code on purpose in a negative rule's example, and the right code in a positive one", () => {
    expect(ruleProblems('b', [rule('a', 'must-not', 'Nest it.', { example: { right: '<A />' } })]).join()).toMatch(/shows the wrong code/)
    expect(ruleProblems('b', [rule('a', 'should', 'Wrap it.', { example: { wrong: '<A />' } })]).join()).toMatch(/shows the right code/)
    expect(ruleProblems('b', [rule('a', 'must', 'Wrap it.', { example: { right: '<A />', why: 'x' } })]).join()).toMatch(/only wrong and right/)
  })

  it('references a system rule that exists, at its level, instead of copying it', () => {
    expect(ruleProblems('b', [{ sameAs: 'focus-ring', level: 'must' }], { system })).toEqual([])
    expect(ruleProblems('b', [{ sameAs: 'focus-ring', level: 'should' }], { system }).join()).toMatch(/keeps the rule's level/)
    expect(ruleProblems('b', [{ sameAs: 'nope', level: 'must' }], { system }).join()).toMatch(/not a rule in AGENTS.md/)
    expect(ruleProblems('b', [{ sameAs: 'focus-ring', level: 'must', statement: 'Copy.' }], { system }).join()).toMatch(/only sameAs, level, example and checks/)
  })

  it('resolves to an address: the slug for its own rules, division-ds for a reference', () => {
    const resolved = resolveRules('card', [{ sameAs: 'focus-ring', level: 'must' }, rule('one-link', 'should', 'Hold one link.')], system)
    expect(resolved.map(item => item.address)).toEqual(['division-ds#focus-ring', 'card#one-link'])
    expect(ruleLine(resolved[1])).toBe('- **SHOULD** · Hold one link. (card#one-link)')
    expect(ruleLine({ ...resolved[1], level: 'must-not' })).toBe('- **MUST NOT** · Hold one link. (card#one-link)')
  })
})

describe('a retired address', () => {
  const retired = [{ address: 'button#old', retired: '2026-12-09', reason: 'Merged into button#new.' }]

  it('is never given to a new rule', () => {
    expect(retiredProblems({ current: new Set(['button#old']), published: new Set(), retired }).join()).toMatch(/retired and is never reused/)
  })

  it('is required when a published rule is gone', () => {
    expect(retiredProblems({ current: new Set(), published: new Set(['button#gone']), retired: [] }).join()).toMatch(/button#gone: this rule is gone/)
    expect(retiredProblems({ current: new Set(), published: new Set(['button#old']), retired })).toEqual([])
  })

  it('carries a date and a reason', () => {
    expect(retiredProblems({ current: new Set(), published: new Set(), retired: [{ address: 'button#x' }] }).join()).toMatch(/date it was retired and a reason/)
  })
})

describe('how a rule is checked (DSDS 0.25 checks)', () => {
  const test = { kind: 'programmatic', href: 'src/components/atoms/button/Button.test.tsx', role: 'test' }
  const person = { kind: 'manual', href: 'skills/division-ds/commands/review.md', note: 'the "Buttons" line' }
  const exists = path => path === test.href || path === person.href

  it('passes a check of a known kind whose file exists', () => {
    expect(checkProblems([test, person], { exists })).toEqual([])
    expect(ruleProblems('button', [rule('a', 'must', 'Do a thing.', { checks: [test] })], { exists })).toEqual([])
    expect(checkProblems(undefined)).toEqual([])
  })

  it('needs a kind from the list, and a role from the list when there is one', () => {
    expect(checkProblems([{ ...test, kind: 'automated' }]).join()).toMatch(/kind "automated" is not one of programmatic, discriminative, generative, manual/)
    expect(checkProblems([{ ...test, role: 'unit' }]).join()).toMatch(/role "unit" is not one of test, lint-rule, classifier, agent-test/)
    expect(checkProblems([{ ...test, by: 'me' }]).join()).toMatch(/not by/)
  })

  it('fails a programmatic or discriminative check with no href (DSDS-03), or one naming a file that does not exist', () => {
    expect(checkProblems([{ kind: 'programmatic', role: 'test' }]).join()).toMatch(/names the file that runs it in href \(DSDS-03\)/)
    expect(checkProblems([{ kind: 'discriminative', role: 'classifier' }]).join()).toMatch(/DSDS-03/)
    expect(checkProblems([{ ...test, href: 'scripts/check-renamed.mjs' }], { exists }).join()).toMatch(/"scripts\/check-renamed.mjs" does not exist/)
    expect(checkProblems([{ ...test, href: './scripts/x.mjs' }]).join()).toMatch(/from the repository root/)
    expect(checkProblems([{ ...test, href: 'https://example.com/test' }]).join()).toMatch(/not a URL/)
  })

  it('needs a note on a manual check, saying which cases the person looks at', () => {
    expect(checkProblems([{ kind: 'manual' }]).join()).toMatch(/a manual check says in note which cases/)
  })

  it('is a list of at least one, and is left out rather than empty', () => {
    expect(checkProblems([]).join()).toMatch(/leave it out when nothing checks the rule/)
  })

  it('fails checkedBy, which DSDS removed in 0.25', () => {
    expect(ruleProblems('button', [rule('a', 'must', 'Do a thing.', { checkedBy: 'test' })]).join()).toMatch(/checkedBy was removed in DSDS 0.25/)
  })

  it('reads as one line under the rule, and is not there when nothing checks it', () => {
    expect(checksLine([test, person])).toBe(
      'Checked by: test `src/components/atoms/button/Button.test.tsx`; then a person, with `skills/division-ds/commands/review.md` (the "Buttons" line).'
    )
    expect(checksLine([{ kind: 'programmatic', href: 'src/X.tsx', note: 'TypeScript rejects it.' }])).toBe('Checked by: the type checker, on `src/X.tsx` (TypeScript rejects it).')
    const resolved = { id: 'a', level: 'must', statement: 'Do a thing.', address: 'button#a' }
    expect(ruleLines({ ...resolved, checks: [test] })).toEqual([ruleLine(resolved), '  - Checked by: test `src/components/atoms/button/Button.test.tsx`.'])
    expect(ruleLines(resolved)).toEqual([ruleLine(resolved)])
  })

  it('comes with a reference to a system rule, then the component\'s own', () => {
    const withChecks = new Map([...system].map(([id, value]) => [id, { ...value, checks: [person] }]))
    const [resolved] = resolveRules('button', [{ sameAs: 'focus-ring', level: 'must', checks: [test] }], withChecks)
    expect(resolved.checks).toEqual([person, test])
    expect(resolveRules('button', [{ sameAs: 'focus-ring', level: 'must' }], system)[0]).not.toHaveProperty('checks')
  })

  it('attaches system checks by rule id, and throws on an id AGENTS.md does not have', () => {
    const list = [{ id: 'focus-ring' }, { id: 'one-primary' }]
    expect(withSystemChecks(list, { 'focus-ring': [person] })).toEqual([{ id: 'focus-ring', checks: [person] }, { id: 'one-primary' }])
    expect(() => withSystemChecks(list, { 'focus-rings': [person] })).toThrow(/no rule in AGENTS.md with the id focus-rings/)
  })
})

describe('the AGENTS.md rules', () => {
  it('read as blocks of tagged bullets, a bullet continuing on indented lines', () => {
    const [block] = parseSystemRules('<!-- topic: core -->\n\n**Focus.** Context.\n- **MUST** · Draw the ring,\n  always. (division-ds#focus-ring)')
    expect(block).toEqual({
      topic: 'core',
      title: 'Focus',
      context: 'Context.',
      rules: [{ id: 'focus-ring', level: 'must', statement: 'Draw the ring, always.', address: 'division-ds#focus-ring' }],
    })
  })

  it('fail loudly on a bullet that is not a rule, so a rule never drops out of the data', () => {
    expect(() => parseSystemRules('**Focus.**\n- Draw the ring.')).toThrow(/is not "- \*\*LEVEL\*\*/)
    expect(() => parseSystemRules('**Focus.**\n- **MUSTN** · Draw it. (division-ds#a)')).toThrow(/is not a level/)
    expect(() => parseSystemRules('**Focus.**\n- **MUST** · Draw it. (button#a)')).toThrow(/starts division-ds#/)
  })
})
