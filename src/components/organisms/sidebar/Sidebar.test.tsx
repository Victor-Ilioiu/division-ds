import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axeClean } from '../../../test/axe'
import { SIDEBAR_WIDTH, Sidebar, type SidebarGroup, type SidebarItem, type SidebarProps } from './Sidebar'

const GROUPS: SidebarGroup[] = [
  {
    title: 'Operations',
    items: [
      { label: 'Overview', href: '#overview' },
      { label: 'Orders', href: '#orders', current: true, count: 12 },
      { label: 'Shipments', href: '#shipments' },
    ],
  },
  {
    title: 'Catalogue',
    defaultOpen: false,
    items: [
      { label: 'Products', href: '#products' },
      { label: 'Inventory', href: '#inventory' },
    ],
  },
  {
    title: 'Account',
    collapsible: false,
    items: [{ label: 'Settings', href: '#settings' }],
  },
]

describe('Sidebar', () => {
  it('is a named nav with one list per group, each named by its title', () => {
    render(<Sidebar label="Dashboard" groups={GROUPS} />)
    const nav = screen.getByRole('navigation', { name: 'Dashboard' })
    expect(within(nav).getByRole('list', { name: 'Operations' })).toBeInTheDocument()
    expect(within(nav).getByRole('list', { name: 'Account' })).toBeInTheDocument()
  })

  it('sets an item count and a group count in the micro type role', () => {
    render(<Sidebar label="Work" groups={[{ title: 'Flat', count: '3', items: [{ label: 'Orders', href: '#orders', count: 12 }] }]} />)
    expect(screen.getByText('12')).toHaveClass('text-micro')
    expect(screen.getByText('3')).toHaveClass('text-micro')
  })

  it('marks the current item, and reads a count as part of the link name', () => {
    render(<Sidebar label="Dashboard" groups={GROUPS} />)
    expect(screen.getByRole('link', { name: 'Orders 12' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Overview' })).not.toHaveAttribute('aria-current')
  })

  it('keeps an item at rest in text.secondary and the current item in text.primary', () => {
    render(<Sidebar label="Dashboard" groups={GROUPS} />)
    const rest = screen.getByRole('link', { name: 'Overview' })
    expect(rest).toHaveClass('text-[var(--color-text-secondary)]')
    expect(rest).not.toHaveClass('text-[var(--color-text-body)]')
    expect(rest).not.toHaveClass('text-[var(--color-text-primary)]')
    expect(rest).toHaveClass('hover:text-[var(--color-text-primary)]')
    const current = screen.getByRole('link', { name: 'Orders 12' })
    expect(current).toHaveClass('text-[var(--color-text-primary)]')
    expect(current).not.toHaveClass('text-[var(--color-text-body)]')
  })

  describe('selected look', () => {
    it('marks the current item with the neutral selected surface and a 2px start bar, never an orange fill', () => {
      render(<Sidebar label="Dashboard" groups={GROUPS} />)
      const current = screen.getByRole('link', { name: 'Orders 12' })
      expect(current).toHaveClass('bg-[var(--color-surface-selected)]', 'text-[var(--color-text-primary)]', 'font-semibold', 'relative')
      const classes = current.className.split(/\s+/)
      expect(classes.filter(c => /(^|:)bg-.*accent-signal-(fill|indicator)/.test(c))).toEqual([])
      expect(current.className).not.toContain('indicator-ink')
      const bar = current.querySelector('[data-selected-indicator]')
      expect(bar).not.toBeNull()
      expect(bar).toHaveAttribute('aria-hidden', 'true')
      expect(bar).toHaveClass('absolute', 'inset-y-0', 'start-0', 'w-0.5', 'bg-[var(--color-accent-signal-indicator)]')
      // Only the current item carries the bar.
      expect(screen.getByRole('link', { name: 'Overview' }).querySelector('[data-selected-indicator]')).toBeNull()
    })

    it('keeps hover as the signal wash on resting items, and drops it on the current one', () => {
      render(<Sidebar label="Dashboard" groups={GROUPS} />)
      expect(screen.getByRole('link', { name: 'Overview' })).toHaveClass('hover:bg-[var(--color-accent-signal-wash)]')
      expect(screen.getByRole('link', { name: 'Orders 12' })).not.toHaveClass('hover:bg-[var(--color-accent-signal-wash)]')
    })

    it('gives a current child the same look', () => {
      const groups: SidebarGroup[] = [
        { title: 'Projects', items: [{ label: 'Spring restock', href: '#p', children: [{ label: 'Count bay 4', href: '#c', current: true }] }] },
      ]
      render(<Sidebar label="Work" groups={groups} />)
      const child = screen.getByRole('link', { name: 'Count bay 4' })
      expect(child).toHaveClass('bg-[var(--color-surface-selected)]')
      expect(child.querySelector('[data-selected-indicator]')).not.toBeNull()
    })
  })

  it('draws a visible hairline border on its inline-end edge, against the main content', () => {
    render(<Sidebar label="Dashboard" groups={GROUPS} />)
    expect(screen.getByRole('navigation', { name: 'Dashboard' })).toHaveClass('border-e', 'border-[var(--color-border-hairline-strong)]')
  })

  describe('description', () => {
    const withDescription = (item: Partial<SidebarItem>): SidebarGroup[] => [
      {
        title: 'Pinned',
        items: [{ label: 'Count bay 4', href: '#count-bay-4', description: 'Command Center', ...item }, { label: 'Order labels', href: '#order-labels' }],
      },
    ]

    it('sets the description in the micro role and text.secondary', () => {
      render(<Sidebar label="Work" groups={withDescription({})} />)
      const description = screen.getByText('Command Center')
      expect(description).toHaveClass('text-micro', 'text-[var(--color-text-secondary)]')
    })

    it('sets the description in regular weight on a current item, not its semibold', () => {
      render(<Sidebar label="Work" groups={withDescription({ current: true })} />)
      expect(screen.getByRole('link', { name: 'Count bay 4' })).toHaveClass('font-semibold')
      expect(screen.getByText('Command Center')).toHaveClass('font-normal')
    })

    it('truncates on its own, so a long description never widens the row', () => {
      render(<Sidebar label="Work" groups={withDescription({ description: 'A project with a very long name that cannot fit on the row' })} />)
      expect(screen.getByText(/A project with a very long name/)).toHaveClass('truncate', 'min-w-0')
    })

    it("is referenced by the link's aria-describedby and leaves the name as the label", () => {
      render(<Sidebar label="Work" groups={withDescription({})} />)
      const link = screen.getByRole('link', { name: 'Count bay 4' })
      const description = screen.getByText('Command Center')
      expect(description.id).not.toBe('')
      expect(link).toHaveAttribute('aria-describedby', description.id)
      expect(link).toHaveAccessibleDescription('Command Center')
      // Drawn aria-hidden so it is not read a second time as part of the name.
      expect(description).toHaveAttribute('aria-hidden', 'true')
    })

    it('puts the description after the label in a wrapping row, so it drops under the label when there is no room', () => {
      render(<Sidebar label="Work" groups={withDescription({})} />)
      const label = screen.getByText('Count bay 4')
      const description = screen.getByText('Command Center')
      expect(label.compareDocumentPosition(description) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
      expect(label.parentElement).toBe(description.parentElement)
      expect(label.parentElement).toHaveClass('flex', 'flex-wrap')
      // The label fits the line it is on or truncates; the description wraps whole, then truncates.
      expect(label).toHaveClass('max-w-full', 'truncate')
    })

    it('gives each description its own id', () => {
      render(
        <Sidebar
          label="Work"
          groups={[{ title: 'Pinned', items: [{ label: 'A', href: '#a', description: 'One' }, { label: 'B', href: '#b', description: 'Two' }] }]}
        />
      )
      expect(screen.getByText('One').id).not.toBe(screen.getByText('Two').id)
    })

    it('leaves an item without one with no aria-describedby and no wrapper', () => {
      render(<Sidebar label="Work" groups={withDescription({})} />)
      const plain = screen.getByRole('link', { name: 'Order labels' })
      expect(plain).not.toHaveAttribute('aria-describedby')
      expect(within(plain).getByText('Order labels').parentElement).toBe(plain)
    })

    it('keeps the badge and the count at the row end, and the badge name', () => {
      render(
        <Sidebar
          label="Work"
          groups={withDescription({ count: 14, badge: { text: '2', tone: 'warning', label: '2 in review' } })}
        />
      )
      const link = screen.getByRole('link', { name: 'Count bay 4, 2 in review 14' })
      const badge = link.querySelector('[data-sidebar-badge]')!
      expect(badge).toHaveClass('ml-auto', 'shrink-0')
      expect(link).toHaveAccessibleDescription('Command Center')
      expect(within(link).getByText('14')).not.toHaveClass('ml-auto')
    })

    it('keeps the count at the row end without a badge', () => {
      render(<Sidebar label="Work" groups={withDescription({ count: 14 })} />)
      const link = screen.getByRole('link', { name: 'Count bay 4 14' })
      expect(within(link).getByText('14')).toHaveClass('ml-auto', 'shrink-0')
    })

    it('describes a nested child too', () => {
      render(
        <Sidebar
          label="Work"
          groups={[
            {
              title: 'Projects',
              items: [{ label: 'Spring restock', href: '#spring', defaultOpen: true, children: [{ label: 'Count bay 4', href: '#bay', description: 'Command Center' }] }],
            },
          ]}
        />
      )
      expect(screen.getByRole('link', { name: 'Count bay 4' })).toHaveAccessibleDescription('Command Center')
    })

    it('is axe clean on a current item and a resting one', async () => {
      const { container } = render(
        <Sidebar
          label="Work"
          groups={[
            {
              title: 'Pinned',
              items: [
                { label: 'Count bay 4', href: '#bay', current: true, description: 'Command Center', count: 2 },
                { label: 'Order labels', href: '#labels', description: 'Spring restock', badge: { text: '1', tone: 'warning', label: '1 in review' } },
              ],
            },
          ]}
        />
      )
      expect(await axeClean(container)).toHaveNoViolations()
    })
  })

  describe('badge', () => {
    const withBadge = (item: Partial<SidebarItem>): SidebarGroup[] => [
      { title: 'Projects', items: [{ label: 'Spring restock', href: '#spring', ...item }, { label: 'Returns audit', href: '#returns' }] },
    ]

    it('draws a solid Badge in the given tone with the given text', () => {
      render(<Sidebar label="Work" groups={withBadge({ badge: { text: '2', tone: 'warning' } })} />)
      const link = screen.getByRole('link', { name: 'Spring restock, 2' })
      const badge = link.querySelector('[data-sidebar-badge]')
      expect(badge).not.toBeNull()
      expect(badge).toHaveTextContent('2')
      expect(badge).toHaveClass('bg-[var(--color-accent-warning-fill)]', 'text-[var(--color-accent-warning-ink)]')
    })

    it("reads the badge's spoken form as part of the link's name when one is given", () => {
      render(<Sidebar label="Work" groups={withBadge({ badge: { text: '2', tone: 'warning', label: '2 in review' } })} />)
      expect(screen.getByRole('link', { name: 'Spring restock, 2 in review' })).toBeInTheDocument()
      // The visible text is not read a second time.
      expect(screen.getByRole('link', { name: 'Spring restock, 2 in review' }).querySelector('[data-sidebar-badge]')).toHaveAttribute('aria-hidden', 'true')
    })

    it('keeps the badge whole and truncates the label instead', () => {
      const long = 'North depot, loading bay and the cold store behind it'
      render(<Sidebar label="Work" groups={withBadge({ label: long, badge: { text: '12', tone: 'warning' } })} />)
      const link = screen.getByRole('link', { name: `${long}, 12` })
      const label = within(link).getByText(long)
      expect(label).toHaveClass('truncate', 'min-w-0')
      expect(link.querySelector('[data-sidebar-badge]')).toHaveClass('shrink-0')
    })

    it('sits after the label and before the count', () => {
      render(<Sidebar label="Work" groups={withBadge({ count: 14, badge: { text: '2', tone: 'warning', label: '2 in review' } })} />)
      const link = screen.getByRole('link', { name: 'Spring restock, 2 in review 14' })
      const badge = link.querySelector('[data-sidebar-badge]')!
      const count = within(link).getByText('14')
      expect(badge.compareDocumentPosition(count) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
      // The badge takes the free space before it, so the count sits right after it.
      expect(badge).toHaveClass('ml-auto')
      expect(count).not.toHaveClass('ml-auto')
    })

    it('switches a changed badge and count in with the stepped value-switch class, never on the first render or the same value', () => {
      const groups = (count: number, text: string) => withBadge({ count, badge: { text, tone: 'warning' } })
      const { rerender } = render(<Sidebar label="Work" groups={groups(14, '2')} />)
      const badgeOf = () => screen.getByRole('link', { name: /^Spring restock/ }).querySelector('[data-sidebar-badge]')!
      const countOf = () => within(screen.getByRole('link', { name: /^Spring restock/ })).getByText(/^\d+$/, { selector: 'span:not([data-sidebar-badge])' })
      expect(badgeOf()).not.toHaveClass('anim-value-switch')
      expect(countOf()).not.toHaveClass('anim-value-switch')
      rerender(<Sidebar label="Work" groups={groups(14, '2')} />)
      expect(badgeOf()).not.toHaveClass('anim-value-switch')
      expect(countOf()).not.toHaveClass('anim-value-switch')
      // Only the count changes: only the count switches.
      rerender(<Sidebar label="Work" groups={groups(15, '2')} />)
      expect(countOf()).toHaveClass('anim-value-switch')
      expect(countOf()).toHaveTextContent('15')
      expect(badgeOf()).not.toHaveClass('anim-value-switch')
      const count = countOf()
      rerender(<Sidebar label="Work" groups={groups(16, '3')} />)
      expect(badgeOf()).toHaveClass('anim-value-switch')
      expect(badgeOf()).toHaveTextContent('3')
      // Keyed by the change, so it plays again.
      expect(countOf()).not.toBe(count)
      expect(countOf()).toHaveClass('anim-value-switch')
    })

    it('leaves an item without a badge named as before', () => {
      render(<Sidebar label="Work" groups={withBadge({ badge: { text: '2', tone: 'warning' } })} />)
      expect(screen.getByRole('link', { name: 'Returns audit' }).querySelector('[data-sidebar-badge]')).toBeNull()
    })

    it('is axe clean with a badge on a current item and on a resting one', async () => {
      const groups: SidebarGroup[] = [
        {
          title: 'Projects',
          items: [
            { label: 'Spring restock', href: '#spring', current: true, badge: { text: '2', tone: 'warning', label: '2 in review' } },
            { label: 'Returns audit', href: '#returns', badge: { text: '1', tone: 'warning', label: '1 in review' } },
          ],
        },
      ]
      const { container } = render(<Sidebar label="Work" groups={groups} />)
      expect(await axeClean(container)).toHaveNoViolations()
    })
  })

  describe('resize handle', () => {
    function Resizable(props: Partial<SidebarProps> & { onChange?: (width: number) => void }) {
      const { onChange, ...rest } = props
      const [width, setWidth] = useState(256)
      return (
        <Sidebar
          label="Dashboard"
          groups={GROUPS}
          width={width}
          onWidthChange={next => {
            setWidth(next)
            onChange?.(next)
          }}
          {...rest}
        />
      )
    }

    it('is not drawn without onWidthChange, and the Sidebar keeps its own width', () => {
      render(<Sidebar label="Dashboard" groups={GROUPS} />)
      expect(screen.queryByRole('separator')).toBeNull()
      expect(screen.getByRole('navigation', { name: 'Dashboard' }).style.width).toBe('')
    })

    it('is a named vertical separator with the width and its bounds, 200 and 400 by default', () => {
      render(<Resizable />)
      const handle = screen.getByRole('separator', { name: 'Resize sidebar' })
      expect(handle).toHaveAttribute('aria-orientation', 'vertical')
      expect(handle).toHaveAttribute('aria-valuenow', '256')
      expect(handle).toHaveAttribute('aria-valuemin', String(SIDEBAR_WIDTH.min))
      expect(handle).toHaveAttribute('aria-valuemax', String(SIDEBAR_WIDTH.max))
      expect(SIDEBAR_WIDTH).toMatchObject({ min: 200, max: 400 })
      expect(screen.getByRole('navigation', { name: 'Dashboard' }).style.width).toBe('256px')
    })

    it('controls the nav it resizes: a generated id, or the one given', () => {
      const { unmount } = render(<Resizable />)
      const nav = screen.getByRole('navigation', { name: 'Dashboard' })
      expect(nav.id).not.toBe('')
      expect(screen.getByRole('separator')).toHaveAttribute('aria-controls', nav.id)
      unmount()
      render(<Resizable id="app-nav" />)
      expect(screen.getByRole('navigation', { name: 'Dashboard' })).toHaveAttribute('id', 'app-nav')
      expect(screen.getByRole('separator')).toHaveAttribute('aria-controls', 'app-nav')
    })

    it('sits on the inline-end edge, inside the Sidebar, with a visible focus ring', () => {
      render(<Resizable />)
      const handle = screen.getByRole('separator')
      expect(screen.getByRole('navigation', { name: 'Dashboard' })).toContainElement(handle)
      expect(handle).toHaveClass('absolute', 'inset-y-0', 'end-0', 'cursor-col-resize')
      expect(handle).toHaveClass('focus-visible:outline-2', 'focus-visible:outline-[var(--color-focus-ring)]')
      expect(handle).toHaveAttribute('tabindex', '0')
    })

    it('widens on ArrowRight and narrows on ArrowLeft by one step, through onWidthChange', async () => {
      const onChange = vi.fn()
      render(<Resizable onChange={onChange} />)
      screen.getByRole('separator').focus()
      await userEvent.keyboard('{ArrowRight}')
      expect(onChange).toHaveBeenLastCalledWith(256 + SIDEBAR_WIDTH.step)
      await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
      expect(onChange).toHaveBeenLastCalledWith(256 - SIDEBAR_WIDTH.step)
    })

    it('goes to min on Home and max on End, and clamps the arrows to them', async () => {
      const onChange = vi.fn()
      render(<Resizable onChange={onChange} />)
      const handle = screen.getByRole('separator')
      handle.focus()
      await userEvent.keyboard('{End}')
      expect(onChange).toHaveBeenLastCalledWith(400)
      await userEvent.keyboard('{ArrowRight}')
      expect(onChange).toHaveBeenLastCalledWith(400)
      await userEvent.keyboard('{Home}')
      expect(onChange).toHaveBeenLastCalledWith(200)
      await userEvent.keyboard('{ArrowLeft}')
      expect(onChange).toHaveBeenLastCalledWith(200)
      expect(handle).toHaveAttribute('aria-valuenow', '200')
    })

    it('takes its own bounds, and clamps a width passed in from outside', () => {
      render(<Sidebar label="Dashboard" groups={GROUPS} width={900} minWidth={240} maxWidth={320} onWidthChange={() => {}} />)
      const handle = screen.getByRole('separator')
      expect(handle).toHaveAttribute('aria-valuenow', '320')
      expect(handle).toHaveAttribute('aria-valuemin', '240')
      expect(screen.getByRole('navigation', { name: 'Dashboard' }).style.width).toBe('320px')
    })

    it('follows a pointer drag to the right', () => {
      const onChange = vi.fn()
      render(<Resizable onChange={onChange} />)
      const handle = screen.getByRole('separator')
      fireEvent.pointerDown(handle, { button: 0, clientX: 256, pointerId: 1 })
      fireEvent.pointerMove(handle, { clientX: 300, pointerId: 1 })
      fireEvent.pointerUp(handle, { clientX: 300, pointerId: 1 })
      expect(onChange).toHaveBeenLastCalledWith(300)
      expect(screen.getByRole('navigation', { name: 'Dashboard' }).style.width).toBe('300px')
    })

    it('keeps an end-padding lane as wide as the handle, so no row or group action sits under it', () => {
      const groups: SidebarGroup[] = [
        {
          title: 'Projects',
          action: <button type="button">New project</button>,
          items: [
            { label: 'Spring restock', href: '#s', action: <button type="button">New task</button>, children: [{ label: 'Count bay 4', href: '#c' }] },
          ],
        },
      ]
      const { rerender } = render(<Sidebar label="Work" groups={groups} width={256} onWidthChange={() => {}} />)
      const nav = screen.getByRole('navigation', { name: 'Work' })
      const handle = screen.getByRole('separator')
      // The handle is end-0 in the nav's padding box and 8px wide (w-2); the content box ends 8px
      // (pe-2) before that edge, and every action, toggle and row lives in the content box.
      expect(handle).toHaveClass('end-0', 'w-2')
      expect(nav).toHaveClass('pe-2')
      for (const name of ['New project', 'New task', 'Spring restock items']) {
        const button = screen.getByRole('button', { name })
        expect(nav).toContainElement(button)
        expect(handle).not.toContainElement(button)
      }
      // A consumer's wider end padding replaces the lane instead of stacking with it.
      rerender(<Sidebar label="Work" groups={groups} width={256} onWidthChange={() => {}} className="pe-4" />)
      expect(nav).toHaveClass('pe-4')
      expect(nav).not.toHaveClass('pe-2')
      // No handle, no lane.
      rerender(<Sidebar label="Work" groups={groups} />)
      expect(nav).not.toHaveClass('pe-2')
    })

    it('takes a resizeLabel', () => {
      render(<Resizable resizeLabel="Resize navigation" />)
      expect(screen.getByRole('separator', { name: 'Resize navigation' })).toBeInTheDocument()
    })

    it('is axe clean with the handle', async () => {
      const { container } = render(<Resizable />)
      expect(await axeClean(container)).toHaveNoViolations()
    })
  })

  it('collapses and expands a group from its title, toggling inert in step with aria-expanded', async () => {
    const { container } = render(<Sidebar label="Dashboard" groups={GROUPS} />)
    const toggle = screen.getByRole('button', { name: 'Catalogue' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    // Only Catalogue starts collapsed (Operations holds the current item, Account isn't
    // collapsible), so exactly one inert wrapper exists before the click.
    expect(container.querySelectorAll('[inert]')).toHaveLength(1)
    expect(screen.getByRole('list', { name: 'Catalogue' }).closest('[inert]')).not.toBeNull()
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(container.querySelectorAll('[inert]')).toHaveLength(0)
  })

  it('starts a group open when it holds the current page, even if told to start closed', () => {
    const groups: SidebarGroup[] = [
      { title: 'Catalogue', defaultOpen: false, items: [{ label: 'Products', href: '#products', current: true }] },
    ]
    render(<Sidebar label="Dashboard" groups={groups} />)
    expect(screen.getByRole('button', { name: 'Catalogue' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Products' })).toBeVisible()
  })

  it('opens a group when the current page moves into it on a later render', () => {
    const before: SidebarGroup[] = [
      { title: 'Operations', items: [{ label: 'Overview', href: '#overview', current: true }] },
      { title: 'Catalogue', defaultOpen: false, items: [{ label: 'Products', href: '#products' }] },
    ]
    const { rerender } = render(<Sidebar label="Dashboard" groups={before} />)
    const toggle = screen.getByRole('button', { name: 'Catalogue' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    const after: SidebarGroup[] = [
      { title: 'Operations', items: [{ label: 'Overview', href: '#overview' }] },
      { title: 'Catalogue', defaultOpen: false, items: [{ label: 'Products', href: '#products', current: true }] },
    ]
    rerender(<Sidebar label="Dashboard" groups={after} />)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Products' })).toBeVisible()
  })

  it('gives a fixed group a plain title, not a button', () => {
    render(<Sidebar label="Dashboard" groups={GROUPS} />)
    expect(screen.queryByRole('button', { name: 'Account' })).toBeNull()
  })

  it('draws a group icon hidden from assistive tech, so the title alone still names the group', () => {
    const groups: SidebarGroup[] = [
      { ...GROUPS[0], icon: <svg data-testid="ops-icon" /> },
      { ...GROUPS[2], icon: <svg data-testid="account-icon" /> },
    ]
    render(<Sidebar label="Dashboard" groups={groups} />)

    const toggle = screen.getByRole('button', { name: 'Operations' })
    expect(within(toggle).getByTestId('ops-icon').closest('[aria-hidden="true"]')).not.toBeNull()
    // The fixed (non-collapsible) title gets the icon too, not just the disclosure button.
    expect(screen.getByTestId('account-icon').closest('[aria-hidden="true"]')).not.toBeNull()
    expect(screen.getByRole('list', { name: 'Account' })).toBeInTheDocument()
  })

  it('renders its links through renderLink, and its header and footer', () => {
    render(
      <Sidebar
        label="Dashboard"
        groups={GROUPS}
        header={<p>Hexline ops</p>}
        footer={<p>Signed in as Ana</p>}
        renderLink={props => <a {...props} data-router="true" />}
      />
    )
    for (const link of screen.getAllByRole('link')) expect(link).toHaveAttribute('data-router', 'true')
    expect(screen.getByText('Hexline ops')).toBeInTheDocument()
    expect(screen.getByText('Signed in as Ana')).toBeInTheDocument()
  })

  describe('group action and footer', () => {
    const projects = (extra: Partial<SidebarGroup> = {}): SidebarGroup[] => [
      {
        title: 'Projects',
        items: [{ label: 'Spring restock', href: '#spring' }],
        action: <button type="button" aria-label="New project" />,
        footer: <button type="button">Add project</button>,
        ...extra,
      },
    ]

    it('draws the action in the title row, beside the toggle, not inside it', () => {
      render(<Sidebar label="Dashboard" groups={projects()} />)
      const toggle = screen.getByRole('button', { name: 'Projects' })
      const action = screen.getByRole('button', { name: 'New project' })
      expect(toggle.contains(action)).toBe(false)
      expect(action.closest('div')!.parentElement).toBe(toggle.parentElement)
    })

    it('draws the action beside a fixed title too', () => {
      render(<Sidebar label="Dashboard" groups={projects({ collapsible: false })} />)
      const action = screen.getByRole('button', { name: 'New project' })
      expect(action.closest('div')!.parentElement).toBe(screen.getByText('Projects').closest('p')!.parentElement)
    })

    it('does not fold the group when the action is pressed', async () => {
      let pressed = 0
      const groups = projects({
        action: <button type="button" aria-label="New project" onClick={() => pressed++} />,
      })
      render(<Sidebar label="Dashboard" groups={groups} />)
      const toggle = screen.getByRole('button', { name: 'Projects' })
      expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await userEvent.click(screen.getByRole('button', { name: 'New project' }))
      expect(pressed).toBe(1)
      expect(toggle).toHaveAttribute('aria-expanded', 'true')
    })

    it('hides the footer, inert with the items, when the group is folded', async () => {
      render(<Sidebar label="Dashboard" groups={projects()} />)
      const footer = screen.getByRole('button', { name: 'Add project' })
      expect(footer.closest('[inert]')).toBeNull()
      await userEvent.click(screen.getByRole('button', { name: 'Projects' }))
      expect(footer.closest('[inert]')).not.toBeNull()
    })

    it('renders a group without them exactly as before', () => {
      const { container } = render(<Sidebar label="Dashboard" groups={[GROUPS[0]]} />)
      const section = container.querySelector('nav > div')!
      expect(section.children).toHaveLength(2)
      expect(section.firstElementChild!.tagName).toBe('BUTTON')
      expect(screen.getByRole('list', { name: 'Operations' }).nextElementSibling).toBeNull()
    })

    it('is axe clean with an action and a footer', async () => {
      const { container } = render(<Sidebar label="Dashboard" groups={projects()} />)
      expect(await axeClean(container)).toHaveNoViolations()
    })
  })

  describe('nested items and item actions', () => {
    const projects = (spring: Partial<SidebarItem> = {}): SidebarGroup[] => [
      {
        title: 'Projects',
        items: [
          {
            label: 'Spring restock',
            href: '#spring',
            children: [
              { label: 'Count bay 4', href: '#bay-4' },
              { label: 'Order labels', href: '#labels' },
            ],
            ...spring,
          },
          { label: 'Warehouse move', href: '#move' },
        ],
      },
    ]

    it('renders a child link after its parent and before the next item', () => {
      render(<Sidebar label="Work" groups={projects({ defaultOpen: true })} />)
      const names = screen.getAllByRole('link').map(link => link.textContent)
      expect(names).toEqual(['Spring restock', 'Count bay 4', 'Order labels', 'Warehouse move'])
      // The children sit in their own list, inside the parent's list item.
      const parentItem = screen.getByRole('link', { name: 'Spring restock' }).closest('li')!
      expect(within(parentItem).getByRole('link', { name: 'Count bay 4' })).toBeInTheDocument()
    })

    it('starts folded by default, and the toggle shows and hides the children, inert while hidden', async () => {
      render(<Sidebar label="Work" groups={projects()} />)
      const child = screen.getByRole('link', { name: 'Count bay 4' })
      expect(child.closest('[inert]')).not.toBeNull()
      // A fixed name and aria-expanded, like the group toggle: the state is not in the name.
      const toggle = screen.getByRole('button', { name: 'Spring restock items' })
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
      expect(toggle).toHaveAttribute('aria-controls', child.closest('ul')!.id)
      await userEvent.click(toggle)
      expect(toggle).toHaveAccessibleName('Spring restock items')
      expect(toggle).toHaveAttribute('aria-expanded', 'true')
      expect(child.closest('[inert]')).toBeNull()
      await userEvent.click(toggle)
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
      expect(child.closest('[inert]')).not.toBeNull()
    })

    it('starts open when a child is the current page, and opens its group too', () => {
      const groups: SidebarGroup[] = [{ ...projects()[0], defaultOpen: false }]
      groups[0].items[0].children![1].current = true
      render(<Sidebar label="Work" groups={groups} />)
      expect(screen.getByRole('button', { name: 'Projects' })).toHaveAttribute('aria-expanded', 'true')
      expect(screen.getByRole('button', { name: 'Spring restock items' })).toHaveAttribute('aria-expanded', 'true')
      const current = screen.getByRole('link', { name: 'Order labels' })
      expect(current).toHaveAttribute('aria-current', 'page')
      expect(current.closest('[inert]')).toBeNull()
    })

    it('nests one level only: a child of a child is not drawn', () => {
      const groups = projects({
        defaultOpen: true,
        children: [{ label: 'Count bay 4', href: '#bay-4', children: [{ label: 'Too deep', href: '#deep' }] }],
      })
      render(<Sidebar label="Work" groups={groups} />)
      expect(screen.queryByRole('link', { name: 'Too deep' })).toBeNull()
      expect(screen.queryByRole('button', { name: /Count bay 4 items/ })).toBeNull()
    })

    it('puts the item action in the row, after its link and before the toggle, reachable by Tab', async () => {
      const onAction = vi.fn()
      render(
        <Sidebar
          label="Work"
          groups={projects({ action: <button type="button" aria-label="New task in Spring restock" onClick={onAction} /> })}
        />
      )
      const link = screen.getByRole('link', { name: 'Spring restock' })
      const action = screen.getByRole('button', { name: 'New task in Spring restock' })
      expect(link.contains(action)).toBe(false)
      link.focus()
      await userEvent.tab()
      expect(action).toHaveFocus()
      await userEvent.tab()
      expect(screen.getByRole('button', { name: 'Spring restock items' })).toHaveFocus()
      await userEvent.click(action)
      expect(onAction).toHaveBeenCalledTimes(1)
    })

    it('shows the action on hover and on focus, without taking it out of the tab order', () => {
      render(<Sidebar label="Work" groups={projects({ action: <button type="button" aria-label="Rename" /> })} />)
      const holder = screen.getByRole('button', { name: 'Rename' }).parentElement!
      expect(holder.className).toContain('opacity-0')
      expect(holder.className).toContain('group-hover/row:opacity-100')
      expect(holder.className).toContain('group-focus-within/row:opacity-100')
      expect(holder.className).not.toMatch(/\b(hidden|invisible)\b/)
    })

    it('keeps an open item open when the list reorders, because items are keyed by href', async () => {
      const spring = projects()[0].items[0]
      const move: SidebarItem = { label: 'Warehouse move', href: '#move', children: [{ label: 'Book trucks', href: '#trucks' }] }
      const group = (items: SidebarItem[]): SidebarGroup[] => [{ title: 'Projects', items }]
      const { rerender } = render(<Sidebar label="Work" groups={group([spring, move])} />)
      await userEvent.click(screen.getByRole('button', { name: 'Spring restock items' }))
      rerender(<Sidebar label="Work" groups={group([move, spring])} />)
      expect(screen.getByRole('button', { name: 'Spring restock items' })).toHaveAttribute('aria-expanded', 'true')
      expect(screen.getByRole('button', { name: 'Warehouse move items' })).toHaveAttribute('aria-expanded', 'false')
    })

    it("renders items that share an href ('#' placeholders, two entries for one route) without a key warning", () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      try {
        const groups: SidebarGroup[] = [
          {
            title: 'Projects',
            items: [
              {
                label: 'Spring restock',
                href: '#',
                defaultOpen: true,
                children: [
                  { label: 'Count bay 4', href: '#' },
                  { label: 'Order labels', href: '#' },
                ],
              },
              { label: 'Warehouse move', href: '#' },
              { label: 'Orders', href: '/orders' },
              { label: 'Open orders', href: '/orders' },
            ],
          },
        ]
        render(<Sidebar label="Work" groups={groups} />)
        expect(screen.getAllByRole('link').map(link => link.textContent)).toEqual([
          'Spring restock',
          'Count bay 4',
          'Order labels',
          'Warehouse move',
          'Orders',
          'Open orders',
        ])
        expect(error).not.toHaveBeenCalled()
      } finally {
        error.mockRestore()
      }
    })

    describe('slots that keep the counts in one column', () => {
      const action = (name: string) => <button type="button" aria-label={name} />
      /** The spacers in the row that holds this link: the link's own siblings. */
      const spacers = (name: string) => {
        const row = screen.getByRole('link', { name }).parentElement!
        return {
          toggle: row.querySelector(':scope > [data-toggle-spacer]'),
          action: row.querySelector(':scope > [data-action-spacer]'),
        }
      }
      const group = (items: SidebarItem[]): SidebarGroup[] => [{ title: 'Projects', items }]

      it('gives a childless, actionless row both slots when its siblings have children and actions', () => {
        render(
          <Sidebar
            label="Work"
            groups={group([
              {
                label: 'Spring restock',
                href: '#spring',
                count: 2,
                action: action('New task in Spring restock'),
                children: [{ label: 'Count bay 4', href: '#bay-4' }],
              },
              { label: 'Returns audit', href: '#audit', count: 14 },
            ])}
          />
        )
        const audit = spacers('Returns audit 14')
        for (const slot of [audit.toggle, audit.action]) {
          expect(slot).not.toBeNull()
          expect(slot).toHaveAttribute('aria-hidden', 'true')
          expect(slot!.className).toContain('w-[var(--component-control-height-sm)]')
        }
        // The toggle slot comes last, after the action slot, as the toggle follows the action.
        expect(audit.action!.compareDocumentPosition(audit.toggle!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
        // The row that has both carries them, not spacers.
        expect(spacers('Spring restock 2')).toEqual({ toggle: null, action: null })
      })

      it('gives a nested child no toggle slot, and an action slot only beside a sibling child with an action', () => {
        render(
          <Sidebar
            label="Work"
            groups={group([
              {
                label: 'Spring restock',
                href: '#spring',
                defaultOpen: true,
                children: [
                  { label: 'Count bay 4', href: '#bay-4', action: action('Rename Count bay 4') },
                  { label: 'Order labels', href: '#labels' },
                ],
              },
              {
                label: 'Warehouse move',
                href: '#move',
                defaultOpen: true,
                children: [{ label: 'Book trucks', href: '#trucks' }],
              },
            ])}
          />
        )
        expect(spacers('Order labels').toggle).toBeNull()
        expect(spacers('Order labels').action).not.toBeNull()
        expect(spacers('Count bay 4')).toEqual({ toggle: null, action: null })
        // No sibling child has an action: a plain link, as before.
        const trucks = screen.getByRole('link', { name: 'Book trucks' })
        expect(trucks.parentElement!.tagName).toBe('LI')
      })

      it('leaves a group with no children and no actions unchanged: no row wrapper, no spacers', () => {
        const { container } = render(
          <Sidebar label="Work" groups={[{ title: 'Flat', items: [{ label: 'Orders', href: '#orders', count: 12 }, { label: 'Returns', href: '#returns' }] }]} />
        )
        expect(screen.getByRole('link', { name: 'Orders 12' }).parentElement!.tagName).toBe('LI')
        expect(container.querySelector('[data-toggle-spacer], [data-action-spacer]')).toBeNull()
      })
    })

    it('is axe clean with nested items and an action, folded and open', async () => {
      const groups = projects({ action: <button type="button" aria-label="Rename Spring restock" /> })
      const { container } = render(<Sidebar label="Work" groups={groups} />)
      expect(await axeClean(container)).toHaveNoViolations()
      await userEvent.click(screen.getByRole('button', { name: 'Spring restock items' }))
      expect(await axeClean(container)).toHaveNoViolations()
    })
  })

  it('forwards a ref to the nav', () => {
    const ref = createRef<HTMLElement>()
    render(<Sidebar ref={ref} label="Dashboard" groups={GROUPS} />)
    expect(ref.current).toBe(screen.getByRole('navigation', { name: 'Dashboard' }))
  })

  it('is axe clean with a group collapsed', async () => {
    const { container } = render(<Sidebar label="Dashboard" groups={GROUPS} />)
    expect(await axeClean(container)).toHaveNoViolations()
  })

  it("staggers each item's reveal delay by index on open, capped at 5, and drops it uniformly on close", async () => {
    const items = Array.from({ length: 10 }, (_, i) => ({ label: `Item ${i}`, href: `#item-${i}` }))
    const groups: SidebarGroup[] = [{ title: 'Long group', defaultOpen: false, items }]
    render(<Sidebar label="Dashboard" groups={groups} />)
    const toggle = screen.getByRole('button', { name: 'Long group' })
    const delay = (label: string) => screen.getByRole('link', { name: label }).closest('li')!.style.transitionDelay

    // Collapsed: every item already sits at the uniform 0ms a close produces.
    expect(delay('Item 0')).toBe('0ms')
    expect(delay('Item 9')).toBe('0ms')

    await userEvent.click(toggle)
    expect(delay('Item 0')).toBe('0ms')
    expect(delay('Item 1')).toBe('40ms')
    expect(delay('Item 4')).toBe('160ms')
    expect(delay('Item 6')).toBe('200ms') // capped: uncapped would be 6 * 40ms = 240ms
    expect(delay('Item 9')).toBe('200ms') // still capped, same plateau as Item 6

    await userEvent.click(toggle)
    expect(delay('Item 9')).toBe('0ms') // closing is uniform, not staggered
  })

  it('gates the new height and per-item transitions behind motion-reduce:transition-none, like the chevron', () => {
    const { container } = render(<Sidebar label="Dashboard" groups={GROUPS} />)
    const list = screen.getByRole('list', { name: 'Operations' })
    const gridWrapper = list.parentElement?.parentElement
    expect(gridWrapper).not.toBeNull()
    expect(gridWrapper!.className).toContain('motion-reduce:transition-none')
    const item = container.querySelector('li')
    expect(item).not.toBeNull()
    expect(item!.className).toContain('motion-reduce:transition-none')
  })

  it("transitions the CSS translate property for the item slide, not transform (Tailwind's translate-y-* sets translate)", () => {
    const { container } = render(<Sidebar label="Dashboard" groups={GROUPS} />)
    const item = container.querySelector('li')
    expect(item).not.toBeNull()
    expect(item!.className).toContain('transition-[opacity,translate]')
    expect(item!.className).not.toContain('transition-[opacity,transform]')
  })

  it('clips the collapsing row with overflow-clip, not overflow-hidden, so it cannot be scrolled into while growing', () => {
    render(<Sidebar label="Dashboard" groups={GROUPS} />)
    const list = screen.getByRole('list', { name: 'Operations' })
    const clipDiv = list.parentElement
    expect(clipDiv).not.toBeNull()
    expect(clipDiv!.className).toContain('overflow-clip')
    expect(clipDiv!.className).not.toContain('overflow-hidden')
  })

  it("gives the wrapper's own height transition --duration-base while expanded and --duration-fast while collapsed, so a close finishes on the same frame as the items' own fade", () => {
    render(<Sidebar label="Dashboard" groups={GROUPS} />)
    // Operations starts open (holds the current item); Catalogue starts closed (defaultOpen: false).
    const openWrapper = screen.getByRole('list', { name: 'Operations' }).parentElement?.parentElement
    const closedWrapper = screen.getByRole('list', { name: 'Catalogue' }).parentElement?.parentElement
    expect(openWrapper).not.toBeNull()
    expect(closedWrapper).not.toBeNull()
    expect(openWrapper!.className).toContain('[transition-duration:var(--duration-base)]')
    expect(openWrapper!.className).not.toContain('[transition-duration:var(--duration-fast)]')
    expect(closedWrapper!.className).toContain('[transition-duration:var(--duration-fast)]')
    expect(closedWrapper!.className).not.toContain('[transition-duration:var(--duration-base)]')
  })

  it('follows a controlled open, and reports a toggle through onOpenChange', async () => {
    const onOpenChange = vi.fn()
    const group = (open: boolean): SidebarGroup => ({ title: 'Notes', open, onOpenChange, items: [{ label: 'One', href: '#one' }] })
    const { rerender } = render(<Sidebar label="Sections" groups={[group(false)]} />)
    const toggle = screen.getByRole('button', { name: /notes/i })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    rerender(<Sidebar label="Sections" groups={[group(true)]} />)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(toggle)
    expect(onOpenChange).toHaveBeenCalledWith(false)
    // Controlled: the fold holds until the owner passes the new value.
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
  })
})
