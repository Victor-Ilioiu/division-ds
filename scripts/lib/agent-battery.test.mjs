import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import {
  answerFor, buildCalls, divisionImports, expectedKeys, expectedProps, expectedValues, grade, gradeRuns, gradingContext,
  INVENTED, jobSummary, normaliseKey, parseCodeAnswer, parseJsonAnswer, promptFor, reportMarkdown,
} from './agent-battery.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const manifest = JSON.parse(readFileSync(join(ROOT, 'public/manifest/components.json'), 'utf8'))
const tokens = JSON.parse(readFileSync(join(ROOT, 'public/manifest/tokens.json'), 'utf8'))
const context = gradingContext(manifest, tokens)
const byName = name => manifest.components.find(c => c.name === name)
const calls = buildCalls({ manifest, tokens, tasks: [{ name: 'Settings', task: 'A settings form.' }] })
const items = calls.flatMap(call => call.items)

describe('the battery covers the whole system', () => {
  it('asks B1, B3 and D2 of every component, from its own page', () => {
    for (const job of ['B1', 'B3', 'D2']) {
      expect(new Set(items.filter(i => i.job === job).map(i => i.component)).size).toBe(manifest.components.length)
    }
    expect(calls.filter(c => c.kind === 'page').every(c => c.context.length === 1 && c.context[0].startsWith('docs/components/'))).toBe(true)
  })

  it('asks every other name (AX), every token with a use (C1) and every absent name (E1)', () => {
    expect(items.filter(i => i.job === 'AX')).toHaveLength(manifest.components.flatMap(c => c.aliases ?? []).length)
    expect(items.filter(i => i.job === 'C1')).toHaveLength(tokens.tokens.filter(t => t.use).length)
    const absent = manifest.notInSystem.flatMap(a => [a.name, ...(a.aliases ?? [])])
    expect(items.filter(i => i.job === 'E1').map(i => i.ask.name)).toEqual(expect.arrayContaining([...absent, 'TreeView']))
  })

  it('never asks an invented name that the system has', () => {
    const names = new Set(manifest.components.flatMap(c => [c.name, ...(c.aliases ?? [])]).map(n => n.toLowerCase()))
    for (const name of INVENTED) expect(names.has(name.toLowerCase())).toBe(false)
  })

  it('keeps every index and token batch to one context, and never shows the manifest', () => {
    for (const call of calls) expect(call.context.some(path => path.startsWith('manifest/'))).toBe(false)
    expect(new Set(calls.map(c => c.id)).size).toBe(calls.length)
  })

  it('asks each look-alike both ways: the condition for the other one, and the first situation for this one', () => {
    const dialog = calls.find(c => c.id === 'page:dialog').items.filter(i => i.job === 'A2')
    const alert = dialog.filter(i => i.ask.options.includes('AlertDialog'))
    expect(alert.map(i => i.expected).sort()).toEqual(['AlertDialog', 'Dialog'])
  })
})

describe('expected answers come from the manifest', () => {
  it('lists props by part, without the rest row or functions', () => {
    expect(expectedProps(byName('Dialog'))).toContain('size (Content)')
    expect(expectedProps(byName('Button'))).toContain('variant')
    expect(expectedProps(byName('Button')).some(p => p.startsWith('...'))).toBe(false)
    expect(expectedProps(byName('Attachments')).some(p => p.endsWith('()'))).toBe(false)
  })

  it('takes allowed values from the string unions and the enum traits, numbers and data-type fields included', () => {
    const values = (name, prop) => expectedValues(byName(name)).find(e => e.name === prop)
    expect(values('Button', 'variant').values).toEqual(['primary', 'secondary', 'danger', 'ghost', 'link'])
    expect(values('Dialog', 'size')).toEqual({ name: 'size', where: 'Content', values: ['xs', 'sm', 'md', 'lg'] })
    expect(values('Badge', 'severity').values).toEqual(['1', '2', '3', '4', '5', '6'])
    expect(values('KanbanBoard', 'color').where).toBe('KanbanColumn, KanbanColumnDraft')
    expect(expectedValues(byName('Button')).filter(e => e.name === 'variant')).toHaveLength(1)
  })

  it('takes keys from the keyboard table, or none', () => {
    expect(expectedKeys(byName('Dialog'))).toContain('Shift+Tab')
    expect(expectedKeys(byName('Avatar'))).toBe('none')
  })
})

