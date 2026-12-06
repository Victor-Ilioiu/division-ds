import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { X } from 'lucide-react'
import { cn } from '../../../lib/cn'
import { useEdgeResize } from '../../../lib/edge-resize'
import { useMergedRefs } from '../../../lib/refs'
import { IconButton } from '../../atoms'

/**
 * A docked, non-modal side panel: the standard side sheet of Material 3, where Sheet is the modal
 * one. It sits beside the content in the page's own layout and pushes it aside, so the page stays
 * visible, scrollable and usable while the panel is open. That is the difference that matters: an
 * item opened from a board or a list can be read and edited while the board is still in view, and
 * another item can be opened from the board without closing anything first.
 *
 * Non-modal means no scrim, no focus trap and no portal. Focus moves to the panel's heading when it
 * opens, Escape inside the panel closes it, and closing returns focus to whatever opened it, when
 * focus was still in the panel.
 *
 * The leading edge is a resize handle: a vertical `separator` with a value, dragged with a pointer
 * or moved with the arrow keys, so the width is never pointer-only (`useEdgeResize`, shared with
 * Sidebar).
 *
 * Past a floor it stops pushing: `minPageWidth` is what the panel's parent row keeps for its other
 * children. When `width` would leave the row's other children less than that, the panel's own
 * box in the row stays `parentWidth - minPageWidth` wide (never under `minWidth`) and its surface
 * keeps growing to the full `width`, anchored to the inline end, over the page: a cast shadow on
 * its start edge, no scrim, and the visible part of the page stays interactive. The row is
 * measured with a ResizeObserver, so the floor follows the window, a sidebar drag and a collapse.
 * The row's own width must not depend on its children's widths (a `flex-1` or block row, not a
 * shrink-to-fit one), or the measurement would feed back into itself. While it overlaps, the row
 * carries `--side-panel-overlap`: the pixels of the page the surface covers, which a horizontal
 * scroller in the row's other children pads its end by. The aside resets it to 0px for its own
 * content.
 *
 * Below the md breakpoint (768px) there is no room to dock, so it covers the screen instead,
 * edge to edge, like a full-screen Dialog.
 *
 * Contrast: the panel paints surface.base, so the title reuses "text.primary on surface.base", the
 * eyebrow, description and close glyph "text.secondary on surface.base", and focus rings "focus.ring
 * on surface.base". The handle's line at rest is the hairline (decorative, the separator's value is
 * announced); hovered, dragged or focused it is accent.signal.indicator, the board's own
 * drop-indicator colour.
 */

export const SIDE_PANEL_WIDTH = { default: 560, min: 360, max: 960, step: 32 } as const

export type SidePanelProps = Omit<HTMLAttributes<HTMLElement>, 'title' | 'aria-labelledby' | 'aria-describedby'> & {
  /** Whether the panel is shown. Closed, it renders nothing. */
  open: boolean
  /** Called with false by the close button and by Escape inside the panel. */
  onOpenChange: (open: boolean) => void
  /** Required. The visible heading (an h2), and the panel's accessible name. */
  title: string
  /** A short line above the title: an item's key, its type, its column. */
  eyebrow?: ReactNode
  /** Shown under the title, and the panel's accessible description. */
  description?: string
  /** Controls in the header, before the close button: Run, an overflow menu. */
  actions?: ReactNode
  /** Pinned under the body, outside the scroll: the Save or Create buttons of a form. */
  footer?: ReactNode
  /** The width in pixels, when your code controls it. Pass it with onWidthChange. */
  width?: number
  /** @default 560 */
  defaultWidth?: number
  /** @default 360 */
  minWidth?: number
  /** @default 960 */
  maxWidth?: number
  /** Called as the width changes, from a drag or the keyboard. Store it to remember the width. */
  onWidthChange?: (width: number) => void
  /** The pixels the panel's parent row keeps for its other children. Past it the panel keeps
   *  growing over the page instead of squeezing it. Unset, the panel always pushes the page. */
  minPageWidth?: number
  /** @default 'Resize panel' */
  resizeLabel?: string
  /** @default 'Close' */
  closeLabel?: string
  /** @default true */
  closeOnEscape?: boolean
  /** The h2 by default. Pick the level that carries on the page's outline. */
  headingLevel?: 2 | 3
  ref?: Ref<HTMLElement>
  'aria-labelledby'?: never
  'aria-describedby'?: never
}

/** The content width of `element`'s parent, kept live with a ResizeObserver, or null until it is
 *  measured (and always null while `enabled` is false, when nothing is observed). */
