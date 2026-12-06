import { useRef } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from '@testing-library/react'
import { FLIP_MOVE, flipKeyframes, translationOf, useFlip, type FlipOptions } from './use-flip'

type Call = { id: string | null; keyframes: Keyframe[]; options: KeyframeAnimationOptions; animation: FakeAnimation }
type FakeAnimation = { cancel: ReturnType<typeof vi.fn>; playState: AnimationPlayState; progress: number; effect: { getComputedTiming: () => { progress: number } } }
let calls: Call[] = []
let containerTop = 0
/** What a transform draws on an item, as a browser would report it: its box moves and scales
 *  about its centre, and its computed transform says so. */
let drawn: Record<string, { x?: number; y?: number; scale?: number }> = {}
const elementPrototype = Element.prototype as Partial<Element> & { animate?: unknown }
const realRect = Element.prototype.getBoundingClientRect
const realComputedStyle = window.getComputedStyle

beforeEach(() => {
  calls = []
  containerTop = 0
  drawn = {}
  elementPrototype.animate = function (this: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) {
    const animation: FakeAnimation = {
      cancel: vi.fn(),
      playState: 'running',
      progress: 0,
      effect: { getComputedTiming: () => ({ progress: animation.progress }) },
    }
    calls.push({ id: this.getAttribute('data-flip-id'), keyframes, options, animation })
    return animation as unknown as Animation
  }
  // A row is 40px tall; the list's own top moves with containerTop, as a scrolled page would.
  Element.prototype.getBoundingClientRect = function (this: Element) {
    if (this.hasAttribute('data-list')) return new DOMRect(0, containerTop, 200, 400)
    const index = Array.from(this.parentElement!.children).indexOf(this)
    const { x = 0, y = 0, scale = 1 } = drawn[this.getAttribute('data-flip-id') ?? ''] ?? {}
    const [width, height] = [200 * scale, 36 * scale]
    return new DOMRect(100 + x - width / 2, containerTop + index * 40 + 18 + y - height / 2, width, height)
  }
  window.getComputedStyle = ((element: Element) => {
    const transform = drawn[element.getAttribute('data-flip-id') ?? '']
    if (transform === undefined) return realComputedStyle(element)
    const { x = 0, y = 0, scale = 1 } = transform
    return { transform: `matrix(${scale}, 0, 0, ${scale}, ${x}, ${y})` } as CSSStyleDeclaration
  }) as typeof window.getComputedStyle
})

afterEach(() => {
  delete elementPrototype.animate
  Element.prototype.getBoundingClientRect = realRect
  window.getComputedStyle = realComputedStyle
})

type ListProps = { ids: string[] } & Partial<Omit<FlipOptions, 'container' | 'attribute' | 'places'>>

function List({ ids, enabled = true, reduced = false, skip, entering }: ListProps) {
  const ref = useRef<HTMLUListElement>(null)
  useFlip({
    container: ref,
    attribute: 'data-flip-id',
    places: new Map(ids.map((id, index) => [id, String(index)])),
    enabled,
    reduced,
    skip,
    entering,
  })
  return (
    <ul ref={ref} data-list="">
      {ids.map(id => (
        <li key={id} data-flip-id={id}>
          {id}
        </li>
      ))}
    </ul>
  )
}

