import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { useDelayedLoading } from './use-delayed-loading'

const wait = (ms: number) => act(() => { vi.advanceTimersByTime(ms) })

describe('useDelayedLoading', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('is false while idle, and never true for a load that ends within the delay', () => {
    const { result, rerender } = renderHook(({ loading }) => useDelayedLoading(loading), { initialProps: { loading: false } })
    expect(result.current).toBe(false)
    rerender({ loading: true })
    expect(result.current).toBe(false)
    wait(150)
    expect(result.current).toBe(false)
    rerender({ loading: false })
    wait(1000)
    expect(result.current).toBe(false)
  })

  it('turns true after 200ms and stays true for at least 300ms once shown', () => {
    const { result, rerender } = renderHook(({ loading }) => useDelayedLoading(loading), { initialProps: { loading: true } })
    wait(199)
    expect(result.current).toBe(false)
    wait(1)
    expect(result.current).toBe(true)
    wait(50)
    rerender({ loading: false }) // the load ends at 250ms; shown since 200ms
    expect(result.current).toBe(true)
    wait(249)
    expect(result.current).toBe(true) // 499ms
    wait(1)
    expect(result.current).toBe(false) // 500ms
  })

  it('goes false at once when the load ends after the minimum has passed', () => {
    const { result, rerender } = renderHook(({ loading }) => useDelayedLoading(loading), { initialProps: { loading: true } })
    wait(700)
    expect(result.current).toBe(true)
    rerender({ loading: false })
    expect(result.current).toBe(false)
  })

  it('stays shown, with no restart, when a load begins again during the hold', () => {
    const { result, rerender } = renderHook(({ loading }) => useDelayedLoading(loading), { initialProps: { loading: true } })
    wait(250)
    rerender({ loading: false })
    wait(100)
    rerender({ loading: true })
    wait(1000)
    expect(result.current).toBe(true)
    rerender({ loading: false })
    expect(result.current).toBe(false)
  })

  it('takes a delay and a minimum visible time', () => {
    const { result, rerender } = renderHook(({ loading }) => useDelayedLoading(loading, { delay: 50, minVisible: 100 }), {
      initialProps: { loading: true },
    })
    wait(50)
    expect(result.current).toBe(true)
    rerender({ loading: false })
    wait(99)
    expect(result.current).toBe(true)
    wait(1)
    expect(result.current).toBe(false)
  })
})
