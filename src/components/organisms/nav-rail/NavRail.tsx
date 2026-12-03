import { isValidElement, type ReactNode, type Ref } from 'react'
import { cn } from '../../../lib/cn'
import { renderAnchor, type LinkRenderProps } from '../../../lib/render-link'
import { Tooltip } from '../../atoms/tooltip/Tooltip'

export type NavRailItem = {
  /** The React key; unique within the rail. */
  id: string
  /** Drawn under the icon, cut short with an ellipsis when it does not fit; the tooltip shows it whole. */
  label: string
  /** Drawn aria-hidden; the label carries the meaning. */
  icon: ReactNode
  /** A link… */
  href?: string
  /** …or a button (exactly one of the two). With href set, onSelect is ignored. */
  onSelect?: () => void
  current?: boolean
  /** A badge on the icon, capped at "99+"; read as "<label>, <count>" with the real number. Hidden at 0. */
  count?: number
  /** A small signal dot when there is no number, read as "<label>, new". Ignored while a count shows. */
  dot?: boolean
}

export type NavRailProps = {
  /** Required: the nav landmark's name. */
  label: string
  items: NavRailItem[]
  /** Pinned to the bottom of the rail when the rail has a height (h-full in a row layout): settings, help. */
  footerItems?: NavRailItem[]
  /** Above the items: a product mark, a workspace avatar. */
  header?: ReactNode
  renderLink?: (props: LinkRenderProps) => ReactNode
  className?: string
  ref?: Ref<HTMLElement>
}

/** Past this the badge reads "99+". The accessible name still says the real number (as IconButton). */
const COUNT_CAP = 99

/**
 * Contrast rows, the same as Sidebar's items. Resting items: "text.secondary on surface.base".
 * Hovered: "hover wash text (text.primary) on accent.signal.wash over surface.base". Current:
 * "accent.signal.indicator-ink on accent.signal.indicator". The badge is IconButton's: accent.signal.ink
 * on accent.signal.fill, ringed in surface.base so it stays separate from a current item's fill.
 */
const RING = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]'
// 56px wide inside the 64px rail: the list's p-1 leaves exactly the ring's 4px (2px offset + 2px
// outline) on each side, so the ring is never clipped. No side padding: the label gets all 56px.
const ITEM = cn(
  'flex flex-col items-center justify-center gap-1 w-14 min-h-12 px-0 py-1.5 cursor-pointer transition-control',
  RING
)
const ITEM_REST =
  'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-accent-signal-wash)]'
const ITEM_CURRENT = 'font-semibold bg-[var(--color-accent-signal-indicator)] text-[var(--color-accent-signal-indicator-ink)]'
// The uppercase mono label exception to the 14px floor. Tracking is far tighter than a group
// title's 0.16em so eight characters ("SETTINGS", 6.6px advance + 0.22px tracking each, about 55px)
// fit in 56px; anything longer ends in an ellipsis.
const LABEL = 'block max-w-full truncate font-mono text-[11px] font-semibold uppercase leading-[14px] tracking-[0.02em]'
const LIST = 'flex flex-col items-center gap-1 list-none m-0 p-1'

function spokenName(item: NavRailItem, showCount: boolean, showDot: boolean) {
  if (showCount) return `${item.label}, ${item.count}`
  if (showDot) return `${item.label}, new`
  return item.label
}

function RailItem({ item, renderLink }: { item: NavRailItem; renderLink: (props: LinkRenderProps) => ReactNode }) {
  const showCount = item.count !== undefined && item.count > 0
  const showDot = !showCount && Boolean(item.dot)
  const className = cn(ITEM, item.current ? ITEM_CURRENT : ITEM_REST)
  const ariaCurrent = item.current ? ('page' as const) : undefined
  const children = (
    <>
      <span className="relative flex items-center justify-center">
        <span aria-hidden="true" className="flex [&>svg]:w-5 [&>svg]:h-5">
          {item.icon}
        </span>
        {showCount ? (
          // aria-hidden: the name already carries the number. The 2px ring of the page colour keeps
          // the badge legible over a current item's fill. Square, like every shape but the avatar.
          // Anchored by its left edge just past the icon's centre, so "99+" grows to the right and
          // leaves most of the icon showing; at 16px tall it still ends inside the 64px rail.
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute -top-1.5 left-2.5',
              'inline-flex items-center justify-center h-4 min-w-4 px-[3px]',
              'font-mono text-[11px] font-semibold leading-none tabular-nums',
              'bg-[var(--color-accent-signal-fill)] text-[var(--color-accent-signal-ink)]',
              'shadow-[0_0_0_2px_var(--color-surface-base)]'
            )}
          >
            {item.count! > COUNT_CAP ? `${COUNT_CAP}+` : item.count}
          </span>
        ) : null}
        {showDot ? (
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute -top-0.5 -right-1 w-2 h-2',
              'bg-[var(--color-accent-signal-indicator)] shadow-[0_0_0_2px_var(--color-surface-base)]'
            )}
          />
        ) : null}
      </span>
      {/* The visible label is hidden from the name and the whole name is spoken once from the
          sr-only span: a browser inserts spaces between block-level children when it builds a name
          from content, which would read "Work , 3". */}
      <span aria-hidden="true" className={LABEL}>
        {item.label}
      </span>
      <span className="sr-only">{spokenName(item, showCount, showDot)}</span>
    </>
  )

  const control =
    item.href !== undefined ? (
      renderLink({ href: item.href, className, 'aria-current': ariaCurrent, children })
    ) : (
      <button type="button" onClick={item.onSelect} aria-current={ariaCurrent} className={className}>
        {children}
      </button>
    )

  // Tooltip's trigger is asChild, so it needs a single element; a renderLink that returns anything
  // else still renders, just without the tooltip.
  return (
    <li className="flex">
      {isValidElement(control) ? (
        <Tooltip content={item.label} side="right">
          {control}
        </Tooltip>
      ) : (
        control
      )}
    </li>
  )
}

/**
 * A 64px-wide bar of app-wide sections, each an icon over a short label, on the far left of an app
 * shell. Picking one usually swaps the Sidebar beside it. Tab order is plain (every item is a tab
 * stop, top to bottom); there is no roving tabindex. Requires the root TooltipProvider.
 */
export function NavRail({ label, items, footerItems, header, renderLink = renderAnchor, className, ref }: NavRailProps) {
  return (
    <nav ref={ref} aria-label={label} className={cn('flex flex-col items-center gap-3 w-16 shrink-0 py-2', className)}>
      {header}
      <ul role="list" className={LIST}>
        {items.map(item => (
          <RailItem key={item.id} item={item} renderLink={renderLink} />
        ))}
      </ul>
      {footerItems && footerItems.length > 0 ? (
        <ul role="list" className={cn(LIST, 'mt-auto')}>
          {footerItems.map(item => (
            <RailItem key={item.id} item={item} renderLink={renderLink} />
          ))}
        </ul>
      ) : null}
    </nav>
  )
}