describe('useFlip', () => {
  it('plays nothing on the first render', () => {
    render(<List ids={['a', 'b', 'c']} />)
    expect(calls).toHaveLength(0)
  })

  it('slides each item whose place changed from where it was, on the move timing', () => {
    const { rerender } = render(<List ids={['a', 'b', 'c']} />)
    rerender(<List ids={['c', 'a', 'b']} />)
    expect(calls.map(call => call.id).sort()).toEqual(['a', 'b', 'c'])
    const c = calls.find(call => call.id === 'c')!
    expect(c.keyframes).toEqual(flipKeyframes(0, 80, false))
    expect(c.keyframes[0].transform).toBe('translate(0px, 80px)')
    expect(c.options).toMatchObject({ duration: FLIP_MOVE.duration, easing: FLIP_MOVE.easing })
  })

  it('measures against the container, so a scroll between two renders is not a move', () => {
    const { rerender } = render(<List ids={['a', 'b']} />)
    containerTop = -300
    rerender(<List ids={['a', 'b']} />)
    expect(calls).toHaveLength(0)
  })

  it('plays nothing while disabled, nor on the commit right after', () => {
    const { rerender } = render(<List ids={['a', 'b']} />)
    rerender(<List ids={['b', 'a']} enabled={false} />)
    rerender(<List ids={['a', 'b']} />)
    expect(calls).toHaveLength(0)
    rerender(<List ids={['b', 'a']} />)
    expect(calls).toHaveLength(2)
  })

  it('measures nothing while disabled', () => {
    const { rerender } = render(<List ids={['a', 'b']} />)
    const measure = vi.spyOn(Element.prototype, 'getBoundingClientRect')
    rerender(<List ids={['b', 'a']} enabled={false} />)
    rerender(<List ids={['a', 'b']} enabled={false} />)
    expect(measure).not.toHaveBeenCalled()
    measure.mockRestore()
  })

  it('records where an item sits in the layout, not where a transform draws it', () => {
    // a is drawn 30px low and scaled up (a settle transform, a snap-in): its box is not its place.
    drawn = { a: { y: 30, scale: 1.08 } }
    const { rerender } = render(<List ids={['a', 'b']} />)
    drawn = {}
    rerender(<List ids={['b', 'a']} />)
    // From its place in row 0 to row 1: 40px, not the 11.44px its drawn box would give.
    expect(calls.find(call => call.id === 'a')!.keyframes[0].transform).toBe('translate(0px, -40px)')
  })

  it('moves an item again mid-slide from where the slide has it, and cancels that slide', () => {
    const { rerender } = render(<List ids={['a', 'b', 'c']} />)
    rerender(<List ids={['c', 'a', 'b']} />)
    const first = calls.find(call => call.id === 'c')!
    expect(first.keyframes[0].transform).toBe('translate(0px, 80px)')
    // A quarter of the eased way in, c is drawn 60px below its new place, a 30px above its own.
    for (const call of calls) call.animation.progress = 0.25
    drawn = { c: { y: 60 }, a: { y: -30 } }
    calls = []
    rerender(<List ids={['a', 'c', 'b']} />)
    // c is drawn at 60 (row 0 plus 60) and its new place is row 1 (40): it starts 20px down.
    expect(calls.find(call => call.id === 'c')!.keyframes[0].transform).toBe('translate(0px, 20px)')
    // a is drawn at 40 - 30 = 10 and its new place is row 0: 10px down.
    expect(calls.find(call => call.id === 'a')!.keyframes[0].transform).toBe('translate(0px, 10px)')
    expect(first.animation.cancel).toHaveBeenCalledTimes(1)
  })

  it('cancels every running slide when it is disabled (a drag starts)', () => {
    const { rerender } = render(<List ids={['a', 'b']} />)
    rerender(<List ids={['b', 'a']} />)
    expect(calls).toHaveLength(2)
    rerender(<List ids={['b', 'a']} enabled={false} />)
    for (const call of calls) expect(call.animation.cancel).toHaveBeenCalledTimes(1)
  })

  it('reads the translation off a computed transform', () => {
    expect(translationOf('none')).toEqual({ x: 0, y: 0 })
    expect(translationOf('')).toEqual({ x: 0, y: 0 })
    expect(translationOf('matrix(1.08, 0, 0, 1.08, -12.5, 30)')).toEqual({ x: -12.5, y: 30 })
    expect(translationOf('matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 7, -3, 0, 1)')).toEqual({ x: 7, y: -3 })
  })

  it('lands a skipped item without playing, and still slides the rest', () => {
    const { rerender } = render(<List ids={['a', 'b']} />)
    rerender(<List ids={['b', 'a']} skip={id => id === 'a'} />)
    expect(calls.map(call => call.id)).toEqual(['b'])
  })

  it('under reduced motion, steps opacity instead, and moves nothing', () => {
    const { rerender } = render(<List ids={['a', 'b']} reduced />)
    rerender(<List ids={['b', 'a']} reduced />)
    expect(calls).toHaveLength(2)
    for (const call of calls) {
      expect(call.keyframes).toEqual([{ opacity: 0.35 }, { opacity: 1 }])
      expect(call.options.easing).toBe('steps(3, jump-start)')
    }
  })

  it('under reduced motion, gives an entering item the opacity step; otherwise leaves it to its class', () => {
    const { rerender } = render(<List ids={['a']} />)
    rerender(<List ids={['a', 'b']} entering={new Set(['b'])} />)
    expect(calls).toHaveLength(0)
    rerender(<List ids={['a', 'b', 'c']} entering={new Set(['b', 'c'])} reduced />)
    // Only c is new in this commit; b entered in the last one.
    expect(calls.map(call => call.id)).toEqual(['c'])
  })
})
