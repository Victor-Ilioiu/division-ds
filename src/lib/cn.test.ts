import { describe, it, expect } from 'vitest'
import { cn } from './cn'

describe('cn', () => {
  it('joins plain class strings', () => {
    expect(cn('a', 'b')).toBe('a b')
  })

  it('drops falsy values', () => {
    expect(cn('a', false, undefined, 'c')).toBe('a c')
  })

  it('lets a later Tailwind class win over an earlier conflicting one', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4')
  })

  it('resolves conflicts between arbitrary-value classes too', () => {
    expect(cn('bg-[var(--a)]', 'bg-[var(--b)]')).toBe('bg-[var(--b)]')
  })

  it('reads the dense type roles as font sizes, not colours', () => {
    // As colours, text-micro would be dropped by the text colour that follows it.
    expect(cn('text-micro', 'text-[var(--color-text-secondary)]')).toBe('text-micro text-[var(--color-text-secondary)]')
    expect(cn('text-label', 'text-sm')).toBe('text-sm')
    expect(cn('text-sm', 'text-caption')).toBe('text-caption')
  })
})
