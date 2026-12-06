import { useEffect, useId, useMemo, useState, type ReactNode, type Ref } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import { cn } from '../../../lib/cn'
import { useDelayedLoading } from '../../../lib/use-delayed-loading'
import { Checkbox, Skeleton, SkeletonGroup } from '../../atoms'

export type SortDirection = 'ascending' | 'descending'
export type DataTableSort = { key: string; direction: SortDirection }
export type DataTableDensity = 'default' | 'compact'

export type DataTableColumn<Row> = {
  key: string
  header: string
  cell: (row: Row) => ReactNode
  /** Present means sortable: the value rows are ordered by. */
  sortValue?: (row: Row) => string | number
  /** Right-aligned, tabular figures. */
  numeric?: boolean
}

type DataTableBaseProps<Row> = {
  /** Required: names the table and its scroll region. */
  caption: string
  /** Hides the caption visually; it still names both. @default false */
  hideCaption?: boolean
  columns: DataTableColumn<Row>[]
  rows: readonly Row[]
  getRowId: (row: Row) => string
  /** The key of the column whose cell heads each row. */
  rowHeader: string
  defaultSort?: DataTableSort
  /** Controlled sort. When set, the table no longer holds its own sort state -- toggling a
   *  header only calls `onSortChange`, the same controlled/uncontrolled split `selected`/
   *  `defaultSelected` already draw. Undefined (the default) keeps the table's own state, seeded
   *  from `defaultSort`. */
  sort?: DataTableSort
  /** Called with the next sort on every header click. Required to make `sort` do anything;
   *  without it a controlled table would render a header button that never changes what it says. */
  onSortChange?: (sort: DataTableSort) => void
  /** `compact` sets cells in the `label` type role (13px) on tighter padding, for a table read like
   *  a log or a queue. @default 'default' */
  density?: DataTableDensity
  /** The first load: while true and `rows` is empty, five placeholder rows stand in for the data.
   *  They show only after 200ms (a fast load never flashes them) and stay at least 300ms, then the
   *  rows fade in, on the first load only. With rows already on screen it does nothing, so a refresh
   *  keeps its rows and never replays the entrance. When the load fails, set it to false and show
   *  the error (an Alert, or `emptyMessage`); left true, the placeholder never goes away.
   *  @default false */
  loading?: boolean
  /** @default 'Nothing to show.' */
  emptyMessage?: ReactNode
  className?: string
  ref?: Ref<HTMLTableElement>
}

type DataTableSelectionProps<Row> =
  | { selectable?: false }
  | {
      selectable: true
      /** Names each row's checkbox: "Select {rowLabel(row)}". */
      rowLabel: (row: Row) => string
      selected?: ReadonlySet<string>
      defaultSelected?: Iterable<string>
      onSelectedChange?: (selected: Set<string>) => void
    }

export type DataTableProps<Row> = DataTableBaseProps<Row> & DataTableSelectionProps<Row>

/** Pure and stable: equal rows keep their order in both directions. Strings compare with numeric
 *  collation, so "2" sorts before "10". */
export function sortRows<Row>(
  rows: readonly Row[],
  sortValue: ((row: Row) => string | number) | undefined,
  direction: SortDirection
): Row[] {
  if (!sortValue) return [...rows]
  const factor = direction === 'ascending' ? 1 : -1
  return [...rows].sort((a, b) => {
    const x = sortValue(a)
    const y = sortValue(b)
    const order =
      typeof x === 'number' && typeof y === 'number'
        ? x - y
        : String(x).localeCompare(String(y), undefined, { numeric: true, sensitivity: 'base' })
    return order * factor
  })
}

