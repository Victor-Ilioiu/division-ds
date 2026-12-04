import { createRef, type ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Briefcase, Inbox, MessageSquare, Settings } from 'lucide-react'
import { axeClean } from '../../../test/axe'
import { TooltipProvider } from '../../atoms/tooltip/Tooltip'
import { NavRail, type NavRailItem, type NavRailProps } from './NavRail'

const ITEMS: NavRailItem[] = [
  { id: 'inbox', label: 'Inbox', icon: <Inbox />, href: '#inbox', dot: true },
  { id: 'work', label: 'Work', icon: <Briefcase />, href: '#work', current: true, count: 3 },
  { id: 'chat', label: 'Chat', icon: <MessageSquare />, onSelect: () => {} },
]

const FOOTER: NavRailItem[] = [{ id: 'settings', label: 'Settings', icon: <Settings />, href: '#settings' }]

function Rail(props: Partial<NavRailProps>) {
  return (
    <TooltipProvider>
      <NavRail label="Sections" items={ITEMS} footerItems={FOOTER} {...props} />
    </TooltipProvider>
  )
}

describe('NavRail', () => {
  it('is a named nav that renders href items as links and onSelect items as buttons', async () => {
    const onSelect = vi.fn()
    render(<Rail items={[...ITEMS.slice(0, 2), { id: 'chat', label: 'Chat', icon: <MessageSquare />, onSelect }]} />)
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    expect(within(nav).getByRole('link', { name: 'Inbox, new' })).toHaveAttribute('href', '#inbox')
    const chat = within(nav).getByRole('button', { name: 'Chat' })
    expect(chat).toHaveAttribute('type', 'button')
    await userEvent.click(chat)
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it('marks only the current item with aria-current="page", link or button', () => {
    const { rerender } = render(<Rail />)
    expect(screen.getByRole('link', { name: 'Work, 3' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Inbox, new' })).not.toHaveAttribute('aria-current')
    expect(screen.getByRole('button', { name: 'Chat' })).not.toHaveAttribute('aria-current')

    rerender(<Rail items={[{ id: 'chat', label: 'Chat', icon: <MessageSquare />, onSelect: () => {}, current: true }]} />)
    expect(screen.getByRole('button', { name: 'Chat' })).toHaveAttribute('aria-current', 'page')
  })

  it('marks the current item with the neutral selected surface and a 2px indicator, never an orange fill', () => {
    render(<Rail />)
    const current = screen.getByRole('link', { name: 'Work, 3' })
    expect(current).toHaveClass('bg-[var(--color-surface-selected)]', 'text-[var(--color-text-primary)]', 'font-semibold')
    const classes = current.className.split(/\s+/)
    expect(classes.filter(c => /(^|:)bg-.*accent-signal-(fill|indicator)/.test(c))).toEqual([])
    const bar = current.querySelector('[data-selected-indicator]')
    expect(bar).not.toBeNull()
    expect(bar).toHaveAttribute('aria-hidden', 'true')
    expect(bar).toHaveClass('w-0.5', 'bg-[var(--color-accent-signal-indicator)]', 'start-0')
    // Only the current item carries the bar.
    expect(screen.getByRole('link', { name: 'Settings' }).querySelector('[data-selected-indicator]')).toBeNull()
  })

  it('keeps hover as the signal wash and makes the selected surface a different token', () => {
    render(<Rail />)
    const rest = screen.getByRole('link', { name: 'Settings' })
    expect(rest).toHaveClass('hover:bg-[var(--color-accent-signal-wash)]')
    expect(screen.getByRole('link', { name: 'Work, 3' })).not.toHaveClass('hover:bg-[var(--color-accent-signal-wash)]')
  })

  it('draws every label in sentence case, in the body font, at one size', () => {
    render(<Rail footerItems={[...FOOTER, { id: 'windows', label: 'Windows', icon: <Settings />, href: '#windows', count: 2 }]} />)
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    // The visible label is the one aria-hidden span that truncates.
    const labels = Array.from(nav.querySelectorAll('li span[aria-hidden="true"][class*="truncate"]'))
    expect(labels.length).toBe(5)
    for (const label of labels) {
      expect(label.className).not.toMatch(/uppercase|font-mono/)
    }
    expect(new Set(labels.map(label => label.className)).size).toBe(1)
    expect(labels[0].className).toMatch(/text-\[(1[1-3])px\]|text-xs/)
  })

  it('rings the count badge in the surface behind it: the selected surface on the current item, the page elsewhere', () => {
    render(
      <Rail
        items={[
          { id: 'work', label: 'Work', icon: <Briefcase />, href: '#work', current: true, count: 3 },
          { id: 'inbox', label: 'Inbox', icon: <Inbox />, href: '#inbox', count: 7 },
        ]}
        footerItems={undefined}
      />
    )
    const current = within(screen.getByRole('link', { name: 'Work, 3' })).getByText('3')
    expect(current.className).toContain('shadow-[0_0_0_2px_var(--color-surface-selected)]')
    expect(current.className).not.toContain('--color-surface-base')
    const rest = within(screen.getByRole('link', { name: 'Inbox, 7' })).getByText('7')
    expect(rest.className).toContain('shadow-[0_0_0_2px_var(--color-surface-base)]')
  })

  it('reads a count as "<label>, <count>", caps the badge at 99+, and hides a count of zero', () => {
    render(
      <Rail
        items={[
          { id: 'work', label: 'Work', icon: <Briefcase />, href: '#work', count: 3 },
          { id: 'inbox', label: 'Inbox', icon: <Inbox />, href: '#inbox', count: 250 },
          { id: 'chat', label: 'Chat', icon: <MessageSquare />, href: '#chat', count: 0 },
        ]}
        footerItems={undefined}
      />
    )
    expect(screen.getByRole('link', { name: 'Work, 3' })).toBeInTheDocument()
    const inbox = screen.getByRole('link', { name: 'Inbox, 250' })
    expect(within(inbox).getByText('99+')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByRole('link', { name: 'Chat' })).toBeInTheDocument()
  })

  it('draws a dot only when there is no number to show', () => {
    render(<Rail items={[{ id: 'work', label: 'Work', icon: <Briefcase />, href: '#work', count: 3, dot: true }]} footerItems={undefined} />)
    expect(screen.getByRole('link', { name: 'Work, 3' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /new/ })).toBeNull()
  })

  it('puts the footer items after the main ones, in a list of their own', () => {
    render(<Rail />)
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    const names = within(nav)
      .getAllByRole('listitem')
      .map(item => item.textContent)
    expect(names.at(-1)).toContain('Settings')
    const lists = within(nav).getAllByRole('list')
    expect(lists).toHaveLength(2)
    expect(within(lists[1]).getByRole('link', { name: 'Settings' })).toBeInTheDocument()
    expect(lists[1]).toHaveClass('mt-auto')
  })

  it('renders the header above the items', () => {
    render(<Rail header={<span data-testid="mark">DS</span>} />)
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    expect(nav.firstElementChild).toBe(screen.getByTestId('mark'))
  })

  it('passes each link through renderLink', () => {
    const renderLink = vi.fn(({ href, ...rest }: { href: string; className: string; children: ReactNode }) => (
      <a data-router="yes" href={href} {...rest} />
    ))
    render(<Rail renderLink={renderLink} />)
    expect(renderLink).toHaveBeenCalledTimes(3)
    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('data-router', 'yes')
  })

  it('is 64px wide, so an eight-letter label (Settings) fits, and merges a caller className', () => {
    render(<Rail className="h-full" />)
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    expect(nav).toHaveClass('w-16', 'h-full')
  })

  it('forwards a ref to the nav element', () => {
    const ref = createRef<HTMLElement>()
    render(<Rail ref={ref} />)
    expect(ref.current?.tagName).toBe('NAV')
  })

  it('gives every item the focus ring', () => {
    render(<Rail />)
    for (const el of [...screen.getAllByRole('link'), screen.getByRole('button', { name: 'Chat' })]) {
      expect(el).toHaveClass('focus-visible:outline-2', 'focus-visible:outline-offset-2', 'focus-visible:outline-[var(--color-focus-ring)]')
    }
  })

  it('shows the label in a tooltip on keyboard focus, for links and buttons', async () => {
    render(<Rail />)
    await userEvent.tab()
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Inbox')
    await userEvent.tab()
    await userEvent.tab()
    expect(screen.getByRole('button', { name: 'Chat' })).toHaveFocus()
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Chat')
  })

  it('keeps a plain tab order: every item is a tab stop, main items before footer items', async () => {
    render(<Rail />)
    const expected = [
      screen.getByRole('link', { name: 'Inbox, new' }),
      screen.getByRole('link', { name: 'Work, 3' }),
      screen.getByRole('button', { name: 'Chat' }),
      screen.getByRole('link', { name: 'Settings' }),
    ]
    for (const el of expected) {
      await userEvent.tab()
      expect(el).toHaveFocus()
      expect(el).not.toHaveAttribute('tabindex')
    }
  })

  it('is axe clean, and with a tooltip open', async () => {
    const { container } = render(<Rail />)
    expect(await axeClean(container)).toHaveNoViolations()
    screen.getByRole('link', { name: 'Work, 3' }).focus()
    await screen.findByRole('tooltip')
    expect(await axeClean(document.body)).toHaveNoViolations()
  })
})