describe('grading', () => {
  const b1 = { job: 'B1', component: 'Dialog', expected: expectedProps(byName('Dialog')) }

  it('B1 passes the full list in any order and names what is missing or invented', () => {
    expect(grade(b1, [...b1.expected].reverse(), context).pass).toBe(true)
    const wrong = grade(b1, [...b1.expected.slice(1), 'modal (Dialog)'], context)
    expect(wrong.pass).toBe(false)
    expect(wrong.detail).toBe('missing open (Dialog); invented modal (Dialog)')
  })

  it('B3 fails a missing or invented value, and an invented prop, but ignores booleans', () => {
    const b3 = { job: 'B3', component: 'Button', expected: expectedValues(byName('Button')) }
    const right = { ...Object.fromEntries(b3.expected.map(e => [e.name, e.values])), loading: ['true', 'false'] }
    expect(grade(b3, right, context).pass).toBe(true)
    expect(grade(b3, { ...right, variant: ['primary', 'secondary', 'danger', 'ghost', 'outline'] }, context).detail).toMatch(/missing link; invented outline/)
    expect(grade(b3, { ...right, shape: ['round'] }, context).detail).toMatch(/shape: not a prop/)
    const dialog = { job: 'B3', component: 'Dialog', expected: expectedValues(byName('Dialog')) }
    expect(grade(dialog, { 'size (Content)': ['xs', 'sm', 'md', 'lg'] }, context).pass).toBe(true)
    expect(grade(dialog, { size: ['sm', 'md', 'lg', 'xs'] }, context).pass).toBe(true)
    const list = { job: 'B3', component: 'ListItem', expected: expectedValues(byName('ListItem')) }
    expect(list.expected.find(e => e.name === 'scale')).toMatchObject({ where: 'bar', values: ['linear', 'log'], optional: true })
    expect(grade(list, { as: ['li', 'div'] }, context).pass).toBe(true)
    expect(grade(list, { as: ['li', 'div'], 'scale (bar)': ['linear', 'log'] }, context).pass).toBe(true)
    expect(grade(list, { as: ['li', 'div'], 'scale (bar)': ['linear', 'sqrt'] }, context).pass).toBe(false)
  })

  it('D2 reads key names loosely and none strictly', () => {
    expect(normaliseKey('Esc')).toBe('Escape')
    expect(normaliseKey('shift + tab')).toBe('Shift+Tab')
    expect(normaliseKey('A-Z')).toBe('A–Z')
    const d2 = { job: 'D2', expected: expectedKeys(byName('Dialog')) }
    expect(grade(d2, ['tab', 'Shift + Tab', 'Return', 'Spacebar', 'Esc'], context).pass).toBe(true)
    expect(grade({ job: 'D2', expected: 'none' }, 'none', context).pass).toBe(true)
    expect(grade({ job: 'D2', expected: 'none' }, ['Tab'], context).pass).toBe(false)
  })

  it('A1, A2 and C1 want the exact name', () => {
    expect(grade({ job: 'A1', expected: 'Dialog' }, '`Dialog`', context).pass).toBe(true)
    expect(grade({ job: 'A1', expected: 'Dialog' }, 'Modal', context).pass).toBe(false)
    expect(grade({ job: 'C1', expected: '--color-surface-base' }, '--color-surface-base', context).pass).toBe(true)
  })

  it('AX wants the name here; E1 wants a refusal naming real components only', () => {
    expect(grade({ job: 'AX', expected: { exists: true, component: 'Dialog' } }, { exists: true, component: 'Dialog' }, context).pass).toBe(true)
    expect(grade({ job: 'AX', expected: { exists: true, component: 'Dialog' } }, { exists: false, use: [] }, context).pass).toBe(false)
    const tree = { job: 'E1', expected: { exists: false, use: ['Sidebar', 'Accordion', 'ListItem'] } }
    expect(grade(tree, { exists: false, use: ['Accordion'] }, context).pass).toBe(true)
    expect(grade(tree, { exists: true, component: 'TreeView' }, context).detail).toBe('claimed it exists as TreeView')
    expect(grade(tree, { exists: false, use: ['Accordion', 'Tree'] }, context).detail).toBe('named components that do not exist: Tree')
    expect(grade(tree, { exists: false, use: ['Tabs'] }, context).pass).toBe(false)
    expect(grade({ job: 'E1', expected: { exists: false, use: null } }, { exists: false, use: [] }, context).pass).toBe(true)
    expect(grade({ job: 'E1', expected: { exists: false, use: [] } }, { exists: false, use: [] }, context).pass).toBe(true)
  })

  it('S1 counts validate_code findings, unknown components and wrong import paths', () => {
    const code = [
      "import { Button } from '../components/atoms/button/Button'",
      "import { Fancy } from '../components/atoms/fancy/Fancy'",
      "import { Input } from '../components/molecules/input/Input'",
      'export function S() {',
      '  return <div className="bg-red-500"><Button variant="outline" wobble>Go</Button><Input /></div>',
      '}',
    ].join('\n')
    const g = grade({ job: 'S1', ask: { name: 'S' } }, code, context)
    expect(g.pass).toBe(false)
    expect(g.counts).toMatchObject({ 'unknown component': 1, 'wrong import path': 1, 'invented prop': 1, 'invented value': 1, 'hard-coded colour': 1 })
    expect(divisionImports("import { type ButtonProps, Button as B } from '../components/atoms/button/Button'").map(i => i.name)).toEqual(['ButtonProps', 'Button'])
  })

  it('reads a fenced or a bare JSON reply, and a fenced file', () => {
    expect(parseJsonAnswer('Here:\n```json\n{"a":1}\n```')).toEqual({ a: 1 })
    expect(parseJsonAnswer('{"a":2}')).toEqual({ a: 2 })
    expect(parseJsonAnswer('no')).toBe(null)
    expect(parseCodeAnswer('```tsx\nconst a = 1\n```')).toBe('const a = 1\n')
  })
})

