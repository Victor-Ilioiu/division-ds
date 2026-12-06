import { useEffect, useId, useState, type CSSProperties, type ReactNode, type Ref } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../../lib/cn'
import { useValueSwitch } from '../../../lib/use-value-switch'
import { useEdgeResize } from '../../../lib/edge-resize'
import { renderAnchor, type LinkRenderProps } from '../../../lib/render-link'
import { Badge, type BadgeProps } from '../../atoms/badge/Badge'
import { IconButton } from '../../atoms/icon-button/IconButton'
import { MeterBar, type MeterBarProps } from '../../molecules/meter-row/MeterRow'

export type SidebarItem = {
  label: string
  href: string
  /** An icon, drawn aria-hidden; the label carries the meaning. */
  icon?: ReactNode
  current?: boolean
  /** A number shown at the end of the item and read as part of its name ("Orders 12"). */
  count?: number
  /** A solid Badge after the label and before the count: "2" in the warning tone for two tasks
   *  waiting in review. It never truncates; the label does. Its words join the link's name after a
   *  comma: `label` when given ("Spring restock, 2 in review"), else `text` ("Spring restock, 2"). */
  badge?: SidebarItemBadge
  /** A secondary line of context in text.secondary at the micro size, such as the project a
   *  pinned task belongs to. It sits on the label's line when both fit and drops under the label
   *  when they do not, so the row grows to two lines; either way it truncates on its own and the
   *  count and badge stay at the row's end. It describes the link (aria-describedby) and is not
   *  part of its name. Keep it to a few words. */
  description?: string
  /** A 2px bar under the item (the MeterRow bar), inset to the item's padding. */
  bar?: Omit<MeterBarProps, 'className'>
  /** Pages under this one (a project's tasks), indented one level and folded by a chevron button
   *  beside the link, named "<label> items", with aria-expanded. One level only: a child's
   *  own children are not drawn. */
  children?: SidebarItem[]
  /** Whether the children start shown. Ignored when a child is current: the item then starts open,
   *  and opens again if the current page moves into it later. @default false */
  defaultOpen?: boolean
  /** A small icon button at the right of the row (a ghost size="sm" IconButton: "New task in
   *  Spring restock"). It is a sibling of the link, never inside it, and shows on hover and while
   *  anything in the row has focus; it stays in the tab order the whole time. A sibling row without
   *  one keeps that width free, so the counts line up: keep it to one sm icon button. */
  action?: ReactNode
}

export type SidebarItemBadge = {
  /** What the badge shows: a short number or word. */
  text: string
  /** A status tone, as Badge's: 'warning' for something waiting on the reader. */
  tone: NonNullable<BadgeProps['tone']>
  /** How a screen reader says it, when the text alone would not make sense: "2 in review" for "2". */
  label?: string
}

export type SidebarGroup = {
  /** Also the React key for this group; unique within a Sidebar. */
  title: string
  /** Drawn before the title, aria-hidden; the title alone names the group. */
  icon?: ReactNode
  items: SidebarItem[]
  /** @default true */
  collapsible?: boolean
  /** Ignored when the group holds the current item, which always starts open. @default true */
  defaultOpen?: boolean
  /** Drawn at the far right of the title row: a small icon button, e.g. a ghost size="sm" Button
   *  with a Plus icon and aria-label="New project". It sits beside the fold toggle, never inside it,
   *  so pressing it does not open or close the group. The title truncates before it is pushed out. */
  action?: ReactNode
  /** Drawn under the items, inside the group, lined up with the items' left edge and padding: an
   *  "Add project" button. Hidden (and unreachable by Tab) while the group is folded. */
  footer?: ReactNode
  /** Right-aligned data before the chevron ("2/2"). Read as part of the toggle's name. */
  count?: string
  /** Called when the reader folds or unfolds the group. */
  onOpenChange?: (open: boolean) => void
  /** Controls the fold from outside, for a page that opens one group and folds the rest (for
   *  example to reveal an item picked elsewhere). Pair it with onOpenChange. Unset, the group keeps
   *  its own state. */
  open?: boolean
}