/**
 * Contrast rows, by exact name. Header text: "text.secondary on surface.base" and "alert body and ghost
 * dismiss (text.secondary) on surface.raised (over surface.base)". Cells and row headers: "text.primary
 * on surface.base" and "text.primary on surface.raised (over surface.base)". The unsorted glyph, a
 * graphic: "text.muted on surface.base" and "text.muted on surface.raised (over surface.base)".
 * Checkboxes: "selection control border on control fill", "rating empty star (border.selection) on
 * surface.raised (over surface.base)", "checked/on fill (accent.signal.fill) on surface.base" and
 * "rating filled star (accent.signal.fill) on surface.raised (over surface.base)". Focus: "focus.ring
 * on surface.base" and "focus ring (focus.ring) on surface.raised (over surface.base)". No row is ever
 * tinted: on the signal wash a checked box and the ring measure under 3:1 in light theme.
 */
const RING = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]'
const HEADER_CELL =
  'px-3 py-2 text-left align-bottom font-mono text-micro font-semibold uppercase tracking-[0.12em] text-[var(--color-text-secondary)]'
// Middle, not top: a row mixing a line of text with a 32px button (an Acknowledge column) reads
// as uneven top-aligned (the 2026-10-20 outside test).
const CELL = 'px-3 text-left align-middle text-[var(--color-text-body)]'
// The row header names its row, so it stays text.primary while the cells beside it read at rest.
const ROW_HEADER_CELL = 'px-3 text-left align-middle font-semibold text-[var(--color-text-primary)]'
// Compact moves the cells to the `label` role (13px, the dense-data size) on 6px rows. The
// selection checkbox cell follows the same padding so a selectable row is not taller than its text.
// `pad` is the cell's vertical padding and `bar` the height of a placeholder bar, which is the
// density's line height (text-sm 20px, text-label 18px): a placeholder row is then exactly as tall
// as the row that replaces it, so the swap does not move the page.
const DENSITY = {
  default: { pad: 'py-2.5', type: '', check: 'py-2', bar: 'h-5' },
  compact: { pad: 'py-1.5', type: 'text-label', check: 'py-1.5', bar: 'h-[18px]' },
} as const
const PLACEHOLDER_ROWS = 5
// The arrival class stays this long: 4 gaps of 40ms (rows past the fifth share the fifth's delay,
// see .anim-list-in) plus the 160ms fade, rounded up. After it, a row a refresh adds does not fade.
const ARRIVAL_MS = 400

