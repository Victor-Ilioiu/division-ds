import {
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'

/** Rounds a width to whole pixels and keeps it between `min` and `max`. */
export const clampWidth = (value: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(value)))

export type EdgeResizeOptions = {
  /** The edge of the resized box the handle sits on, in the writing direction: 'start' is the
   *  left edge in left-to-right text (SidePanel), 'end' the right edge (Sidebar). */
  edge: 'start' | 'end'
  /** The id of the box the handle resizes. The handle names it in `aria-controls`, so a screen
   *  reader can go from the separator to the pane it moves. */
  controls: string
  /** The width when the caller controls it. Clamped to min and max. */
  width?: number
  /** The starting width when nothing controls it. Clamped to min and max. */
  defaultWidth: number
  min: number
  max: number
  /** Pixels per arrow key press; Shift moves four steps. */
  step: number
  /** Called with every new width, from a drag or the keyboard. */
  onWidthChange?: (width: number) => void
}

/** What the handle element spreads onto itself: a focusable vertical separator with its value. */
export type EdgeResizeHandleProps = {
  role: 'separator'
  'aria-orientation': 'vertical'
  'aria-controls': string
  'aria-valuenow': number
  'aria-valuemin': number
  'aria-valuemax': number
  tabIndex: 0
  'data-dragging': '' | undefined
  onKeyDown: (event: ReactKeyboardEvent<HTMLElement>) => void
  onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void
  onPointerMove: (event: ReactPointerEvent<HTMLElement>) => void
  onPointerUp: (event: ReactPointerEvent<HTMLElement>) => void
  onPointerCancel: (event: ReactPointerEvent<HTMLElement>) => void
}

/** Whether the handle sits on the box's right edge, given the direction text runs where it is. */
function onRightEdge(edge: EdgeResizeOptions['edge'], handle: Element) {
  const rtl = getComputedStyle(handle).direction === 'rtl'
  return (edge === 'end') !== rtl
}

/**
 * The resize behaviour of a box with a handle on one of its side edges (SidePanel, Sidebar): a
 * pointer drag and the arrow keys, so the width is never pointer-only. Arrow keys move the handle
 * the way they point, so on a right-edge handle ArrowRight widens the box and on a left-edge one
 * ArrowLeft does; Home and End go to `min` and `max`. Every width it reports is clamped.
 *
 * Controlled when `width` is given (the caller stores what `onWidthChange` reports), otherwise it
 * keeps its own. The caller draws the handle and spreads `handleProps` on it; it still owns the
 * handle's name (aria-label), its look and its place on the edge.
 */
export function useEdgeResize({ edge, controls, width, defaultWidth, min, max, step, onWidthChange }: EdgeResizeOptions) {
  const [internalWidth, setInternalWidth] = useState(() => clampWidth(defaultWidth, min, max))
  const current = clampWidth(width ?? internalWidth, min, max)
  const drag = useRef<{ x: number; width: number; right: boolean } | null>(null)
  const [dragging, setDragging] = useState(false)

  const setWidth = (next: number) => {
    const value = clampWidth(next, min, max)
    if (width === undefined) setInternalWidth(value)
    onWidthChange?.(value)
  }

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    const by = event.shiftKey ? step * 4 : step
    const right = onRightEdge(edge, event.currentTarget)
    const next =
      event.key === 'ArrowLeft' ? current + (right ? -by : by)
      : event.key === 'ArrowRight' ? current + (right ? by : -by)
      : event.key === 'Home' ? min
      : event.key === 'End' ? max
      : null
    if (next === null) return
    event.preventDefault()
    setWidth(next)
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.currentTarget.setPointerCapture?.(event.pointerId)
    drag.current = { x: event.clientX, width: current, right: onRightEdge(edge, event.currentTarget) }
    setDragging(true)
  }
  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!drag.current) return
    const moved = event.clientX - drag.current.x
    setWidth(drag.current.width + (drag.current.right ? moved : -moved))
  }
  const endDrag = (event: ReactPointerEvent<HTMLElement>) => {
    if (!drag.current) return
    drag.current = null
    setDragging(false)
    event.currentTarget.releasePointerCapture?.(event.pointerId)
  }

  const handleProps: EdgeResizeHandleProps = {
    role: 'separator',
    'aria-orientation': 'vertical',
    'aria-controls': controls,
    'aria-valuenow': current,
    'aria-valuemin': min,
    'aria-valuemax': max,
    tabIndex: 0,
    'data-dragging': dragging ? '' : undefined,
    onKeyDown,
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  }

  return { width: current, dragging, handleProps }
}
