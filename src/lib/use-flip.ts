import { useLayoutEffect, useRef, type RefObject } from 'react'
import { readCssVar } from './tokens-runtime'

/** A card move: 320ms on an ease-out that lands softly. Transform only, so nothing lays out. */
export const FLIP_MOVE = { duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' } as const

/** The reduced-motion stand-in: the M5 value switch's staircase (`.anim-value-switch`), opacity
 *  0.35 up to 1 in three steps, never back, so it is no flash. */
const STEP_FRAMES: Keyframe[] = [{ opacity: 0.35 }, { opacity: 1 }]
const STEP_EASING = 'steps(3, jump-start)'

/** The keyframes that take an item from `dx`, `dy` (where it was, relative to where it is now)
 *  to its place. Under reduced motion it does not travel: it steps its opacity up instead. */
export function flipKeyframes(dx: number, dy: number, reduced: boolean): Keyframe[] {
  if (reduced) return STEP_FRAMES
  return [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0px, 0px)' }]
}

function stepTiming(): KeyframeAnimationOptions {
  const duration = Number.parseFloat(readCssVar('--duration-stepped'))
  return { duration: Number.isFinite(duration) ? duration : 180, easing: STEP_EASING }
}

export type FlipOptions = {
  /** The items are measured against this element, so a scroll between two renders is no move. */
  container: RefObject<HTMLElement | null>
  /** The attribute that names each item, `data-kanban-card` for a board. */
  attribute: string
  /** Each item's place: any string, such as "column:index". An item plays only when its place
   *  changed since the last commit, so a resize or a taller neighbour is not a move. */
  places: ReadonlyMap<string, string>
  /** False while nothing may play (a drag is on, and what it shows is the move). The commit right
   *  after one with this false does not play either: the drag has already shown that change. */
  enabled: boolean
  /** Items that land without playing this time: the move the person made themselves. */
  skip?: (id: string) => boolean
  /** Items the caller gives an entrance of its own (a class). Under reduced motion that entrance
   *  is off, so an item here that is new in this commit gets the opacity step instead. */
  entering?: ReadonlySet<string>
  reduced: boolean
}

type Point = { x: number; y: number }
type Snapshot = { enabled: boolean; places: ReadonlyMap<string, string>; positions: Map<string, Point> }
/** A slide this hook started: the element it runs on and where it started from, relative to its
 *  place. Its offset now is that start times what is left of the eased progress. */
type Slide = { element: HTMLElement; animation: Animation; from: Point }

/** The translation part of a computed `transform` ('none', `matrix(...)` or `matrix3d(...)`). Read
 *  by hand: jsdom has no DOMMatrix. */
export function translationOf(transform: string): Point {
  const match = /^matrix(3d)?\((.*)\)$/.exec(transform.trim())
  if (match === null) return { x: 0, y: 0 }
  const values = match[2].split(',').map(Number)
  const [x, y] = match[1] ? [values[12], values[13]] : [values[4], values[5]]
  return { x: Number.isFinite(x) ? x : 0, y: Number.isFinite(y) ? y : 0 }
}

/** Where a slide has the element now, relative to its place: zero once it has finished. */
function offsetOf(slide: Slide | undefined): Point {
  if (slide === undefined || slide.animation.playState === 'finished' || slide.animation.playState === 'idle') return { x: 0, y: 0 }
  const progress = slide.animation.effect?.getComputedTiming().progress
  const left = typeof progress === 'number' ? 1 - progress : 1
  return { x: slide.from.x * left, y: slide.from.y * left }
}

/**
 * FLIP for items whose place changed: after each commit, measure every item, compare with the last
 * commit, and play each moved item from where it was to where it is (First, Last, Invert, Play).
 * Under reduced motion a moved item steps its opacity instead of travelling, so the change still
 * shows. Elements without the Web Animations API (jsdom) are skipped.
 *
 * What it records is each item's place in the layout, not where it is drawn: the centre of its box
 * less the translation of its computed transform. A slide still running, a drag library's settle
 * transform or a scale-in (about the centre) would otherwise be taken for the item's place, and
 * the next slide would start from a point the item is not at. An item moved again while it is still
 * sliding starts from where the running slide has it at that moment, and that slide is cancelled,
 * so there is one slide per item and no jump. Every running slide is cancelled when `enabled`
 * turns false: a drag starting draws its own transforms, and a slide must not mask them.
 */
export function useFlip({ container, attribute, places, enabled, skip, entering, reduced }: FlipOptions): void {
  const last = useRef<Snapshot | null>(null)
  const slides = useRef(new Map<string, Slide>())
  useLayoutEffect(() => {
    const running = slides.current
    const cancel = (id: string) => {
      running.get(id)?.animation.cancel()
      running.delete(id)
    }
    if (!enabled) {
      // Nothing plays on this commit or the next, so there is nothing to measure.
      for (const id of [...running.keys()]) cancel(id)
      last.current = { enabled: false, places, positions: new Map() }
      return
    }
    const root = container.current
    if (root === null) {
      last.current = null
      return
    }
    const origin = root.getBoundingClientRect()
    const elements = new Map<string, HTMLElement>()
    const positions = new Map<string, Point>()
    for (const element of root.querySelectorAll<HTMLElement>(`[${attribute}]`)) {
      const id = element.getAttribute(attribute)
      if (id === null) continue
      const rect = element.getBoundingClientRect()
      const drawn = translationOf(getComputedStyle(element).transform)
      elements.set(id, element)
      positions.set(id, {
        x: rect.left + rect.width / 2 - drawn.x - origin.left,
        y: rect.top + rect.height / 2 - drawn.y - origin.top,
      })
    }
    for (const id of [...running.keys()]) if (!elements.has(id)) cancel(id)
    const before = last.current
    last.current = { enabled, places, positions }
    if (before === null || !before.enabled) return

    for (const [id, element] of elements) {
      if (typeof element.animate !== 'function') continue
      const was = before.positions.get(id)
      if (was === undefined) {
        if (reduced && entering?.has(id)) element.animate(STEP_FRAMES, stepTiming())
        continue
      }
      if (before.places.get(id) === places.get(id)) continue
      if (skip?.(id)) {
        cancel(id) // The person's own move lands at once, not on a slide toward an older place.
        continue
      }
      const now = positions.get(id)!
      const slide = running.get(id)
      // A slide on this same element, heading to the same place, simply carries on.
      if (was.x === now.x && was.y === now.y && slide?.element === element) continue
      const offset = offsetOf(slide)
      const from = { x: was.x + offset.x - now.x, y: was.y + offset.y - now.y }
      cancel(id)
      if (from.x === 0 && from.y === 0) continue
      const animation = element.animate(flipKeyframes(from.x, from.y, reduced), reduced ? stepTiming() : FLIP_MOVE)
      if (reduced || !animation) continue
      running.set(id, { element, animation, from })
      animation.onfinish = () => {
        if (running.get(id)?.animation === animation) running.delete(id)
      }
    }
  })
}
