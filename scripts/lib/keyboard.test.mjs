import { describe, expect, it } from 'vitest'
import { focusableBySlug, focusableReason, keyboardList, keyboardProblems, keyNameProblems, restatesKey } from './keyboard.mjs'

const meta = keyboard => ({ slug: 'thing', name: 'Thing', title: 'Thing', keyboard })
const TAB = { key: 'Tab', does: 'Moves focus to the thing in page order, after the control before it.' }

describe('key names', () => {
  it('takes KeyboardEvent.key names and chords joined with +', () => {
    for (const key of ['Tab', 'Shift+Tab', 'Ctrl+K', 'Ctrl+Shift+L', 'ArrowDown', 'PageUp', 'Escape', 'Space', 'F8', 'A–Z', '0–9', '/', ':', 'J']) {
      expect(keyNameProblems(key), key).toEqual([])
    }
  })

  it('names the spelling to use for a synonym', () => {
    expect(keyNameProblems('Esc')[0]).toContain('write "Escape"')
    expect(keyNameProblems('↓')[0]).toContain('write "ArrowDown"')
    expect(keyNameProblems('Page Up')[0]).toContain('write "PageUp"')
  })

  it('refuses a made-up key and modifiers out of order', () => {
    expect(keyNameProblems('Enterr')[0]).toContain('is not a key name')
    expect(keyNameProblems('Shift+Ctrl+K')[0]).toContain('order')
    expect(keyNameProblems('Tab+Enter')[0]).toContain('is not a modifier')
  })
})

describe('a result that only restates the key (the circular definition)', () => {
  it('fails "Escape: escapes the dialog" and "Enter: activates it"', () => {
    expect(restatesKey('Escapes the dialog.', 'Escape', ['Dialog'])).toBe(true)
    expect(restatesKey('Activates it.', 'Enter', ['Button'])).toBe(true)
    expect(restatesKey('Toggles it.', 'Space', ['Switch'])).toBe(true)
  })

  it('passes a sentence that names the result', () => {
    expect(restatesKey('Closes the dialog and returns focus to the trigger.', 'Escape', ['Dialog'])).toBe(false)
  })
})

describe('keyboardProblems', () => {
  it('passes a key table with a Tab row and results that say what happens', () => {
    expect(keyboardProblems(meta([TAB, { key: 'Escape', does: 'Closes the list, and focus goes back to the trigger.' }]))).toEqual([])
  })

  it('wants focus named when a key closes or removes something', () => {
    const [problem] = keyboardProblems(meta([TAB, { key: 'Escape', does: 'Closes the list without picking anything.' }]))
    expect(problem).toContain('say where focus goes')
  })

  it('does not ask a Tab row to say where focus goes after a Remove button', () => {
    expect(keyboardProblems(meta([{ key: 'Tab', does: 'Moves through each file link and its Remove button.' }]))).toEqual([])
  })

  it('wants a Tab row, one row per key, and no empty list', () => {
    expect(keyboardProblems(meta([{ key: 'Enter', does: 'Submits the form and keeps focus on the field.' }]))[0]).toContain('no Tab row')
    expect(keyboardProblems(meta([TAB, TAB])).join()).toContain('listed twice')
    expect(keyboardProblems(meta([]))[0]).toContain('an empty list')
    expect(keyboardProblems(meta(undefined))[0]).toContain('missing')
  })

  it('reads the old { keys } shape as wrong, with the shape to use', () => {
    expect(keyboardProblems(meta([{ keys: ['Tab'], does: 'Moves focus.' }]))[0]).toContain("{ key: 'Enter'")
  })

  it('takes none with a one-sentence reason', () => {
    expect(keyboardProblems(meta({ none: 'Not focusable: the button or link that wraps it takes the focus.' }))).toEqual([])
    expect(keyboardProblems(meta({ none: 'None.' }))[0]).toContain('says why')
    expect(keyboardProblems(meta({ none: 'Not focusable. The wrapper takes it instead of this.' })).join()).toContain('one sentence')
  })

  it('refuses none when the source renders something focusable', () => {
    const [problem] = keyboardProblems(meta({ none: 'Not focusable: the button or link that wraps it takes the focus.' }), 'renders <button>')
    expect(problem).toBe('thing keyboard: none, but the source renders <button>; list its keys')
  })
})

describe('what takes focus in a source', () => {
  it('finds native controls, a tabIndex, and a Radix primitive that takes focus', () => {
    expect(focusableReason('return <button type="button">Go</button>')).toBe('renders <button>')
    expect(focusableReason('<a href={href}>{label}</a>')).toBe('renders <a>')
    expect(focusableReason('<div tabIndex={0} />')).toBe('sets a tabIndex other than -1')
    expect(focusableReason("import { Tooltip as RadixTooltip } from 'radix-ui'")).toBe('uses Radix Tooltip, which takes focus')
  })

  it('ignores tabIndex -1, inert Radix primitives and tags that only start with a', () => {
    expect(focusableReason('<div tabIndex={-1} />')).toBeNull()
    expect(focusableReason("import { Avatar as RadixAvatar, Slot } from 'radix-ui'")).toBeNull()
    expect(focusableReason('<abbr title="x" /><article><aside /></article>')).toBeNull()
  })

  it('counts a component that renders a focusable one of the system', () => {
    const reasons = focusableBySlug([
      { slug: 'button', source: 'export function Button() { return <button /> }' },
      { slug: 'card', source: 'export function Card() { return <div><Button>Go</Button></div> }' },
      { slug: 'badge', source: 'export function Badge() { return <span /> }' },
    ])
    expect(reasons).toEqual({ button: 'renders <button>', card: 'renders <Button>, which takes focus', badge: null })
  })
})

describe('keyboardList', () => {
  it('writes one line per key, or the none reason', () => {
    expect(keyboardList([TAB])).toEqual([`- Tab: ${TAB.does}`])
    expect(keyboardList({ none: 'Not focusable: read in place.' })).toEqual(['- Takes no keyboard input. Not focusable: read in place.'])
  })
})