export type SidebarProps = {
  /** Required: the nav landmark's name. */
  label: string
  groups: SidebarGroup[]
  /** Above the groups: a product name, a workspace switcher. */
  header?: ReactNode
  /** Pinned below the groups when the Sidebar is given a height (h-full in a column layout): the
   *  signed-in account, a help link. */
  footer?: ReactNode
  renderLink?: (props: LinkRenderProps) => ReactNode
  /** The width in pixels. With onWidthChange, the width the resize handle starts from and reports
   *  against; alone, a fixed width. Clamped to minWidth and maxWidth. Unset, the Sidebar fills
   *  its column (or the width a className gives it). */
  width?: number
  /** Turns on the resize handle on the inline-end edge, and is called with each new width from a
   *  drag or the keyboard. Store it (and pass it back as width) to remember the width. */
  onWidthChange?: (width: number) => void
  /** @default 200 */
  minWidth?: number
  /** @default 400 */
  maxWidth?: number
  /** The resize handle's name. @default 'Resize sidebar' */
  resizeLabel?: string
  /** The nav's id. The resize handle's `aria-controls` names it; one is generated when you give none. */
  id?: string
  className?: string
  ref?: Ref<HTMLElement>
}

/** The resize bounds, the width a resizable Sidebar starts at when none is given, and the arrow
 *  key step (Shift moves four steps). */
export const SIDEBAR_WIDTH = { default: 256, min: 200, max: 400, step: 16 } as const

/**
 * Contrast rows, by exact name. Titles and resting items: "text.secondary on surface.base", and "alert body
 * and ghost dismiss (text.secondary) on surface.raised (over surface.base)" inside a docs Example.
 * Hovered items: "hover wash text (text.primary) on accent.signal.wash over surface.base" and "hover
 * wash text (text.primary) on accent.signal.wash over surface.raised (over surface.base)". Current
 * item: "text.primary on surface.selected" (and a description on it, "text.secondary on surface.selected"), and its 2px inline-start bar "accent.signal.indicator bar
 * on surface.selected". A badge is solid, so its own "accent.<tone>.ink on accent.<tone>.fill" holds
 * on every row background. Focus: "focus.ring on surface.base" and "focus ring (focus.ring) on
 * surface.raised (over surface.base)"; the resize handle's ring is inset, so it lands on whatever
 * the row paints there, the worst being "focus.ring on surface.selected". The border is the strong
 * hairline, decorative: the region is named by its nav landmark.
 * Titles are text.secondary, not text.label: text.label measures 4.00:1 on surface.raised in dark.
 */
const RING = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]'
const ITEM = cn('relative flex items-center gap-3 w-full min-h-9 px-3 font-body text-sm transition-control', RING)
const ITEM_REST =
  'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-accent-signal-wash)]'
// NavRail's selected look: a neutral surface with a 2px orange bar on the inline-start edge. Orange
// never fills a current item.
const ITEM_CURRENT = 'font-semibold bg-[var(--color-surface-selected)] text-[var(--color-text-primary)]'
const INDICATOR = 'pointer-events-none absolute inset-y-0 start-0 w-0.5 bg-[var(--color-accent-signal-indicator)]'
const TITLE = 'font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-secondary)]'
// Opacity, not hidden or visibility: the action stays in the tab order, and shows the moment focus
// lands anywhere in its row. Tailwind's hover variants only apply where the device can hover, so a
// touch screen, which never would, shows it all the time.
const ROW_ACTION = cn(
  'shrink-0 flex items-center opacity-0 transition-opacity [transition-duration:var(--duration-fast)] motion-reduce:transition-none',
  'group-hover/row:opacity-100 group-focus-within/row:opacity-100 [@media(hover:none)]:opacity-100'
)
// An empty slot the width of a ghost sm IconButton: the toggle, and the action an item is meant to
// carry. A row without one keeps the slot when a sibling has one, so the counts form one column.
const SLOT = 'shrink-0 w-[var(--component-control-height-sm)]'
// The easing and reduced-motion half of the fold, shared by a group's list and an item's children.
const FOLD = '[transition-timing-function:var(--ease-snap)] motion-reduce:transition-none'

// The staggered reveal's per-item delay, capped so a group with many items never feels sluggish
// to open, whatever consumes this component: 40ms/item up to 5 items, 200ms of total stagger.
// 40ms/5 steps is the closer match to this codebase's only other index-based stagger precedent,
// the Spinner conveyor's 50ms block step in motion.css, and reads more clearly as a cascade than
// a smaller step over more items did. The last item then lands at 200ms (its delay) + 120ms
// (--duration-fast, its own fade/slide) = 320ms, which is this system's own --duration-slow
// rather than an arbitrary number -- a deliberate finishing point, not one that trails off past
// every named duration the rest of the system uses.
const STAGGER_STEP_MS = 40
const STAGGER_CAP = 5

