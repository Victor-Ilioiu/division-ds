import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axeClean } from '../../../test/axe'
import { FormField } from '../form-field/FormField'
import { Calendar } from './Calendar'
import { DateField } from './DateField'
import { DatePicker } from './DatePicker'
import { today as todayIso } from './date-utils'

const segments = (name: string) => within(screen.getByRole('group', { name })).getAllByRole('spinbutton')
const texts = (name: string) => segments(name).map(s => s.textContent)

describe('DateField', () => {
  it('orders the segments the way the locale writes a date', () => {
    render(
      <>
        <DateField label="GB" locale="en-GB" />
        <DateField label="US" locale="en-US" />
      </>
    )
    expect(segments('GB').map(s => s.getAttribute('aria-label'))).toEqual(['Day', 'Month', 'Year'])
    expect(segments('US').map(s => s.getAttribute('aria-label'))).toEqual(['Month', 'Day', 'Year'])
    expect(segments('GB')[0]).toHaveAttribute('aria-valuetext', 'Empty')
  })

  it('writes the segments in the field format and keeps the names from the locale', () => {
    render(<DateField label="Date" locale="en-US" fieldFormat={{ order: 'dmy', separator: '.' }} value="2026-12-06" />)
    expect(segments('Date').map(s => s.getAttribute('aria-label'))).toEqual(['Day', 'Month', 'Year'])
    expect(texts('Date')).toEqual(['06', '12', '2026'])
    expect(screen.getByRole('group', { name: 'Date' })).toHaveTextContent('06.12.2026')
  })

  it('moves on by itself as digits are typed, and reports the whole date once', async () => {
    const onValueChange = vi.fn()
    render(<DateField label="Date" locale="en-GB" onValueChange={onValueChange} />)
    await userEvent.click(segments('Date')[0])
    // "4" can only be the 4th, so the day is done after one digit.
    await userEvent.keyboard('4112026')
    expect(texts('Date')).toEqual(['04', '11', '2026'])
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenCalledWith('2026-11-04')
  })

  it('types a date in the field format, and its separator jumps to the next segment', async () => {
    const onValueChange = vi.fn()
    const { unmount } = render(<DateField label="Date" locale="en-US" fieldFormat={{ order: 'dmy', separator: '.' }} onValueChange={onValueChange} />)
    await userEvent.click(segments('Date')[0])
    await userEvent.keyboard('06122026')
    expect(texts('Date')).toEqual(['06', '12', '2026'])
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenCalledWith('2026-12-06')
    unmount()

    render(<DateField label="Date" locale="en-US" fieldFormat={{ order: 'dmy', separator: '.' }} />)
    const [day, month] = segments('Date')
    await userEvent.click(day)
    // "1" could still become 10 to 19, so only the separator moves on.
    await userEvent.keyboard('1.')
    expect(day).toHaveTextContent('1')
    expect(month).toHaveFocus()
  })

  it('steps a segment with the arrow keys and clears it with Backspace', async () => {
    const onValueChange = vi.fn()
    render(<DateField label="Date" locale="en-GB" defaultValue="2026-11-30" onValueChange={onValueChange} />)
    const [day] = segments('Date')
    day.focus()
    await userEvent.keyboard('{ArrowUp}')
    expect(day).toHaveTextContent('01') // 30 November + 1 wraps to the 1st
    await userEvent.keyboard('{ArrowDown}')
    expect(day).toHaveTextContent('30')
    await userEvent.keyboard('{Backspace}')
    expect(day).toHaveAttribute('aria-valuetext', 'Empty')
    expect(onValueChange).toHaveBeenLastCalledWith('')
  })

  it('marks a date that does not exist, or is out of range, as invalid', async () => {
    render(
      <>
        <DateField label="Missing" locale="en-GB" />
        <DateField label="Late" locale="en-GB" defaultValue="2027-01-05" max="2026-12-31" />
      </>
    )
    await userEvent.click(segments('Missing')[0])
    await userEvent.keyboard('31022026')
    expect(screen.getByRole('group', { name: 'Missing' })).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('group', { name: 'Late' })).toHaveAttribute('aria-invalid', 'true')
  })

  it('submits the ISO value with a form', () => {
    const { container } = render(<DateField label="Date" name="due" defaultValue="2026-11-14" />)
    expect(container.querySelector('input[type="hidden"][name="due"]')).toHaveValue('2026-11-14')
  })
})

