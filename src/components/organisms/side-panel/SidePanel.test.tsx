import { createRef, useState, type ComponentProps } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axeClean } from '../../../test/axe'
import { Button, Input, Select } from '../../atoms'
import { FormField } from '../../molecules'
import { SIDE_PANEL_WIDTH, SidePanel } from './SidePanel'

function Board({ onWidthChange }: { onWidthChange?: (width: number) => void }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div className="flex">
      <div className="flex min-w-0 flex-1 flex-wrap gap-3">
        <Button onClick={() => setOpen('Fix the login form')}>Fix the login form</Button>
        <Button onClick={() => setOpen('Ship the release')}>Ship the release</Button>
      </div>
      <SidePanel
        key={open ?? ''}
        open={open !== null}
        onOpenChange={next => { if (!next) setOpen(null) }}
        title={open ?? ''}
        eyebrow="#12"
        description="In Review"
        actions={<Button size="sm">Run</Button>}
        footer={<Button size="sm">Save</Button>}
        onWidthChange={onWidthChange}
      >
        <FormField label="Title"><Input defaultValue={open ?? ''} /></FormField>
        <Select label="Priority" options={[{ value: 'high', label: 'High' }, { value: 'low', label: 'Low' }]} defaultValue="high" />
      </SidePanel>
    </div>
  )
}

/** A ResizeObserver whose parent width the test controls: it reports the current width as soon as
 *  an element is observed, and again whenever `resizeParent` is called. */
function stubParentWidth(initial: number) {
  const observers = new Set<{ callback: ResizeObserverCallback; targets: Element[] }>()
  let parentWidth = initial
  class StubObserver {
    entry = { callback: undefined as unknown as ResizeObserverCallback, targets: [] as Element[] }
    constructor(callback: ResizeObserverCallback) {
      this.entry.callback = callback
      observers.add(this.entry)
    }
    observe(target: Element) {
      this.entry.targets.push(target)
      this.entry.callback([{ target, contentRect: { width: parentWidth } } as ResizeObserverEntry], this as unknown as ResizeObserver)
    }
    unobserve() {}
    disconnect() { observers.delete(this.entry) }
  }
  vi.stubGlobal('ResizeObserver', StubObserver)
  return {
    resizeParent(width: number) {
      parentWidth = width
      act(() => {
        for (const { callback, targets } of observers) {
          callback(targets.map(target => ({ target, contentRect: { width } }) as ResizeObserverEntry), {} as ResizeObserver)
        }
      })
    },
    observerCount: () => observers.size,
  }
}

function overlapRow(props: Partial<ComponentProps<typeof SidePanel>> = {}) {
  return (
    <div className="flex">
      <div className="min-w-0 flex-1">Board</div>
      <SidePanel open onOpenChange={() => {}} title="Details" width={800} minPageWidth={480} {...props}>Body</SidePanel>
    </div>
  )
}
const surfaceOf = (aside: HTMLElement) => aside.querySelector<HTMLElement>('[data-part="surface"]')!
const flowOf = (aside: HTMLElement) => aside.style.getPropertyValue('--side-panel-flow')
const paintOf = (aside: HTMLElement) => aside.style.getPropertyValue('--side-panel-width')

afterEach(() => { vi.unstubAllGlobals() })

