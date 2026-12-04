import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axeClean } from '../../../test/axe'
import { DatePresets, defaultPresets } from './DatePresets'

describe('DatePresets', () => {
  it('counts the usual periods back from today, each including it', () => {
    const presets = Object.fromEntries(defaultPresets('2026-03-10').map(p => [p.label, p.range]))
    expect(presets['Last 7 days']).toEqual({ start: '2026-03-04', end: '2026-03-10' })
    expect(presets['Last month']).toEqual({ start: '2026-02-01', end: '2026-02-28' })
    expect(presets['This year']).toEqual({ start: '2026-01-01', end: '2026-12-31' })
  })

  it('presses the preset that matches the range and reports a choice', async () => {
    const onSelect = vi.fn()
    const presets = defaultPresets('2026-03-10')
    render(<DatePresets presets={presets} value={presets[2].range} onSelect={onSelect} />)
    expect(screen.getByRole('button', { name: 'Last 7 days' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Today' })).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(screen.getByRole('button', { name: 'Yesterday' }))
    expect(onSelect).toHaveBeenCalledWith({ start: '2026-03-09', end: '2026-03-09' })
  })

  it('shows the pressed preset with the neutral selected surface, primary text and a 2px signal bar, never an orange fill', () => {
    const presets = defaultPresets('2026-03-10')
    render(<DatePresets presets={presets} value={presets[2].range} />)
    const pressed = screen.getByRole('button', { name: 'Last 7 days' })
    expect(pressed).toHaveClass('bg-[var(--color-surface-selected)]', 'text-[var(--color-text-primary)]', 'font-semibold')
    expect(pressed.className.split(/\s+/).filter(c => /(^|:)bg-.*accent-signal-(fill|indicator)/.test(c))).toEqual([])
    expect(pressed.className).not.toContain('indicator-ink')
    const bar = pressed.querySelector('[data-selected-indicator]')
    expect(bar).toHaveAttribute('aria-hidden', 'true')
    expect(bar).toHaveClass('absolute', 'inset-y-0', 'start-0', 'w-0.5', 'bg-[var(--color-accent-signal-indicator)]')
    const other = screen.getByRole('button', { name: 'Today' })
    expect(other.querySelector('[data-selected-indicator]')).toBeNull()
    expect(other).toHaveClass('hover:bg-[var(--color-accent-signal-wash)]')
  })

  it('is axe clean', async () => {
    render(<DatePresets />)
    expect(await axeClean(document.body)).toHaveNoViolations()
  })
})
