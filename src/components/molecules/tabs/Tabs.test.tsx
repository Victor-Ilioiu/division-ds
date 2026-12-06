import { createRef } from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axeClean } from '../../../test/axe'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './Tabs'

function Kit() {
  return (
    <Tabs defaultValue="replica">
      <TabsList aria-label="Kit sections">
        <TabsTrigger value="replica">Replica</TabsTrigger>
        <TabsTrigger value="optics">Optics</TabsTrigger>
        <TabsTrigger value="parts" disabled>
          Parts
        </TabsTrigger>
      </TabsList>
      <TabsContent value="replica">Electric carbine replica.</TabsContent>
      <TabsContent value="optics">Tube sight and holo sight.</TabsContent>
      <TabsContent value="parts">Magazines and a battery.</TabsContent>
    </Tabs>
  )
}

describe('Tabs', () => {
  it('renders a named tablist with the default tab selected', () => {
    render(<Kit />)
    expect(screen.getByRole('tablist', { name: 'Kit sections' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Replica' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Electric carbine replica.')
  })

  it('switches panel on click', async () => {
    render(<Kit />)
    await userEvent.click(screen.getByRole('tab', { name: 'Optics' }))
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Tube sight and holo sight.')
  })

  it('moves and activates with the arrow keys, skipping a disabled tab', async () => {
    render(<Kit />)
    await userEvent.tab()
    expect(screen.getByRole('tab', { name: 'Replica' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Optics' })).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Tube sight and holo sight.')
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Replica' })).toHaveFocus()
  })

  it('labels each panel by its tab', () => {
    render(<Kit />)
    expect(screen.getByRole('tabpanel', { name: 'Replica' })).toBeInTheDocument()
  })

  it('forwards a ref to the root element', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Tabs ref={ref} defaultValue="replica">
        <TabsList aria-label="Kit sections">
          <TabsTrigger value="replica">Replica</TabsTrigger>
        </TabsList>
        <TabsContent value="replica">Electric carbine replica.</TabsContent>
      </Tabs>
    )
    expect(ref.current).not.toBeNull()
    expect(ref.current?.tagName).toBe('DIV')
    expect(ref.current).toContainElement(screen.getByRole('tablist'))
  })

  it('is axe clean', async () => {
    const { container } = render(<Kit />)
    expect(await axeClean(container)).toHaveNoViolations()
  })

  it('keeps the fill variant as the default', () => {
    render(<Kit />)
    const active = screen.getByRole('tab', { name: 'Replica' })
    expect(active).not.toHaveAttribute('data-variant')
    expect(screen.getByRole('tablist').querySelector('[data-tabs-indicator="fill"]')).not.toBeNull()
  })

  it('shows the active fill tab with the neutral selected surface and a 2px signal underline, never an orange fill', () => {
    render(<Kit />)
    const active = screen.getByRole('tab', { name: 'Replica' })
    // The trigger paints no background of its own when active: the list's sliding indicator does.
    const classes = active.className.split(/\s+/)
    expect(classes.filter(c => /bg-.*accent-signal-(fill|indicator)/.test(c))).toEqual([])
    expect(active.className).toContain('data-[state=active]:text-[var(--color-text-primary)]')
    expect(active.className).toContain('data-[state=active]:font-semibold')
    expect(active.className).not.toContain('indicator-ink')
    const fill = screen.getByRole('tablist').querySelector('[data-tabs-indicator="fill"]')!
    expect(fill).toHaveClass('bg-[var(--color-surface-selected)]')
    expect(fill.className).not.toMatch(/bg-.*accent-signal/)
    const underline = fill.querySelector('[data-tabs-underline]')
    expect(underline).not.toBeNull()
    expect(underline).toHaveClass('absolute', 'inset-x-0', 'bottom-0', 'h-0.5', 'bg-[var(--color-accent-signal-indicator)]')
  })

  it('keeps the hover wash on inactive fill tabs and the default focus ring on the active one', () => {
    render(<Kit />)
    const active = screen.getByRole('tab', { name: 'Replica' })
    expect(active.className).toContain('hover:bg-[var(--color-accent-signal-wash)]')
    expect(active.className).toContain('data-[state=active]:hover:bg-transparent')
    expect(active.className).toContain('focus-visible:outline-[var(--color-focus-ring)]')
  })

  it('moves the fill underline to the inline-end edge when the tabs are vertical', () => {
    render(
      <Tabs defaultValue="open" orientation="vertical">
        <TabsList aria-label="Manifests">
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>
      </Tabs>
    )
    const underline = screen.getByRole('tablist').querySelector('[data-tabs-underline]')
    expect(underline).toHaveClass('inset-y-0', 'end-0', 'w-0.5')
  })

  it('draws no underline inside the line variant, whose indicator is the line itself', () => {
    render(
      <Tabs defaultValue="open" variant="line">
        <TabsList aria-label="Manifests">
          <TabsTrigger value="open">Open</TabsTrigger>
        </TabsList>
      </Tabs>
    )
    expect(screen.getByRole('tablist').querySelector('[data-tabs-underline]')).toBeNull()
  })

  it('draws the line variant as an underline, never a fill', () => {
    render(
      <Tabs defaultValue="open" variant="line">
        <TabsList aria-label="Manifests">
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>
      </Tabs>
    )
    const active = screen.getByRole('tab', { name: 'Open' })
    expect(active).toHaveAttribute('data-variant', 'line')
    expect(active.className).not.toContain('bg-[var(--color-accent-signal-indicator)]')
    expect(active.className).not.toContain('shadow-[inset')
    expect(screen.getByRole('tablist').querySelector('[data-tabs-indicator="line"]')).not.toBeNull()
  })

  it('renders one hidden, non-interactive sliding indicator that respects reduced motion', () => {
    render(<Kit />)
    const list = screen.getByRole('tablist')
    const indicators = list.querySelectorAll('[data-tabs-indicator]')
    expect(indicators).toHaveLength(1)
    const el = indicators[0]
    expect(el).toHaveAttribute('aria-hidden', 'true')
    expect(el.className).toContain('motion-reduce:transition-none')
    expect(el.className).toContain('pointer-events-none')
    // No transition on first paint: data-ready is only set after two frames and a real measure.
    expect(el).not.toHaveAttribute('data-ready')
  })

  it('keeps the indicator out of the tab list names and roving focus', async () => {
    render(<Kit />)
    expect(screen.getAllByRole('tab')).toHaveLength(3)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Optics' })).toHaveFocus()
  })

  it('folds a count into the tab name and hides the icon', () => {
    render(
      <Tabs defaultValue="open" variant="line">
        <TabsList aria-label="Manifests">
          <TabsTrigger value="open" icon={<svg data-testid="glyph" />} count={12}>
            Open
          </TabsTrigger>
          <TabsTrigger value="archived" count={0}>
            Archived
          </TabsTrigger>
        </TabsList>
      </Tabs>
    )
    expect(screen.getByRole('tab', { name: 'Open (12)' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Archived (0)' })).toBeInTheDocument()
    // A count is metadata: the micro role, like the sidebar's.
    expect(screen.getByText('12', { selector: '[aria-hidden="true"]' })).toHaveClass('text-micro')
    expect(screen.getByTestId('glyph').parentElement).toHaveAttribute('aria-hidden', 'true')
  })

  it('moves with Up and Down when vertical', async () => {
    render(
      <Tabs defaultValue="profile" orientation="vertical" variant="line">
        <TabsList aria-label="Settings">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">Callsign and squad.</TabsContent>
        <TabsContent value="security">Sessions.</TabsContent>
      </Tabs>
    )
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    expect(screen.getByRole('tab', { name: 'Security' })).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Sessions.')
    await userEvent.keyboard('{ArrowUp}')
    expect(screen.getByRole('tab', { name: 'Profile' })).toHaveFocus()
  })

  it('is axe clean with the line variant, icons and counts, vertical', async () => {
    const { container } = render(
      <Tabs defaultValue="profile" orientation="vertical" variant="line">
        <TabsList aria-label="Settings">
          <TabsTrigger value="profile" icon={<svg />}>
            Profile
          </TabsTrigger>
          <TabsTrigger value="sessions" count={3}>
            Sessions
          </TabsTrigger>
        </TabsList>
        <TabsContent value="profile">Callsign and squad.</TabsContent>
        <TabsContent value="sessions">Three devices.</TabsContent>
      </Tabs>
    )
    expect(await axeClean(container)).toHaveNoViolations()
  })

  it('wraps a horizontal list in a scroller with two scroll buttons kept out of focus and the accessibility tree', () => {
    render(<Kit />)
    const list = screen.getByRole('tablist')
    expect(list.className).toContain('tabs-scroll')
    const scroller = list.parentElement!
    expect(scroller).toHaveAttribute('data-tabs-scroller')
    const buttons = scroller.querySelectorAll('[data-tabs-scroll]')
    expect(buttons).toHaveLength(2)
    buttons.forEach((b) => {
      expect(b).toHaveAttribute('tabindex', '-1')
      expect(b).toHaveAttribute('aria-hidden', 'true')
      // jsdom has no layout, so nothing overflows and both start hidden.
      expect(b).toHaveAttribute('data-state', 'off')
    })
    expect(screen.queryAllByRole('button')).toHaveLength(0)
  })

  it('keeps a spent scroll button in place while the pointer is on it, then lets it go', async () => {
    render(<Kit />)
    const next = screen.getByRole('tablist').parentElement!.querySelector('[data-tabs-scroll="next"]')!
    await userEvent.hover(next)
    expect(next).toHaveAttribute('data-state', 'spent')
    expect(next).toHaveAttribute('aria-disabled', 'true')
    await userEvent.unhover(next)
    expect(next).toHaveAttribute('data-state', 'off')
  })

  it('gives a vertical list no scroller or scroll buttons', () => {
    render(
      <Tabs defaultValue="a" orientation="vertical">
        <TabsList aria-label="Settings">
          <TabsTrigger value="a">A</TabsTrigger>
        </TabsList>
      </Tabs>
    )
    expect(document.querySelector('[data-tabs-scroller]')).toBeNull()
    expect(document.querySelector('[data-tabs-scroll]')).toBeNull()
  })

  it('drops the hover wash from an inactive tab while it holds keyboard focus', () => {
    render(
      <Tabs defaultValue="open" activationMode="manual">
        <TabsList aria-label="Manifests">
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>
      </Tabs>
    )
    const inactive = screen.getByRole('tab', { name: 'Archived' })
    // A prohibition carried as a class, which is the one thing a class string can prove.
    expect(inactive.classList.contains('data-[state=inactive]:focus-visible:bg-transparent')).toBe(true)
  })
})