const holdsCurrentChild = (item: SidebarItem) => item.children?.some(child => child.current) ?? false
// By href, so an item's fold state follows it when a dynamic list reorders. Hrefs repeat ('#'
// placeholders, two entries for one route), so each repeat in a list takes the count of earlier
// ones as a suffix: '#::0', '#::1'.
const itemKeys = (items: SidebarItem[]) => {
  const seen = new Map<string, number>()
  return items.map(item => {
    const n = seen.get(item.href) ?? 0
    seen.set(item.href, n + 1)
    return `${item.href}::${n}`
  })
}

function Entry({
  item,
  renderLink,
  nested = false,
  toggleSlot = false,
  actionSlot = false,
}: {
  item: SidebarItem
  renderLink: (props: LinkRenderProps) => ReactNode
  nested?: boolean
  /** A sibling folds: without a toggle of its own, the row keeps an empty slot of the toggle's
   *  width. Never set on a child, which cannot fold. */
  toggleSlot?: boolean
  /** A sibling has an action: without one of its own, the row keeps an empty slot of its width. */
  actionSlot?: boolean
}) {
  const listId = `${useId()}-children`
  const descriptionId = `${useId()}-description`
  // One level only: a child's own children are ignored.
  const children = nested ? [] : (item.children ?? [])
  const foldable = children.length > 0
  const holdsCurrent = foldable && holdsCurrentChild(item)
  const [open, setOpen] = useState(holdsCurrent || (item.defaultOpen ?? false))
  // The same transition-only re-open as a group's, below.
  useEffect(() => {
    if (holdsCurrent) setOpen(true)
  }, [holdsCurrent])
  const inRow = foldable || item.action !== undefined || toggleSlot || actionSlot
  const childActions = children.some(child => child.action !== undefined)
  const childKeys = itemKeys(children)
  const badge = item.badge
  const description = item.description
  // A changed count or badge switches in (M5 steps, keyed so each change plays), and so does one
  // that appears on an item that had none; a first render or a refresh with the same value does not.
  const countSwitch = useValueSwitch(item.count)
  const badgeSwitch = useValueSwitch(badge?.text)

  // Without a description the label stands alone. With one, both sit in a wrapping row: the
  // description follows the label on its line while the two fit, and wraps under it when they
  // do not, so the row decides its own height as it is resized. Each truncates within its line.
  const labelNode = (
    <span aria-hidden={badge ? 'true' : undefined} className={cn('min-w-0 truncate', description !== undefined && 'max-w-full')}>
      {item.label}
    </span>
  )
  const text =
    description !== undefined ? (
      <span className="min-w-0 flex flex-wrap items-baseline gap-x-2">
        {labelNode}
        <span id={descriptionId} aria-hidden="true" className="min-w-0 max-w-full truncate text-micro font-normal text-[var(--color-text-secondary)]">
          {description}
        </span>
      </span>
    ) : (
      labelNode
    )

  const link = renderLink({
    href: item.href,
    className: cn(ITEM, item.current ? ITEM_CURRENT : ITEM_REST, inRow && 'flex-1 min-w-0', description !== undefined && 'py-1'),
    'aria-current': item.current ? 'page' : undefined,
    'aria-describedby': description !== undefined ? descriptionId : undefined,
    children: (
      <>
        {item.current ? <span aria-hidden="true" data-selected-indicator="" className={INDICATOR} /> : null}
        {item.icon ? (
          <span aria-hidden="true" className="shrink-0 [&>svg]:w-4 [&>svg]:h-4">
            {item.icon}
          </span>
        ) : null}
        {badge ? (
          // The label and the badge are drawn aria-hidden and spoken once, whole, from the sr-only
          // span: a browser can insert a space between flex children when it builds a name from
          // content, which would read "Spring restock , 2". The badge takes the free space before
          // it (ml-auto), so badges and counts line up at the row's end.
          <>
            {text}
            <Badge
              key={badgeSwitch.key}
              aria-hidden="true"
              data-sidebar-badge=""
              tone={badge.tone}
              emphasis="solid"
              className={cn('ml-auto', badgeSwitch.className)}
            >
              {badge.text}
            </Badge>
            <span className="sr-only">{`${item.label}, ${badge.label ?? badge.text}`}</span>
          </>
        ) : (
          text
        )}
        {item.count !== undefined ? (
          <>
            {/* A real space, so the name reads "Orders 12", not "Orders12". */}{' '}
            <span key={countSwitch.key} className={cn('shrink-0 font-data text-micro', !badge && 'ml-auto', countSwitch.className)}>
              {item.count}
            </span>
          </>
        ) : null}
      </>
    ),
  })

  return (
    <>
      {inRow ? (
        // The link, the action and the toggle are siblings: no interactive element nests inside
        // another, and the row's fill (hover, current) stays on the link alone.
        <div className="group/row flex items-center gap-1 min-w-0">
          {link}
          {item.action !== undefined ? (
            <div className={ROW_ACTION}>{item.action}</div>
          ) : actionSlot ? (
            <span data-action-spacer="" aria-hidden="true" className={SLOT} />
          ) : null}
          {foldable ? (
            <IconButton
              label={`${item.label} items`}
              variant="ghost"
              size="sm"
              aria-expanded={open}
              aria-controls={listId}
              onClick={() => setOpen(!open)}
            >
              <ChevronDown
                aria-hidden="true"
                className={cn('transition-transform motion-reduce:transition-none', !open && '-rotate-90')}
              />
            </IconButton>
          ) : toggleSlot ? (
            <span data-toggle-spacer="" aria-hidden="true" className={SLOT} />
          ) : null}
        </div>
      ) : (
        link
      )}
      {item.bar ? <MeterBar {...item.bar} className="mx-3 w-auto" /> : null}
      {foldable ? (
        // The group's fold, one level down (see the long note in Section). -mx-1 and the list's p-1
        // give each child's focus ring the same 4px the group's list gives its items; pl-8 then
        // indents the children 28px, so a child without an icon lines up with the label of a parent
        // that has one.
        <div
          inert={!open}
          className={cn(
            'grid min-w-0 grid-cols-[minmax(0,1fr)] transition-[grid-template-rows]',
            open ? '[transition-duration:var(--duration-base)] grid-rows-[1fr]' : '[transition-duration:var(--duration-fast)] grid-rows-[0fr]',
            FOLD
          )}
        >
          <div className="overflow-clip min-h-0 min-w-0 -mx-1">
            <ul id={listId} role="list" className="flex flex-col gap-1 list-none p-1 pl-8 min-w-0">
              {children.map((child, index) => (
                <li key={childKeys[index]} className="min-w-0">
                  <Entry item={child} renderLink={renderLink} nested actionSlot={childActions} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  )
}

function Section({ group, renderLink }: { group: SidebarGroup; renderLink: (props: LinkRenderProps) => ReactNode }) {
  const id = useId()
  const titleId = `${id}-title`
  const listId = `${id}-list`
  const collapsible = group.collapsible ?? true
  const holdsCurrent = group.items.some(item => item.current || holdsCurrentChild(item))
  const anyFolds = group.items.some(item => (item.children?.length ?? 0) > 0)
  const anyActions = group.items.some(item => item.action !== undefined)
  const keys = itemKeys(group.items)
  const [ownOpen, setOpen] = useState(holdsCurrent || (group.defaultOpen ?? true))
  const open = group.open ?? ownOpen
  // Re-opens the group the moment holdsCurrent turns true (e.g. a router navigation moves the
  // current page into a group that was collapsed), without forcing it open on every render — a
  // reader who deliberately collapses a group that already holds the current page keeps it
  // collapsed across unrelated re-renders, since the dependency only fires on a real transition.
  useEffect(() => {
    if (holdsCurrent) setOpen(true)
  }, [holdsCurrent])
  const expanded = !collapsible || open
  // The icon sits in the title's own flex row at the chevron's 14px, so the two read as a pair
  // bracketing the label, and inherits the title's colour (and its hover shift) via currentColor.
  const heading = (
    <span className="flex items-center gap-2 min-w-0">
      {group.icon ? (
        <span aria-hidden="true" className="shrink-0 [&>svg]:w-3.5 [&>svg]:h-3.5">
          {group.icon}
        </span>
      ) : null}
      <span className="truncate">{group.title}</span>
    </span>
  )

  const title = collapsible ? (
        <button
          type="button"
          id={titleId}
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => {
            const next = !open
            setOpen(next)
            group.onOpenChange?.(next)
          }}
          className={cn(
            TITLE,
            'flex w-full items-center justify-between min-h-6 px-3 cursor-pointer hover:text-[var(--color-text-primary)]',
            // With an action beside it, the toggle shrinks first, so the title truncates rather than
            // pushing the action off the row.
            group.action ? 'flex-1 min-w-0' : undefined,
            RING
          )}
        >
          {heading}
          {group.count !== undefined ? (
            <span className="ml-auto mr-2 shrink-0 font-data text-micro normal-case tracking-normal">{group.count}</span>
          ) : null}
          <ChevronDown
            aria-hidden="true"
            className={cn('w-3.5 h-3.5 shrink-0 transition-transform motion-reduce:transition-none', !open && '-rotate-90')}
          />
        </button>
      ) : (
        <p id={titleId} className={cn(TITLE, 'px-3', group.count !== undefined && 'flex items-center', group.action ? 'flex-1 min-w-0' : undefined)}>
          {heading}
          {group.count !== undefined ? (
            <span className="ml-auto shrink-0 font-data text-micro normal-case tracking-normal">{group.count}</span>
          ) : null}
        </p>
      )

  return (
    <div className="flex flex-col gap-2 min-w-0">
      {group.action ? (
        // The toggle and the action are siblings in one row: no interactive element nests inside
        // another, and a click on the action never reaches the toggle's onClick.
        <div className="flex items-center gap-1">
          {title}
          <div className="shrink-0 flex items-center">{group.action}</div>
        </div>
      ) : (
        title
      )}
      {/* inert sits on this wrapper, not the ul itself, so the list stays reachable by name from a
          jsdom/Testing Library role query the same way it did under the old `hidden` attribute:
          dom-accessibility-api's accname computation (step 2A) only checks the node it was asked
          to name, never an ancestor, so a directly-inert ul with aria-labelledby risks the same
          empty-name-before-labelledby-runs hazard `hidden` would have hit there. A real browser
          drops an inert subtree from the accessibility tree the same way regardless of which
          element in it carries the attribute, so this placement costs nothing there either.

          inert (not hidden) is what makes the height transition below possible: unlike hidden, it
          does not force display:none, so the grid-rows animation can still paint while the group
          is inert on close, and toggles in the same render as `expanded` -- immediately, not
          delayed to match the animation -- so a collapsed group's items are unreachable by Tab
          exactly when they are today, and an expanding group's items become reachable the instant
          it starts opening, not when the animation finishes.

          The CSS grid-rows technique (0fr collapsed, 1fr expanded, on this `grid` wrapper) animates
          to the list's real height with no JS measuring, which a max-height transition can't do
          without either guessing a ceiling or measuring in an effect. The child holding the ul
          carries overflow-clip and min-h-0, so content never spills past the 0fr row while it's
          collapsing -- overflow-clip, not overflow-hidden: `hidden` is still a scroll container,
          so a Tab landing on an item before the row finishes growing scrolled that container to
          reveal it, then snapped back as the height kept animating, a visible jump. `clip` isn't a
          scroll container at all, so it can't be scrolled into, while clipping identically. p-1 on
          the ul leaves room for each item's outside ring inside a sidebar that scrolls.

          The wrapper's own transition-duration switches with `expanded` too: --duration-base while
          opening (a graceful reveal; the staggered items keep landing past it anyway), but
          --duration-fast while closing, matching the items' own close-fade duration exactly so the
          box and the (already-uniform, unstaggered) fade-out finish on the same frame -- without
          this, the box kept shrinking for another ~60ms after every item had already faded to
          nothing, a visible empty band collapsing on its own. */}
      <div
        inert={!expanded}
        className={cn(
          'grid min-w-0 grid-cols-[minmax(0,1fr)] transition-[grid-template-rows]',
          expanded ? '[transition-duration:var(--duration-base)]' : '[transition-duration:var(--duration-fast)]',
          FOLD,
          expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className="overflow-clip min-h-0 min-w-0">
          <ul id={listId} role="list" aria-labelledby={titleId} className="flex flex-col gap-1 list-none p-1 min-w-0">
            {group.items.map((item, index) => (
              <li
                key={keys[index]}
                className={cn(
                  'min-w-0',
                  // `translate`, not `transform`: Tailwind's translate-y-* utilities set the CSS
                  // `translate` property (a separate property from `transform` since CSS
                  // Transforms Level 2), so transitioning `transform` here animated nothing --
                  // `translate` jumped from its start value to its end value on the very first
                  // frame, with `transform` computing to `none` the whole time.
                  'transition-[opacity,translate] [transition-duration:var(--duration-fast)]',
                  '[transition-timing-function:var(--ease-snap)] motion-reduce:transition-none',
                  expanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
                )}
                // Staggered on open only; each item's delay grows with its index, capped at
                // STAGGER_CAP. On close every item drops back to a 0ms delay, so they fade out
                // uniformly, together. Under prefers-reduced-motion the delay is still computed
                // and set here -- CSS-only, matching the rest of this file's motion-reduce
                // convention -- but has no visible effect once motion-reduce:transition-none above
                // zeroes transition-property: a transition-delay on a property that isn't
                // transitioning never fires, the same relationship control.css and motion.css
                // already document for their own rules.
                style={{ transitionDelay: expanded ? `${Math.min(index, STAGGER_CAP) * STAGGER_STEP_MS}ms` : '0ms' }}
              >
                <Entry item={item} renderLink={renderLink} toggleSlot={anyFolds} actionSlot={anyActions} />
              </li>
            ))}
          </ul>
          {/* Same p-1 inset as the ul, so a ghost Button's px-3 lines up with each item's px-3. */}
          {group.footer ? <div className="p-1 pt-0">{group.footer}</div> : null}
        </div>
      </div>
    </div>
  )
}

/**
 * The navigation down the side of an app. It draws a strong hairline on its inline-end edge, so it
 * stays separate from the main content on any page background.
 *
 * With onWidthChange it can be resized: a handle on that edge (`useEdgeResize`, shared with
 * SidePanel) is a vertical separator with the width as its value, dragged with a pointer or moved
 * with the arrow keys. The handle is drawn inside the Sidebar's own box, in an 8px lane of end
 * padding kept free for it, so a parent that scrolls or clips never clips it, it never makes a
 * sideways scrollbar, and it never covers a row's or a group's action; its focus ring is inset for
 * the same reason. Scroll a tall Sidebar from a parent, not with overflow on the Sidebar itself: the
 * handle is positioned in the nav, and would scroll away with the items.
 */
export function Sidebar({
  label,
  groups,
  header,
  footer,
  renderLink = renderAnchor,
  width,
  onWidthChange,
  minWidth = SIDEBAR_WIDTH.min,
  maxWidth = SIDEBAR_WIDTH.max,
  resizeLabel = 'Resize sidebar',
  id,
  className,
  ref,
}: SidebarProps) {
  const generatedId = useId()
  const navId = id ?? generatedId
  const resizable = onWidthChange !== undefined
  const sized = resizable || width !== undefined
  const { width: current, dragging, handleProps } = useEdgeResize({
    edge: 'end',
    controls: navId,
    width,
    defaultWidth: SIDEBAR_WIDTH.default,
    min: minWidth,
    max: maxWidth,
    step: SIDEBAR_WIDTH.step,
    onWidthChange,
  })
  const style: CSSProperties | undefined = sized ? { width: current } : undefined

  return (
    <nav
      ref={ref}
      id={navId}
      aria-label={label}
      style={style}
      className={cn(
        'flex flex-col gap-6 w-full min-w-0 border-e border-[var(--color-border-hairline-strong)]',
        sized && 'relative shrink-0 max-w-full',
        // The handle's lane: the content ends where the 8px handle begins, so no row action, fold
        // toggle or group action sits under it. A className with more end padding replaces this.
        resizable && 'pe-2',
        dragging && 'select-none',
        className
      )}
    >
      {header}
      {groups.map(group => (
        <Section key={group.title} group={group} renderLink={renderLink} />
      ))}
      {footer ? <div className="mt-auto">{footer}</div> : null}
      {resizable ? (
        // 8px wide, inside the nav's edge, over the nav's own pe-2 lane and nothing else. The line
        // is drawn over the border, signal while hovered, focused or dragged.
        <div
          {...handleProps}
          aria-label={resizeLabel}
          aria-valuetext={`${current} pixels wide`}
          className={cn(
            'group absolute inset-y-0 end-0 z-10 w-2 cursor-col-resize touch-none',
            'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]'
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'absolute inset-y-0 -end-px w-0.5 bg-transparent transition-colors duration-[var(--duration-fast)] motion-reduce:transition-none',
              'group-hover:bg-[var(--color-accent-signal-indicator)] group-focus-visible:bg-[var(--color-accent-signal-indicator)] group-data-[dragging]:bg-[var(--color-accent-signal-indicator)]'
            )}
          />
        </div>
      ) : null}
    </nav>
  )
}
