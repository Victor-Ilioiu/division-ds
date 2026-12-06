import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axeClean } from '../../../test/axe'
import { KanbanBoard, type KanbanBoardProps, type KanbanColumn } from './KanbanBoard'

type Job = { id: string; name: string; stage: string }

const COLUMNS: KanbanColumn[] = [
  { id: 'applied', title: 'Applied' },
  { id: 'interview', title: 'Interview' },
  { id: 'offer', title: 'Offer' },
]

const JOBS: Job[] = [
  { id: 'a', name: 'Ilse Varga', stage: 'applied' },
  { id: 'b', name: 'Tomas Reyes', stage: 'applied' },
  { id: 'c', name: 'Mara Lind', stage: 'interview' },
]

const moved = (jobs: Job[], id: string, stage: string) => [...jobs.filter(job => job.id !== id), { ...jobs.find(job => job.id === id)!, stage }]

function Board(props: Partial<KanbanBoardProps<Job>>) {
  return (
    <KanbanBoard
      label="Hiring board"
      columns={COLUMNS}
      items={JOBS}
      getItemId={job => job.id}
      getColumnId={job => job.stage}
      getItemLabel={job => job.name}
      renderCard={job => <a href={`#${job.id}`}>{job.name}</a>}
      onMove={() => {}}
      {...props}
    />
  )
}

// jsdom has no layout and no Web Animations. Each card gets a rect from its place on the board
// (300px per column, 80px per row), and `animate` records which element it ran on and how.
type AnimateCall = { element: Element; keyframes: Keyframe[]; options: KeyframeAnimationOptions }
let calls: AnimateCall[] = []
const elementPrototype = Element.prototype as Partial<Element> & { animate?: unknown }
const realRect = Element.prototype.getBoundingClientRect

function rectOf(element: Element): DOMRect {
  const card = element.closest('[data-kanban-card]')
  if (card !== element) return new DOMRect(0, 0, 0, 0)
  const column = element.closest('[data-kanban-column]')!
  const columnIndex = Array.from(column.parentElement!.children).indexOf(column)
  const row = Array.from(element.parentElement!.children).indexOf(element)
  return new DOMRect(columnIndex * 300, row * 80, 280, 72)
}