describe('Calendar', () => {
  it('names each day with its full date and marks the picked one', () => {
    render(<Calendar value="2026-11-14" locale="en-GB" />)
    const picked = screen.getByRole('button', { name: /14 November 2026/ })
    expect(picked).toHaveAttribute('tabindex', '0')
    expect(picked.closest('td')).toHaveAttribute('aria-selected', 'true')
  })

  it('draws the picked day with the neutral selected surface and a 2px signal underline, never an orange fill', () => {
    const { container } = render(<Calendar value="2026-11-14" locale="en-GB" />)
    const picked = screen.getByRole('button', { name: /14 November 2026/ })
    const square = picked.querySelector('[aria-hidden="true"].absolute.inset-1')!
    expect(square).toHaveClass('bg-[var(--color-surface-selected)]', 'shadow-[inset_0_-2px_0_var(--color-accent-signal-indicator)]')
    expect(picked.className).not.toContain('indicator-ink')
    expect(picked.innerHTML).not.toContain('indicator-ink')
    expect(picked.querySelector('span.relative')).toHaveClass('font-semibold', 'text-[var(--color-text-primary)]')
    expect(container.querySelector('[class*="bg-[var(--color-accent-signal-indicator)]"]')).toBeNull()
  })

  it('draws a range band on surface.selected, never the orange wash, and the ends as solid neutral squares', () => {
    const state = (d: string) => (d === '2026-11-09' ? 'start' : d === '2026-11-12' ? 'end' : d > '2026-11-09' && d < '2026-11-12' ? 'middle' : undefined)
    const { container } = render(<Calendar dayState={state} defaultMonth="2026-11-01" locale="en-GB" />)
    const cell = (re: RegExp) => screen.getByRole('button', { name: re }).closest('td')!
    const squareOf = (re: RegExp) => screen.getByRole('button', { name: re }).querySelector('[aria-hidden="true"].absolute.inset-1')
    const numberOf = (re: RegExp) => screen.getByRole('button', { name: re }).querySelector('span.relative')!
    expect(cell(/ 10 November 2026/)).toHaveClass('bg-[var(--color-surface-selected)]')
    expect(cell(/ 9 November 2026/).className).toContain('var(--color-surface-selected)_50%')
    expect(cell(/ 12 November 2026/).className).toContain('var(--color-surface-selected)_50%')
    container.querySelectorAll('td').forEach(td => expect(td.className).not.toContain('accent-signal-wash'))
    // The ends are a solid neutral square, not the band's own colour, with base ink and a base-ink underline
    // (the signal underline measures 1.45:1 and 1.24:1 on border.selection, under the 3:1 a line needs).
    for (const re of [/ 9 November 2026/, / 12 November 2026/]) {
      const square = squareOf(re)!
      expect(square).toHaveClass('bg-[var(--color-border-selection)]', 'shadow-[inset_0_-2px_0_var(--color-surface-base)]')
      expect(square).not.toHaveClass('bg-[var(--color-surface-selected)]')
      expect(square.className).not.toContain('accent-signal-indicator')
      expect(numberOf(re)).toHaveClass('font-semibold', 'text-[var(--color-surface-base)]')
      expect(numberOf(re)).not.toHaveClass('text-[var(--color-text-primary)]')
    }
    // A middle day has no square of its own: the band is the cell.
    expect(squareOf(/ 10 November 2026/)).toBeNull()
    // A day outside the range still takes the wash on hover.
    expect(screen.getByRole('button', { name: / 20 November 2026/ }).className).toContain('hover:bg-[var(--color-accent-signal-wash)]')
  })

  it('draws a one-day range as a single solid end, and keeps a single picked day on its tint', () => {
    const { unmount } = render(<Calendar dayState={d => (d === '2026-11-09' ? 'start-end' : undefined)} defaultMonth="2026-11-01" locale="en-GB" />)
    expect(screen.getByRole('button', { name: / 9 November 2026/ }).querySelector('.inset-1')).toHaveClass('bg-[var(--color-border-selection)]')
    unmount()
    render(<Calendar value="2026-11-09" defaultMonth="2026-11-01" locale="en-GB" />)
    const single = screen.getByRole('button', { name: / 9 November 2026/ })
    expect(single.querySelector('.inset-1')).toHaveClass('bg-[var(--color-surface-selected)]', 'shadow-[inset_0_-2px_0_var(--color-accent-signal-indicator)]')
    expect(single.querySelector('span.relative')).toHaveClass('text-[var(--color-text-primary)]')
  })

  it('draws the today bar in base ink on a solid end, and in text.primary on a single picked day', () => {
    const today = todayIso()
    const bar = (container: HTMLElement) => container.querySelector('button[aria-current="date"] > [aria-hidden="true"].w-3')!
    const end = render(<Calendar dayState={d => (d === today ? 'end' : undefined)} defaultMonth={today} />)
    expect(bar(end.container)).toHaveClass('bottom-[9px]', 'bg-[var(--color-surface-base)]')
    end.unmount()
    const single = render(<Calendar value={today} />)
    expect(bar(single.container)).toHaveClass('bg-[var(--color-text-primary)]')
  })

  it('lifts the today bar above the underline when the picked day is also today, and keeps it low otherwise', () => {
    const today = todayIso()
    const bar = (container: HTMLElement) =>
      container.querySelector('button[aria-current="date"] > [aria-hidden="true"].w-3')!
    const picked = render(<Calendar value={today} />)
    expect(bar(picked.container)).toHaveClass('bottom-[9px]')
    expect(bar(picked.container)).not.toHaveClass('bottom-1.5')
    picked.unmount()
    // Today shown but another day picked: there is no underline to clear, so the bar stays low.
    const other = render(<Calendar value="2001-01-01" defaultMonth={today} />)
    expect(bar(other.container)).toHaveClass('bottom-1.5')
    expect(bar(other.container)).not.toHaveClass('bottom-[9px]')
  })

  it('moves by day, week and month with the keyboard, and picks with Enter', async () => {
    const onSelect = vi.fn()
    render(<Calendar value="2026-11-14" onSelect={onSelect} locale="en-GB" weekStartsOn={1} />)
    screen.getByRole('button', { name: /14 November 2026/ }).focus()
    await userEvent.keyboard('{ArrowRight}{ArrowDown}')
    expect(document.activeElement).toHaveAccessibleName(/22 November 2026/)
    await userEvent.keyboard('{PageDown}')
    expect(document.activeElement).toHaveAccessibleName(/22 December 2026/)
    expect(screen.getByText('December 2026', { selector: 'p' })).toBeInTheDocument()
    await userEvent.keyboard('{Home}')
    expect(document.activeElement).toHaveAccessibleName(/^Monday,? 21 December 2026/)
    await userEvent.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledWith('2026-12-21')
  })

  it('announces and refuses days outside the limits', async () => {
    const onSelect = vi.fn()
    render(<Calendar value="2026-11-14" min="2026-11-10" onSelect={onSelect} locale="en-GB" />)
    const early = screen.getByRole('button', { name: /9 November 2026, unavailable/ })
    expect(early).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(early)
    expect(onSelect).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeDisabled()
  })
})