describe('SidePanel header', () => {
  it('puts the eyebrow, the actions and the close button on one row, with the heading alone beneath', () => {
    render(
      <SidePanel open onOpenChange={() => {}} title="Default review settings" eyebrow="MUL-123" actions={<Button size="sm">Run with Claude</Button>}>
        Body
      </SidePanel>
    )
    const heading = screen.getByRole('heading', { level: 2 })
    const header = heading.parentElement!
    expect(header.tagName).toBe('HEADER')
    const row = screen.getByText('MUL-123').parentElement!
    expect(row.parentElement).toBe(header)
    expect(row).toContainElement(screen.getByRole('button', { name: 'Run with Claude' }))
    expect(row).toContainElement(screen.getByRole('button', { name: 'Close' }))
    expect(row).not.toContainElement(heading)
    // The row comes first and the heading takes the header's whole content width.
    expect(row.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(heading).toHaveClass('break-words')
    expect(heading.className).not.toMatch(/(^|\s)(flex-1|w-\d)/)
  })

  it('keeps the eyebrow on one line, cut with an ellipsis, and lets it yield to the actions', () => {
    render(
      <SidePanel open onOpenChange={() => {}} title="Details" eyebrow="#8 · Backlog" actions={<Button size="sm">Run with Claude</Button>}>
        Body
      </SidePanel>
    )
    const eyebrow = screen.getByText('#8 · Backlog')
    expect(eyebrow).toHaveClass('min-w-0', 'flex-1', 'truncate')
    expect(eyebrow.className).not.toMatch(/break-(words|all)|wrap-anywhere/)
    // The actions keep their size; the eyebrow is what gives way.
    expect(screen.getByRole('button', { name: 'Run with Claude' }).closest('header > div > div')).toHaveClass('shrink-0')
  })

  it('keeps the actions above the heading when there is no eyebrow', () => {
    render(
      <SidePanel open onOpenChange={() => {}} title="Details" actions={<Button size="sm">Run</Button>}>Body</SidePanel>
    )
    const heading = screen.getByRole('heading', { level: 2 })
    const row = screen.getByRole('button', { name: 'Run' }).closest('header > div')!
    expect(row.parentElement).toBe(heading.parentElement)
    expect(row).toContainElement(screen.getByRole('button', { name: 'Close' }))
    expect(row.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})

describe('SidePanel overlap', () => {
  it('keeps its in-flow width at width and stays out of overlap without minPageWidth', () => {
    stubParentWidth(500)
    render(overlapRow({ minPageWidth: undefined }))
    const aside = screen.getByRole('complementary')
    expect(flowOf(aside)).toBe('800px')
    expect(aside).not.toHaveAttribute('data-overlapping')
  })

  it('takes only what the page can spare and paints the rest over it', () => {
    stubParentWidth(1200)
    render(overlapRow())
    const aside = screen.getByRole('complementary')
    expect(flowOf(aside)).toBe('720px')
    expect(paintOf(aside)).toBe('800px')
    expect(aside).toHaveAttribute('data-overlapping')
    expect(surfaceOf(aside)).toHaveClass('absolute')
    // Above positioned page content (z-10 sticky headers), below the site header and overlays.
    expect(aside).toHaveClass('md:data-[overlapping]:z-20')
    expect(surfaceOf(aside).className).toMatch(/shadow-\[[^\]]*var\(--color-surface-scrim\)\]/)
  })

  it('docks normally when the page keeps its floor', () => {
    stubParentWidth(1600)
    render(overlapRow())
    const aside = screen.getByRole('complementary')
    expect(flowOf(aside)).toBe('800px')
    expect(paintOf(aside)).toBe('800px')
    expect(aside).not.toHaveAttribute('data-overlapping')
  })

  it('never shrinks its in-flow width below minWidth, and never paints wider than its row', () => {
    stubParentWidth(600)
    render(overlapRow())
    const aside = screen.getByRole('complementary')
    expect(flowOf(aside)).toBe('360px')
    expect(paintOf(aside)).toBe('600px')
    expect(aside).toHaveAttribute('data-overlapping')
  })

  it('follows its parent live, in both directions', () => {
    const stub = stubParentWidth(1600)
    render(overlapRow())
    const aside = screen.getByRole('complementary')
    expect(aside).not.toHaveAttribute('data-overlapping')
    stub.resizeParent(1000)
    expect(flowOf(aside)).toBe('520px')
    expect(aside).toHaveAttribute('data-overlapping')
    stub.resizeParent(1280)
    expect(flowOf(aside)).toBe('800px')
    expect(aside).not.toHaveAttribute('data-overlapping')
  })

  it('observes the parent only while it has a floor, and lets go on unmount', () => {
    const stub = stubParentWidth(1200)
    const { unmount, rerender } = render(overlapRow({ minPageWidth: undefined }))
    expect(stub.observerCount()).toBe(0)
    rerender(overlapRow())
    expect(stub.observerCount()).toBe(1)
    unmount()
    expect(stub.observerCount()).toBe(0)
  })

  it('still resizes from the keyboard and the handle while overlapping', async () => {
    stubParentWidth(1200)
    const onWidthChange = vi.fn()
    render(overlapRow({ width: undefined, defaultWidth: 800, onWidthChange }))
    const aside = screen.getByRole('complementary')
    const handle = screen.getByRole('separator')
    expect(handle).toHaveAttribute('aria-valuenow', '800')
    handle.focus()
    await userEvent.keyboard('{ArrowLeft}')
    expect(handle).toHaveAttribute('aria-valuenow', '832')
    expect(paintOf(aside)).toBe('832px')
    expect(flowOf(aside)).toBe('720px')
    await userEvent.keyboard('{Home}')
    expect(handle).toHaveAttribute('aria-valuenow', String(SIDE_PANEL_WIDTH.min))
    expect(aside).not.toHaveAttribute('data-overlapping')
    expect(flowOf(aside)).toBe('360px')
  })

  it('tells its parent row how much of the page it covers, and clears it when it stops', () => {
    const stub = stubParentWidth(1200)
    const { container, unmount } = render(overlapRow())
    const row = container.firstElementChild as HTMLElement
    const overlapOf = () => row.style.getPropertyValue('--side-panel-overlap')
    // paint 800 - flow 720
    expect(overlapOf()).toBe('80px')
    // The figure is for the row's other children: a board or table inside the panel pads by none.
    expect(screen.getByRole('complementary').style.getPropertyValue('--side-panel-overlap')).toBe('0px')
    stub.resizeParent(1000)
    expect(overlapOf()).toBe('280px')
    stub.resizeParent(1600)
    expect(overlapOf()).toBe('0px')
    stub.resizeParent(1200)
    expect(overlapOf()).toBe('80px')
    unmount()
    expect(overlapOf()).toBe('')
  })

  it('sets no overlap on its parent row without minPageWidth', () => {
    stubParentWidth(500)
    const { container } = render(overlapRow({ minPageWidth: undefined }))
    expect((container.firstElementChild as HTMLElement).style.getPropertyValue('--side-panel-overlap')).toBe('0px')
  })

  it('clears the overlap on its parent row when it closes', () => {
    stubParentWidth(1200)
    const { container, rerender } = render(overlapRow())
    const row = container.firstElementChild as HTMLElement
    expect(row.style.getPropertyValue('--side-panel-overlap')).toBe('80px')
    rerender(overlapRow({ open: false }))
    expect(row.style.getPropertyValue('--side-panel-overlap')).toBe('')
  })

  it('keeps Escape and focus return while overlapping', async () => {
    stubParentWidth(1200)
    const opener = document.createElement('button')
    document.body.append(opener)
    opener.focus()
    const { unmount } = render(<SidePanel open onOpenChange={() => {}} title="Details" width={800} minPageWidth={480}>Body</SidePanel>)
    expect(screen.getByRole('heading', { level: 2 })).toHaveFocus()
    unmount()
    expect(opener).toHaveFocus()
    opener.remove()
  })
})

describe('SidePanel', () => {
  it('renders nothing while closed', () => {
    render(<SidePanel open={false} onOpenChange={() => {}} title="Details">Body</SidePanel>)
    expect(screen.queryByRole('complementary')).toBeNull()
  })

  it('opens as a named, described landmark beside the page and focuses its heading', async () => {
    render(<Board />)
    await userEvent.click(screen.getByRole('button', { name: 'Fix the login form' }))
    const panel = screen.getByRole('complementary', { name: 'Fix the login form' })
    expect(panel).toHaveAccessibleDescription('In Review')
    expect(screen.getByRole('heading', { level: 2, name: 'Fix the login form' })).toHaveFocus()
    expect(screen.getByText('#12')).toBeInTheDocument()
    // Non-modal: the page behind it is still reachable.
    expect(screen.getByRole('button', { name: 'Ship the release' })).not.toHaveAttribute('aria-hidden')
  })

  it('reads its content area in text.body', async () => {
    render(<Board />)
    await userEvent.click(screen.getByRole('button', { name: 'Fix the login form' }))
    expect(screen.getByRole('textbox', { name: 'Title' }).closest('[class*="text-[var(--color-text-body)]"]')).not.toBeNull()
  })

  it('swaps its content when another item is opened, with focus left on that item', async () => {
    render(<Board />)
    await userEvent.click(screen.getByRole('button', { name: 'Fix the login form' }))
    const other = screen.getByRole('button', { name: 'Ship the release' })
    await userEvent.click(other)
    expect(screen.getByRole('complementary', { name: 'Ship the release' })).toBeInTheDocument()
  })

  it('closes on Escape inside it and returns focus to the opener', async () => {
    render(<Board />)
    const opener = screen.getByRole('button', { name: 'Fix the login form' })
    await userEvent.click(opener)
    await userEvent.click(screen.getByRole('textbox', { name: 'Title' }))
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('complementary')).toBeNull()
    expect(opener).toHaveFocus()
  })

  it('closes from its close button', async () => {
    render(<Board />)
    await userEvent.click(screen.getByRole('button', { name: 'Fix the login form' }))
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('complementary')).toBeNull()
  })

  it('keeps Escape for closeOnEscape={false}', async () => {
    const onOpenChange = vi.fn()
    render(<SidePanel open onOpenChange={onOpenChange} title="Details" closeOnEscape={false}><Input aria-label="Name" /></SidePanel>)
    await userEvent.click(screen.getByRole('textbox', { name: 'Name' }))
    await userEvent.keyboard('{Escape}')
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('controls the panel it resizes: a generated id, or the one given', async () => {
    const { unmount } = render(<SidePanel open onOpenChange={() => {}} title="Details">x</SidePanel>)
    const panel = screen.getByRole('complementary')
    expect(panel.id).not.toBe('')
    expect(screen.getByRole('separator')).toHaveAttribute('aria-controls', panel.id)
    unmount()
    render(<SidePanel open onOpenChange={() => {}} title="Details" id="issue-panel">x</SidePanel>)
    expect(screen.getByRole('complementary')).toHaveAttribute('id', 'issue-panel')
    expect(screen.getByRole('separator')).toHaveAttribute('aria-controls', 'issue-panel')
  })

  it('resizes from the keyboard, within its limits', async () => {
    const onWidthChange = vi.fn()
    render(<Board onWidthChange={onWidthChange} />)
    await userEvent.click(screen.getByRole('button', { name: 'Fix the login form' }))
    const handle = screen.getByRole('separator', { name: 'Resize panel' })
    expect(handle).toHaveAttribute('aria-valuenow', String(SIDE_PANEL_WIDTH.default))
    handle.focus()
    await userEvent.keyboard('{ArrowLeft}')
    expect(handle).toHaveAttribute('aria-valuenow', String(SIDE_PANEL_WIDTH.default + SIDE_PANEL_WIDTH.step))
    await userEvent.keyboard('{End}')
    expect(handle).toHaveAttribute('aria-valuenow', String(SIDE_PANEL_WIDTH.max))
    await userEvent.keyboard('{ArrowLeft}')
    expect(handle).toHaveAttribute('aria-valuenow', String(SIDE_PANEL_WIDTH.max))
    await userEvent.keyboard('{Home}')
    expect(onWidthChange).toHaveBeenLastCalledWith(SIDE_PANEL_WIDTH.min)
  })

  it('resizes with a pointer drag on its leading edge', async () => {
    render(<SidePanel open onOpenChange={() => {}} title="Details" defaultWidth={500}>Body</SidePanel>)
    const handle = screen.getByRole('separator')
    fireEvent.pointerDown(handle, { button: 0, clientX: 600, pointerId: 1 })
    fireEvent.pointerMove(handle, { clientX: 500, pointerId: 1 })
    fireEvent.pointerUp(handle, { clientX: 500, pointerId: 1 })
    expect(handle).toHaveAttribute('aria-valuenow', '600')
  })

  it('takes a controlled width and clamps it', () => {
    render(<SidePanel open onOpenChange={() => {}} title="Details" width={2000}>Body</SidePanel>)
    expect(screen.getByRole('separator')).toHaveAttribute('aria-valuenow', String(SIDE_PANEL_WIDTH.max))
  })

  it('forwards its ref to the aside and merges className', () => {
    const ref = createRef<HTMLElement>()
    render(<SidePanel ref={ref} open onOpenChange={() => {}} title="Details" className="extra">Body</SidePanel>)
    expect(ref.current?.tagName).toBe('ASIDE')
    expect(ref.current).toHaveClass('extra')
  })

  it('has no axe violations', async () => {
    const { container } = render(<Board />)
    await userEvent.click(screen.getByRole('button', { name: 'Fix the login form' }))
    expect(await axeClean(container)).toHaveNoViolations()
  })
})