function stubMatchMedia(reduced: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: reduced && query.includes('reduce'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia
}

const callsOn = (id: string) => calls.filter(call => (call.element as HTMLElement).dataset.kanbanCard === id)

beforeEach(() => {
  calls = []
  elementPrototype.animate = function (this: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) {
    calls.push({ element: this, keyframes, options })
    // Already finished: these tests read where slides start, not where a running one has a card.
    return { cancel: () => {}, playState: 'finished', finished: Promise.resolve() } as unknown as Animation
  }
  Element.prototype.getBoundingClientRect = function (this: Element) {
    return rectOf(this)
  }
  stubMatchMedia(false)
})

afterEach(() => {
  delete elementPrototype.animate
  Element.prototype.getBoundingClientRect = realRect
  // @ts-expect-error jsdom has no matchMedia of its own; the stub goes with the test.
  delete window.matchMedia
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('KanbanBoard change motion', () => {
  it('does not animate anything on the first render', () => {
    render(<Board />)
    expect(calls).toHaveLength(0)
  })

  it('slides a card that moved from outside to its new place: a translate from where it was, 320ms on the move ease', () => {
    const { rerender } = render(<Board />)
    rerender(<Board items={moved(JOBS, 'a', 'offer')} />)
    const [call] = callsOn('a')
    expect(call).toBeDefined()
    // Applied column (x 0, row 0) to Offer (x 600, row 0): it starts 600px to the left.
    expect(call.keyframes[0].transform).toBe('translate(-600px, 0px)')
    expect(call.keyframes[call.keyframes.length - 1].transform).toBe('translate(0px, 0px)')
    expect(call.options).toMatchObject({ duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' })
    // Tomas Reyes moved up a row in Applied to close the gap: it slides too.
    expect(callsOn('b')[0].keyframes[0].transform).toBe('translate(0px, 80px)')
    // Mara Lind did not move.
    expect(callsOn('c')).toHaveLength(0)
  })

  it('does not slide anything on a refresh that changes no place', () => {
    const { rerender } = render(<Board />)
    rerender(<Board items={JOBS.map(job => ({ ...job }))} />)
    expect(calls).toHaveLength(0)
  })

  it("does not replay the person's own move when the next items confirm it", async () => {
    const onMove = vi.fn()
    const { rerender } = render(<Board onMove={onMove} />)
    await userEvent.click(screen.getByRole('button', { name: 'Move Ilse Varga' }))
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Move to Offer' }))
    expect(onMove).toHaveBeenCalledExactlyOnceWith('a', 'offer', 0)
    // The parent saves first and the next poll brings the move: the card is already where the
    // person put it in their head, so it lands without a slide.
    rerender(<Board onMove={onMove} items={moved(JOBS, 'a', 'offer')} />)
    expect(callsOn('a')).toHaveLength(0)
    // A later move of the same card by someone else slides again.
    rerender(<Board onMove={onMove} items={moved(JOBS, 'a', 'interview')} />)
    expect(callsOn('a')).toHaveLength(1)
  })

  it('moves nothing while a card is held: a poll mid-drag neither moves the held card nor slides the others', async () => {
    // dnd-kit measures too, and the stubbed rects (which ignore its transforms) send its keyboard
    // drag into a measuring loop. So the lift and the cancel run on jsdom's empty rects, and only
    // the poll sees real places: a card that played would then show a delta from (0, 0).
    Element.prototype.getBoundingClientRect = realRect
    const { rerender } = render(<Board />)
    const move = screen.getByRole('button', { name: 'Move Ilse Varga' })
    move.focus()
    await userEvent.keyboard(' ')
    await screen.findByText('Picked up Ilse Varga. It is in Applied, position 1 of 2.')
    Element.prototype.getBoundingClientRect = function (this: Element) {
      return rectOf(this)
    }
    rerender(<Board items={moved(moved(JOBS, 'a', 'offer'), 'c', 'offer')} />)
    Element.prototype.getBoundingClientRect = realRect
    expect(calls).toHaveLength(0)
    // The held card stays where the drag has it.
    expect(within(screen.getByRole('list', { name: 'Applied' })).getByRole('link', { name: 'Ilse Varga' })).toBeInTheDocument()
    await act(async () => {
      await userEvent.keyboard('{Escape}')
    })
    // The commit that ends the drag does not slide either: the drag already showed the cards moving.
    expect(calls).toHaveLength(0)
  })

  it('forgets its own move after 10 seconds, so a save that never lands cannot swallow a later outside move', async () => {
    const onMove = vi.fn()
    const { rerender } = render(<Board onMove={onMove} />)
    await userEvent.click(screen.getByRole('button', { name: 'Move Ilse Varga' }))
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Move to Offer' }))
    const now = Date.now()
    vi.spyOn(Date, 'now').mockReturnValue(now + 10_000)
    // The save failed; much later someone else puts the card in that column. It slides.
    rerender(<Board onMove={onMove} items={moved(JOBS, 'a', 'offer')} />)
    expect(callsOn('a')).toHaveLength(1)
  })

  it('forgets its own move once the parent has applied it in that column, at whatever index a sorting parent chose', async () => {
    Element.prototype.getBoundingClientRect = realRect // see the mid-drag test: no stubbed rects while a card is held
    const onMove = vi.fn()
    const { rerender } = render(<Board onMove={onMove} />)
    await userEvent.click(screen.getByRole('button', { name: 'Move Ilse Varga' }))
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Move to Interview' }))
    expect(onMove).toHaveBeenCalledExactlyOnceWith('a', 'interview', 1)
    // The parent applies it while another card is held, so no slide is played or skipped then, and
    // it sorts the card to the top of Interview instead of the end the board reported.
    const sorted = [{ ...JOBS[0], stage: 'interview' }, JOBS[1], JOBS[2]]
    screen.getByRole('button', { name: 'Move Tomas Reyes' }).focus()
    await userEvent.keyboard(' ')
    // jsdom has no layout, so the held card is at once over the first card: either line says it is held.
    await screen.findByText(/^(Picked up Tomas Reyes|Tomas Reyes is over)/)
    rerender(<Board onMove={onMove} items={sorted} />)
    await act(async () => {
      await userEvent.keyboard('{Escape}')
    })
    Element.prototype.getBoundingClientRect = function (this: Element) {
      return rectOf(this)
    }
    rerender(<Board onMove={onMove} items={[...sorted]} />)
    expect(calls).toHaveLength(0)
    // Someone else then moves it below Mara Lind: a genuine outside move, so it slides.
    rerender(<Board onMove={onMove} items={[JOBS[1], JOBS[2], { ...JOBS[0], stage: 'interview' }]} />)
    expect(callsOn('a')).toHaveLength(1)
  })

  it('snaps in a card that was not there before, and never one from the first render', () => {
    vi.useFakeTimers()
    const { container, rerender } = render(<Board />)
    const card = (id: string) => container.querySelector(`[data-kanban-card="${id}"]`) as HTMLElement
    expect(card('a')).not.toHaveClass('anim-snap-in')
    rerender(<Board items={[...JOBS, { id: 'd', name: 'Jon Arvid', stage: 'offer' }]} />)
    expect(card('d')).toHaveClass('anim-snap-in')
    expect(card('a')).not.toHaveClass('anim-snap-in')
    // The class comes off once it has played, so a later move of the card (a remount in another
    // column) does not snap it in again.
    act(() => {
      vi.advanceTimersByTime(400)
    })
    expect(card('d')).not.toHaveClass('anim-snap-in')
    rerender(<Board items={[...JOBS.slice(0, 2), { id: 'd', name: 'Jon Arvid', stage: 'interview' }, JOBS[2]]} />)
    expect(card('d')).not.toHaveClass('anim-snap-in')
  })

  describe('under reduced motion', () => {
    it('shows an outside move as an opacity step, with no transform', () => {
      stubMatchMedia(true)
      const { rerender } = render(<Board />)
      rerender(<Board items={moved(JOBS, 'a', 'offer')} />)
      const [call] = callsOn('a')
      expect(call).toBeDefined()
      for (const frame of call.keyframes) expect(Object.keys(frame).filter(key => key !== 'offset' && key !== 'easing')).toEqual(['opacity'])
      expect(call.keyframes.map(frame => frame.opacity)).toEqual([0.35, 1])
      expect(call.options.easing).toBe('steps(3, jump-start)')
    })

    it('gives a new card the same opacity step, since its snap-in is off', () => {
      stubMatchMedia(true)
      const { rerender } = render(<Board />)
      rerender(<Board items={[...JOBS, { id: 'd', name: 'Jon Arvid', stage: 'offer' }]} />)
      const [call] = callsOn('d')
      expect(call.keyframes.map(frame => frame.opacity)).toEqual([0.35, 1])
    })
  })
})

describe('KanbanBoard loading', () => {
  beforeEach(() => vi.useFakeTimers())

  const wait = (ms: number) =>
    act(() => {
      vi.advanceTimersByTime(ms)
    })
  const skeletonCards = (container: HTMLElement) => container.querySelectorAll('[data-skeleton-card]')

  it('shows nothing extra, not the empty message, for the first 200ms of a load', () => {
    const { container } = render(<Board items={[]} loading />)
    expect(skeletonCards(container)).toHaveLength(0)
    expect(screen.queryAllByText('Nothing here')).toHaveLength(0)
    wait(199)
    expect(skeletonCards(container)).toHaveLength(0)
  })

  it('then shows three aria-hidden skeleton cards in each column, in a group labelled "Loading tasks"', () => {
    const { container } = render(<Board items={[]} loading />)
    wait(200)
    expect(skeletonCards(container)).toHaveLength(COLUMNS.length * 3)
    for (const column of container.querySelectorAll('[data-kanban-column]')) {
      expect(column.querySelectorAll('[data-skeleton-card]')).toHaveLength(3)
    }
    for (const card of skeletonCards(container)) expect(card).toHaveAttribute('aria-hidden', 'true')
    const group = screen.getByText('Loading tasks').closest('[aria-busy="true"]')!
    for (const card of skeletonCards(container)) expect(group).toContainElement(card as HTMLElement)
    // Shaped like a card: the card's own frame, with the Move control's 32px square on the right.
    const first = skeletonCards(container)[0]
    expect(first).toHaveClass('panel', 'p-3', 'pr-2')
    expect(first.querySelector('.w-8.h-8')).not.toBeNull()
    expect(screen.queryAllByText('Nothing here')).toHaveLength(0)
  })

  it('swaps in the cards after the placeholder has held 300ms, fading them in once', () => {
    const { container, rerender } = render(<Board items={[]} loading />)
    wait(250)
    rerender(<Board items={JOBS} loading={false} />)
    expect(skeletonCards(container)).toHaveLength(COLUMNS.length * 3)
    wait(250)
    expect(skeletonCards(container)).toHaveLength(0)
    expect(screen.getByRole('list', { name: 'Applied' })).toHaveClass('anim-list-in')
    // The first load is an arrival, not new cards: no snap-in.
    expect(container.querySelector('.anim-snap-in')).toBeNull()
    expect(screen.queryByText('Loading tasks')).not.toBeInTheDocument()
    wait(400)
    expect(screen.getByRole('list', { name: 'Applied' })).not.toHaveClass('anim-list-in')
  })

  it('keeps the cards on a refresh (loading with items) and never replays the arrival', () => {
    const { container } = render(<Board items={JOBS} loading />)
    wait(1000)
    expect(skeletonCards(container)).toHaveLength(0)
    expect(screen.getByRole('list', { name: 'Applied' })).not.toHaveClass('anim-list-in')
  })

  it('lets the keyboard reach the scroll track while there are no cards to tab to, and only then', () => {
    const { container, rerender } = render(<Board items={[]} loading />)
    const track = () => container.querySelector('[data-kanban-track]')!
    // Nothing in the columns is focusable during a load: the track itself is the tab stop, so the
    // columns still scroll by keyboard on a narrow screen.
    expect(track()).toHaveAttribute('tabindex', '0')
    wait(200)
    expect(track()).toHaveAttribute('tabindex', '0')
    wait(300)
    rerender(<Board items={JOBS} loading={false} />)
    expect(track()).not.toHaveAttribute('tabindex')
  })

  it('is axe clean while the placeholder shows', async () => {
    const { container } = render(<Board items={[]} loading />)
    wait(200)
    vi.useRealTimers()
    expect(await axeClean(container)).toHaveNoViolations()
  })
})