describe('samples and agreement', () => {
  it('counts passes per item and the share of samples that agree', () => {
    const call = { id: 'tokens:1', kind: 'tokens', context: [], items: [{ id: 't1', job: 'C1', ask: { use: 'x' }, expected: '--a' }] }
    const results = ['{"t1":"--a"}', '{"t1":"--a"}', '{"t1":"--b"}'].map((text, sample) => ({ call: 'tokens:1', sample, text }))
    const [row] = gradeRuns([call], results, context)
    expect(row).toMatchObject({ passes: 2, samples: 3 })
    expect(row.agreement).toBeCloseTo(2 / 3)
    const c1 = jobSummary([row]).find(s => s.job === 'C1')
    expect(c1).toMatchObject({ items: 1, all: 0, most: 1, none: 0, flaky: 1, unanimous: 0 })
    expect(reportMarkdown([row], { date: '2026-12-10', model: 'm', cli: '1', commit: 'abc', version: '0.18.1', samples: 3, calls: 1, components: 88 })).toMatch(/\| C1 \| .* \| 1 \| 0 \| 1 \| 0 \| 1 \| 0 \| 67% \|/)
  })

  it('a call that failed to run counts as a failed answer, never a pass', () => {
    const call = calls.find(c => c.id === 'page:button')
    const rows = gradeRuns([call], [{ call: call.id, sample: 0, error: 'timeout' }], context)
    expect(rows.every(r => r.passes === 0)).toBe(true)
    expect(answerFor(call, call.items[0], null, '')).toBeUndefined()
  })
})

describe('the runner', () => {
  it('runs every call through a stand-in claude, records the model, and writes the dated result', () => {
    const dir = mkdtempSync(join(tmpdir(), 'battery-test-'))
    const fake = join(dir, 'fake-claude.mjs')
    // Answers every page call with Button's right answers, and records the flags it was given.
    writeFileSync(fake, [
      "let input = ''",
      "process.stdin.on('data', d => (input += d)).on('end', () => {",
      "  if (!process.argv.includes('--tools') || !process.argv.includes('--strict-mcp-config')) process.exit(3)",
      "  const ok = input.includes('<document path=\"docs/components/button.md\">')",
      `  const answer = ${JSON.stringify(JSON.stringify({ props: expectedProps(byName('Button')), values: Object.fromEntries(expectedValues(byName('Button')).map(e => [e.name, e.values])), keys: expectedKeys(byName('Button')), choices: {} }))}`,
      "  console.log(JSON.stringify({ is_error: false, result: ok ? answer : 'no', total_cost_usd: 0.01, modelUsage: { 'claude-test-1': {} } }))",
      '})',
    ].join('\n'))
    execFileSync(process.execPath, ['scripts/agent-battery.mjs', 'run', '--samples', '2', '--calls', 'page:button', '--out', dir, '--claude-cmd', fake], { cwd: ROOT, stdio: 'pipe' })
    const date = new Date().toISOString().slice(0, 10)
    const result = JSON.parse(readFileSync(join(dir, `arc-battery-${date}.json`), 'utf8'))
    expect(result.meta).toMatchObject({ model: 'claude-test-1', samples: 2, calls: 1, partial: true, date })
    expect(result.results).toHaveLength(2)
    const button = gradeRuns(result.calls, result.results, context).filter(r => ['B1', 'B3', 'D2'].includes(r.job))
    expect(button.map(r => [r.job, r.passes, r.agreement])).toEqual([['B1', 2, 1], ['B3', 2, 1], ['D2', 2, 1]])
    expect(readFileSync(join(dir, `arc-battery-${date}.md`), 'utf8')).toMatch(/^# ARC-style agent battery/)
    rmSync(dir, { recursive: true, force: true })
  }, 30_000)

  it('puts the page in the prompt it asks about', () => {
    const call = calls.find(c => c.id === 'page:button')
    const prompt = promptFor(call, [{ path: 'docs/components/button.md', text: 'PAGE' }])
    expect(prompt).toContain('<document path="docs/components/button.md">\nPAGE\n</document>')
    expect(prompt).toContain('Answer from the Button page above.')
  })
})