function SortGlyph({ direction }: { direction?: SortDirection }) {
  const Glyph = direction === 'ascending' ? ArrowUp : direction === 'descending' ? ArrowDown : ArrowUpDown
  return (
    <Glyph
      aria-hidden="true"
      className={cn('w-3.5 h-3.5 shrink-0', direction ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]')}
    />
  )
}

export function DataTable<Row>(props: DataTableProps<Row>) {
  const {
    caption,
    hideCaption = false,
    columns,
    rows,
    getRowId,
    rowHeader,
    defaultSort,
    density = 'default',
    loading = false,
    emptyMessage = 'Nothing to show.',
    className,
    ref,
  } = props
  const selection = props.selectable ? props : undefined
  const id = useId()
  const captionId = `${id}-caption`

  const [internalSort, setInternalSort] = useState<DataTableSort | undefined>(defaultSort)
  const sort = props.sort ?? internalSort
  const [internalSelected, setInternalSelected] = useState<Set<string>>(
    () => new Set(selection?.defaultSelected ?? [])
  )
  const selected = selection?.selected ?? internalSelected

  const sortColumn = columns.find(column => column.key === sort?.key)
  // A defaultSort naming a column with no sortValue must not announce or mark a sort that never
  // happens: aria-sort and the "Sorted by" status are derived only when the sorted column is
  // actually sortable.
  const activeSort =
    sortColumn?.sortValue && sort ? { column: sortColumn, direction: sort.direction } : undefined
  const sorted = useMemo(
    () => sortRows(rows, sortColumn?.sortValue, sort?.direction ?? 'ascending'),
    [rows, sortColumn, sort]
  )

  const ids = rows.map(getRowId)
  const shown = new Set(ids)
  const selectedCount = ids.filter(rowId => selected.has(rowId)).length
  const allState: boolean | 'indeterminate' =
    selectedCount === 0 ? false : selectedCount === ids.length ? true : 'indeterminate'
  // Selected rows that are not among the rows given: another page, or filtered out.
  const notShown = [...selected].filter(rowId => !shown.has(rowId)).length

  const setSelected = (next: Set<string>) => {
    if (selection?.selected === undefined) setInternalSelected(next)
    selection?.onSelectedChange?.(next)
  }
  const toggleRow = (rowId: string, on: boolean) => {
    const next = new Set(selected)
    if (on) next.add(rowId)
    else next.delete(rowId)
    setSelected(next)
  }
  // Acts on the rows shown and keeps every other selection: with paging or filtering, `rows` is
  // only part of the data, and replacing the set would silently drop what was chosen elsewhere.
  const toggleAll = () => {
    const next = new Set(selected)
    for (const rowId of ids) {
      if (allState === true) next.delete(rowId)
      else next.add(rowId)
    }
    setSelected(next)
  }
  const toggleSort = (key: string) => {
    const next: DataTableSort =
      sort?.key === key
        ? { key, direction: sort.direction === 'ascending' ? 'descending' : 'ascending' }
        : { key, direction: 'ascending' }
    if (props.sort === undefined) setInternalSort(next)
    props.onSortChange?.(next)
  }

  const columnCount = columns.length + (selection ? 1 : 0)
  const dense = DENSITY[density]

  // The first load. `awaiting` is the loading flag while there is nothing to show; the placeholder
  // follows it with a delay and a minimum, so it can outlast `awaiting` by a few hundred ms.
  const awaiting = loading && rows.length === 0
  const placeholder = useDelayedLoading(awaiting)
  const contentVisible = !placeholder && !awaiting
  // Set during render, like the sort and selection state, so the first frame of content already
  // knows it is an arrival. A table that mounts with its rows never waited, so it never animates.
  const [waited, setWaited] = useState(false)
  if (awaiting && !waited) setWaited(true)
  const [played, setPlayed] = useState(false)
  const arriving = waited && !played && contentVisible && rows.length > 0
  useEffect(() => {
    if (!waited || played || !contentVisible) return
    if (rows.length === 0) {
      setPlayed(true) // Loaded empty: nothing arrived, and a later fill is not a first load.
      return
    }
    const timer = setTimeout(() => setPlayed(true), ARRIVAL_MS)
    return () => clearTimeout(timer)
  }, [waited, played, contentVisible, rows.length])

  return (
    <div className="flex flex-col gap-3">
      {selection ? (
        <p role="status" className="min-h-4 font-mono text-xs text-[var(--color-text-secondary)]">
          {selected.size === 0
            ? ''
            : notShown > 0
              ? `${selected.size} selected, ${notShown} not shown`
              : `${selected.size} selected`}
        </p>
      ) : null}
      <p role="status" className="sr-only">
        {activeSort ? `Sorted by ${activeSort.column.header}, ${activeSort.direction}` : ''}
      </p>
      {/* Focusable and named, so a keyboard user can scroll a table wider than the screen. Its end
          pads by --side-panel-overlap, the part of the page an overlapping SidePanel covers, so the
          last column can scroll clear of the panel. */}
      <div
        role="region"
        aria-labelledby={captionId}
        tabIndex={0}
        className={cn(
          '@container overflow-x-auto overflow-y-hidden pe-[var(--side-panel-overlap,0px)] scroll-pe-[var(--side-panel-overlap,0px)]',
          RING
        )}
      >
        {/* Inside the region, so its zero-height box adds no flex gap. The group's words reach a screen
            reader while the placeholder rows, which are table rows and so cannot sit inside a <div>
            group, stay aria-hidden in the table. */}
        {placeholder ? <SkeletonGroup label="Loading rows">{null}</SkeletonGroup> : null}
        <table ref={ref} className={cn('w-full border-collapse font-body text-sm', className)}>
          <caption
            id={captionId}
            className={cn(
              'pb-3 text-left font-display font-semibold text-base text-[var(--color-text-primary)]',
              hideCaption && 'sr-only'
            )}
          >
            {caption}
          </caption>
          <thead>
            <tr className="border-b border-[var(--color-border-hairline-strong)]">
              {selection ? (
                <th scope="col" className="w-10 px-3 py-2 align-bottom">
                  <Checkbox aria-label="Select all rows" checked={allState} onCheckedChange={toggleAll} />
                </th>
              ) : null}
              {columns.map(column => {
                const direction = activeSort?.column.key === column.key ? activeSort.direction : undefined
                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={direction}
                    className={cn(HEADER_CELL, column.numeric && 'text-right')}
                  >
                    {column.sortValue ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(column.key)}
                        className={cn(
                          'inline-flex items-center gap-1.5 min-h-6 uppercase tracking-[0.12em] hover:text-[var(--color-text-primary)]',
                          RING
                        )}
                      >
                        {column.header}
                        <SortGlyph direction={direction} />
                      </button>
                    ) : (
                      // Same min-h-6/items-center box as the sort button above, so a plain
                      // header's text sits at the same baseline as a sortable one instead of a
                      // few px lower -- the button's height (not its content) is what align-bottom
                      // on the <th> is measuring against.
                      <span className="inline-flex items-center min-h-6">{column.header}</span>
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody className={arriving ? 'anim-list-in' : undefined}>
            {placeholder ? (
              Array.from({ length: PLACEHOLDER_ROWS }, (_, i) => (
                <tr key={i} data-skeleton-row="" aria-hidden="true" className="border-b border-[var(--color-border-hairline)]">
                  {selection ? (
                    <td className={cn('w-10 px-3 align-middle', dense.check)}>
                      <Skeleton shape="block" className="h-5 min-h-0 w-5" />
                    </td>
                  ) : null}
                  {columns.map(column => (
                    <td key={column.key} className={cn(CELL, dense.pad)}>
                      <Skeleton shape="block" className={cn('min-h-0 min-w-10', dense.bar, column.numeric && 'ml-auto w-2/3')} />
                    </td>
                  ))}
                </tr>
              ))
            ) : !contentVisible ? null : sorted.length === 0 ? (
              <tr>
                <td colSpan={columnCount} className="p-0 text-[var(--color-text-secondary)]">
                  {/* As wide as the visible region (the region is the container), and stuck to its
                      left edge: on a phone the table scrolls sideways, and a message centred across
                      the full table width was cut off with its button off-screen (the 2026-10-20
                      outside test). */}
                  <div className="sticky left-0 w-[100cqw] px-3 py-8 text-center">{emptyMessage}</div>
                </td>
              </tr>
            ) : (
              sorted.map(row => {
                const rowId = getRowId(row)
                return (
                  <tr key={rowId} className="border-b border-[var(--color-border-hairline)]">
                    {selection ? (
                      <td className={cn('w-10 px-3 align-middle', dense.check)}>
                        <Checkbox
                          aria-label={`Select ${selection.rowLabel(row)}`}
                          checked={selected.has(rowId)}
                          onCheckedChange={value => toggleRow(rowId, value === true)}
                        />
                      </td>
                    ) : null}
                    {columns.map(column => {
                      const align = column.numeric ? 'text-right font-data' : undefined
                      return column.key === rowHeader ? (
                        <th key={column.key} scope="row" className={cn(ROW_HEADER_CELL, dense.pad, dense.type, align)}>
                          {column.cell(row)}
                        </th>
                      ) : (
                        <td key={column.key} className={cn(CELL, dense.pad, dense.type, align)}>
                          {column.cell(row)}
                        </td>
                      )
                    })}
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
