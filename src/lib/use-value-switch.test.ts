import { describe, expect, it } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useValueSwitch } from './use-value-switch'

describe('useValueSwitch', () => {
  it('gives no class on the first render', () => {
    const { result } = renderHook(({ value }) => useValueSwitch(value), { initialProps: { value: 12 as number | string | undefined } })
    expect(result.current.className).toBeUndefined()
  })

  it('keeps the same key and no class when the same value comes again', () => {
    const { result, rerender } = renderHook(({ value }) => useValueSwitch(value), { initialProps: { value: 12 as number | string | undefined } })
    const first = result.current.key
    rerender({ value: 12 })
    expect(result.current.key).toBe(first)
    expect(result.current.className).toBeUndefined()
  })

  it('switches a value that appears where there was none (a count shown for the first time)', () => {
    const { result, rerender } = renderHook(({ value }) => useValueSwitch(value), { initialProps: { value: undefined as number | string | undefined } })
    expect(result.current.className).toBeUndefined()
    rerender({ value: 3 })
    expect(result.current.className).toBe('anim-value-switch')
  })

  it('gives a new key and the switch class on every change, so the animation replays', () => {
    const { result, rerender } = renderHook(({ value }) => useValueSwitch(value), { initialProps: { value: 12 as number | string | undefined } })
    const first = result.current.key
    rerender({ value: 13 })
    expect(result.current.className).toBe('anim-value-switch')
    const second = result.current.key
    expect(second).not.toBe(first)
    rerender({ value: 13 })
    expect(result.current.key).toBe(second)
    rerender({ value: '14' })
    expect(result.current.key).not.toBe(second)
    expect(result.current.className).toBe('anim-value-switch')
  })
})