describe('DatePicker', () => {
  it('opens on the picked day, fills the field and gives focus back to the button', async () => {
    const onValueChange = vi.fn()
    render(<DatePicker label="Delivery" locale="en-GB" defaultValue="2026-11-14" onValueChange={onValueChange} />)
    await userEvent.click(screen.getByRole('button', { name: /Choose date, Saturday,? 14 November 2026/ }))
    expect(document.activeElement).toHaveAccessibleName(/14 November 2026/)
    await userEvent.keyboard('{ArrowRight}{Enter}')
    expect(onValueChange).toHaveBeenCalledWith('2026-11-15')
    expect(texts('Delivery')).toEqual(['15', '11', '2026'])
    expect(screen.queryByRole('grid')).not.toBeInTheDocument()
    expect(document.activeElement).toHaveAccessibleName(/Choose date, Sunday,? 15 November 2026/)
  })

  it('shows a field format on the segments while the calendar keeps the locale names', async () => {
    render(<DatePicker label="Delivery" locale="en-GB" fieldFormat={{ order: 'dmy', separator: '.' }} value="2026-12-06" />)
    expect(texts('Delivery')).toEqual(['06', '12', '2026'])
    expect(screen.getByRole('group', { name: 'Delivery' })).toHaveTextContent('06.12.2026')
    await userEvent.click(screen.getByRole('button', { name: /Choose date/ }))
    expect(screen.getAllByText('December 2026').some(el => el.getAttribute('aria-live') === 'polite')).toBe(true)
    expect(screen.getByRole('grid', { name: 'December 2026' })).toBeInTheDocument()
  })

  it('takes its name and description from a FormField', () => {
    render(
      <FormField label="Trip date" help="Any day this year.">
        <DatePicker label="ignored" />
      </FormField>
    )
    const group = screen.getByRole('group', { name: 'Trip date' })
    expect(group).toHaveAccessibleDescription('Any day this year.')
  })

  it('needs no label of its own inside a FormField', () => {
    render(
      <FormField label="Due date">
        <DatePicker />
      </FormField>
    )
    expect(screen.getByRole('group', { name: 'Due date' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Choose date' })).toBeInTheDocument()
  })

  it('forwards ref to the field', () => {
    const ref = createRef<HTMLDivElement>()
    render(<DatePicker label="Date" ref={ref} />)
    expect(ref.current).toBe(screen.getByRole('group', { name: 'Date' }))
  })

  it('is axe clean, closed and open', async () => {
    render(<DatePicker label="Date" defaultValue="2026-11-14" />)
    expect(await axeClean(document.body)).toHaveNoViolations()
    await userEvent.click(screen.getByRole('button', { name: /Choose date/ }))
    expect(await axeClean(document.body)).toHaveNoViolations()
  })
})