function useParentWidth(element: { current: HTMLElement | null }, enabled: boolean) {
  const [parentWidth, setParentWidth] = useState<number | null>(null)
  useLayoutEffect(() => {
    const parent = element.current?.parentElement
    if (!enabled || !parent || typeof ResizeObserver === 'undefined') {
      setParentWidth(null)
      return
    }
    // Read once before paint so the first frame is already right; the observer then keeps it so.
    const style = getComputedStyle(parent)
    const first = parent.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0)
    if (first > 0) setParentWidth(Math.round(first))
    const observer = new ResizeObserver(entries => {
      const entry = entries[entries.length - 1]
      if (entry) setParentWidth(Math.round(entry.contentRect.width))
    })
    observer.observe(parent)
    return () => observer.disconnect()
  }, [element, enabled])
  return enabled ? parentWidth : null
}

export function SidePanel({ open, ...props }: SidePanelProps) {
  if (!open) return null
  return <OpenPanel {...props} />
}

/** The mounted panel. A separate component so the opener is recorded once per open, in a layout
 *  effect that runs before anything inside can take focus, and handed back on unmount. */
function OpenPanel({
  onOpenChange,
  title,
  eyebrow,
  description,
  actions,
  footer,
  width,
  defaultWidth = SIDE_PANEL_WIDTH.default,
  minWidth = SIDE_PANEL_WIDTH.min,
  maxWidth = SIDE_PANEL_WIDTH.max,
  onWidthChange,
  minPageWidth,
  resizeLabel = 'Resize panel',
  closeLabel = 'Close',
  closeOnEscape = true,
  headingLevel = 2,
  className,
  style,
  children,
  onKeyDown,
  ref,
  id,
  ...rest
}: Omit<SidePanelProps, 'open'>) {
  const generatedId = useId()
  const panelId = id ?? generatedId
  const titleId = useId()
  const descriptionId = useId()
  const panel = useRef<HTMLElement | null>(null)
  const heading = useRef<HTMLHeadingElement | null>(null)
  const setRefs = useMergedRefs<HTMLElement>(panel, ref)
  // The handle is on the panel's leading edge, so ArrowLeft and a drag to the left widen it.
  const { width: current, dragging, handleProps } = useEdgeResize({
    edge: 'start',
    controls: panelId,
    width,
    defaultWidth,
    min: minWidth,
    max: maxWidth,
    step: SIDE_PANEL_WIDTH.step,
    onWidthChange,
  })

  // The panel's box in the row: what the page can spare, within [minWidth, width]. The row's width
  // never depends on this box (it is a flex or block row filling its own container), so setting it
  // cannot change what was measured and the two settle in one step. The surface paints at the full
  // width, but never wider than the row, and overlaps whenever it is wider than its box.
  const parentWidth = useParentWidth(panel, minPageWidth !== undefined)
  const flow =
    minPageWidth !== undefined && parentWidth !== null
      ? Math.max(minWidth, Math.min(current, parentWidth - minPageWidth))
      : current
  const paint = parentWidth !== null && minPageWidth !== undefined ? Math.min(current, parentWidth) : current
  const overlapping = paint > flow
  const overlap = overlapping ? paint - flow : 0

  // The page keeps its layout width while the surface covers its last `overlap` pixels, and no
  // scroll position would bring that strip out from under the panel. The parent row gets the figure
  // as --side-panel-overlap, before paint, so a scroller in the page can pad its end by it (the
  // KanbanBoard track and the DataTable region do) and its last column or focused item can scroll
  // clear of the panel.
  useLayoutEffect(() => {
    const row = panel.current?.parentElement
    if (!row) return
    row.style.setProperty('--side-panel-overlap', `${overlap}px`)
    return () => {
      row.style.removeProperty('--side-panel-overlap')
    }
  }, [overlap])

  // Record the opener before focus moves, and give it back on close, but only when focus is still
  // in the panel (or nowhere): a click on another card that swaps the panel's content keeps focus
  // on that card.
  useLayoutEffect(() => {
    const active = document.activeElement
    const opener = active instanceof HTMLElement && active !== document.body ? active : null
    if (!panel.current?.contains(document.activeElement)) heading.current?.focus({ preventScroll: true })
    const node = panel.current
    return () => {
      const now = document.activeElement
      const inside = now === null || now === document.body || Boolean(node?.contains(now))
      if (inside && opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  const onPanelKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.key !== 'Escape' || !closeOnEscape) return
    // React events bubble through portals: an Escape that closes a Select's listbox or a menu
    // opened from inside the panel is that overlay's, not the panel's.
    if (!(event.target instanceof Node) || !panel.current?.contains(event.target)) return
    if ((event.nativeEvent as KeyboardEvent).isComposing) return
    event.preventDefault()
    onOpenChange(false)
  }

  const Heading = headingLevel === 3 ? 'h3' : 'h2'

  return (
    <aside
      {...rest}
      id={panelId}
      ref={setRefs}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      data-state="open"
      data-overlapping={overlapping ? '' : undefined}
      onKeyDown={onPanelKeyDown}
      // --side-panel-overlap is set on the row for the row's other children; reset here so a board
      // or table inside the panel does not inherit it and pad by what the panel covers outside it.
      style={{ ...style, '--side-panel-width': `${paint}px`, '--side-panel-flow': `${flow}px`, '--side-panel-overlap': '0px' } as CSSProperties}
      className={cn(
        // Phone: the whole screen, over the page. md and up: docked beside the content, full height
        // of its row, sticky so it stays in view while the page scrolls. Its box is the in-flow
        // width; the surface inside it is what paints.
        'group/panel fixed inset-0 z-40 flex flex-col bg-[var(--color-surface-base)] anim-snap-in',
        'md:inset-auto md:z-auto md:shrink-0 md:w-[var(--side-panel-flow)] md:max-w-full md:bg-transparent',
        'md:sticky md:top-0 md:self-start md:h-dvh',
        // Over the page it must clear positioned page content (a sticky table header is z-10) and
        // stay under the site header (z-30), a Sheet (z-40) and every dialog, menu and toast (z-50).
        'md:data-[overlapping]:z-20',
        dragging && 'select-none',
        className
      )}
    >
      <div
        data-part="surface"
        className={cn(
          'absolute inset-0 flex flex-col bg-[var(--color-surface-base)]',
          'md:start-auto md:end-0 md:w-full md:border-s md:border-[var(--color-border-hairline-strong)]',
          // Over the page: the full width, with a shadow cast onto it from the
          // start edge (--color-surface-scrim is the one dark token, and a shadow is not a scrim).
          'md:group-data-[overlapping]/panel:w-[var(--side-panel-width)]',
          'md:group-data-[overlapping]/panel:shadow-[-12px_0_24px_-8px_var(--color-surface-scrim)]',
          'md:group-data-[overlapping]/panel:rtl:shadow-[12px_0_24px_-8px_var(--color-surface-scrim)]'
        )}
      >
        <div
          {...handleProps}
          aria-label={resizeLabel}
          aria-valuetext={`${current} pixels wide`}
          className={cn(
            'group absolute inset-y-0 -start-1.5 z-10 hidden w-3 cursor-col-resize touch-none md:block',
            'focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--color-focus-ring)]'
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-transparent transition-colors duration-[var(--duration-fast)] motion-reduce:transition-none',
              'group-hover:bg-[var(--color-accent-signal-indicator)] group-focus-visible:bg-[var(--color-accent-signal-indicator)] group-data-[dragging]:bg-[var(--color-accent-signal-indicator)]'
            )}
          />
        </div>
        <header className="flex flex-col gap-2 border-b border-[var(--color-border-hairline)] px-5 py-4 sm:px-6">
          {/* Row one: the eyebrow (or an empty spacer that keeps the actions at the end) and the
              controls. The eyebrow stays on one line and yields to the controls, ending in an
              ellipsis on a narrow screen rather than breaking mid-word. Row two is the heading,
              alone, so a long title never shares its line. */}
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1 truncate font-data text-sm text-[var(--color-text-secondary)]">{eyebrow}</div>
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
              {actions}
              <IconButton label={closeLabel} variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
                <X aria-hidden="true" className="h-4 w-4" />
              </IconButton>
            </div>
          </div>
          <Heading
            ref={heading}
            id={titleId}
            tabIndex={-1}
            className="min-w-0 font-display text-xl font-semibold leading-snug text-[var(--color-text-primary)] break-words outline-none"
          >
            {title}
          </Heading>
          {description ? (
            <p id={descriptionId} className="font-body text-sm text-[var(--color-text-secondary)]">
              {description}
            </p>
          ) : null}
        </header>
        {/* The scroll container. min-h-0 lets it shrink below its content so it scrolls instead of
            stretching the panel; the header and footer stay put. */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 font-body text-sm text-[var(--color-text-body)] sm:px-6">
          {children}
        </div>
        {footer ? (
          <div className="flex flex-wrap justify-end gap-3 border-t border-[var(--color-border-hairline)] px-5 py-4 sm:px-6">
            {footer}
          </div>
        ) : null}
      </div>
    </aside>
  )
}
