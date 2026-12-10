# DataTable

> Rows of records that people read, compare and sort. It's a real HTML table with a caption, column and row headers, and sortable columns. When there's a job to do, each row gets a checkbox.

- **Other names:** Table, Data grid
- Organism. Source: `src/components/organisms/data-table/DataTable.tsx`
- Rendered docs page: `/components/data-table`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Records people read, compare and sort across columns, with optional bulk selection.
- **SHOULD NOT** · A list people scan row by row. Use [ListItem](list-item.md) instead when people scan rows one by one rather than compare columns.
- **SHOULD NOT** · A form in every cell.

### Similar components

- Use [DescriptionList](description-list.md) instead when the fields all belong to one record.
- Use [KanbanBoard](kanban-board.md) instead when the items move through a few named stages and seeing every stage at once is the point.
- Use [Timeline](timeline.md) instead when the rows are the history of one thing, read in order.

## Import

```tsx
import { DataTable, sortRows } from 'src/components/organisms/data-table/DataTable'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `caption` | `string` |  | Required. Names the table and its scroll region. |
| `hideCaption` | `boolean` | `false` | Hides the caption visually. It still names the table and its scroll region for screen readers. |
| `columns` | `DataTableColumn<Row>[]` |  | Required. Each column has key, header, cell, sortValue and numeric. |
| `rows` | `readonly Row[]` |  | Required. |
| `getRowId` | `(row: Row) => string` |  | Required. |
| `rowHeader` | `string` |  | Required. The key of the column that heads each row. |
| `defaultSort` | `DataTableSort` |  | Starts the table sorted. Uncontrolled: the table keeps track of the sort itself after that. |
| `sort` | `DataTableSort` |  | Controlled sort, meaning your code holds the sort and passes it in. Set it together with onSortChange. A header click then only reports the next sort. |
| `onSortChange` | `(sort: DataTableSort) => void` |  | Called with the next sort on every header click, whether sort is controlled or not. |
| `density` | `'default' \| 'compact'` | `'default'` | Compact sets cells in the label type role (13px) on tighter padding, for a table read like a log or a queue. Default cells stay at the body size. |
| `loading` | `boolean` | `false` | The first load. While it is true and rows is empty, placeholder rows stand in for the data, after a 200ms delay so a fast load shows nothing extra. The fade-in plays on the first load only. It does nothing once rows are on screen, so a refresh keeps its rows and never replays it. If the load fails, set it to false and show the error (an Alert, or the error as emptyMessage): never leave it true, or the placeholder shows for good. |
| `emptyMessage` | `ReactNode` | `'Nothing to show.'` | Shown across every column when rows is empty. |
| `selectable` | `boolean` | `false` | Turns on the checkbox column. |
| `rowLabel` | `(row: Row) => string` |  | Required when selectable. Gives each row's checkbox its name. |
| `selected` | `ReadonlySet<string>` |  | Controlled selection (your code holds it), keyed by getRowId. |
| `defaultSelected` | `Iterable<string>` |  | The starting selection when it's uncontrolled (the table holds it). |
| `onSelectedChange` | `(selected: Set<string>) => void` |  | Called with the next selection on every change. |
| `className` | `string` |  | Goes on the table element. |
| `ref` | `Ref<HTMLTableElement>` |  | Points at the table element. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `density`

How tightly the rows are set.

| Value | Meaning | Use when |
|---|---|---|
| `default` (default) | Cells at the body text size, on the everyday padding. | Most tables, where each row is read on its own. |
| `compact` | Cells in the 13px label type role, on tighter padding, so more rows fit on screen. | A table read like a log or a queue, scanned down many rows at once. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `selectable` | Adds a checkbox column, with a select-all box in the header. Needs rowLabel to name each row's checkbox. | People act on several rows at once, such as archiving or exporting a chosen set. |
| `hideCaption` | Hides the caption from sight. It still names the table and its scroll region for screen readers. | A heading right above the table already says what the caption would. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `direction` on `DataTableSort`: Which way the sorted column runs, shown by the glyph in its header and by aria-sort. Equal rows keep their order either way.
  - `ascending`: Lowest first: A to Z, 1 to 10, with "2" before "10" in text.
  - `descending`: Highest first: Z to A, 10 to 1, the reverse of ascending.
- `loading` (boolean): The first load: while rows is empty, placeholder rows stand in for the data after a 200ms delay. Once rows are on screen it does nothing, so a refresh keeps them. Set it back to false when a load fails.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the scroll region around the table first (always a stop, so a table wider than the screen can be scrolled), then through the header: Select all rows when rows are selectable, then each sortable column button, left to right; then each row checkbox, top to bottom. Plain headers and cells are not stops, though a link or button you render in a cell is. |
| `Enter` | On a sort button, sorts the rows by that column, ascending first, and flips the direction on the next press; the new order is announced and focus stays on the button. On a checkbox, nothing happens, as on a native checkbox. |
| `Space` | On a sort button, sorts as Enter does, when the key is released. On a row checkbox, selects or clears that row; on Select all rows, selects every row shown, or clears them all when every one is already selected. The selected count is announced and focus stays on the checkbox. |
| `ArrowLeft` | With the scroll region focused, scrolls the table left when it is wider than the region. Focus stays on the region. |
| `ArrowRight` | With the scroll region focused, scrolls the table right when it is wider than the region. Focus stays on the region. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type SortDirection = 'ascending' | 'descending'
```

```ts
export type DataTableSort = { key: string; direction: SortDirection }
```

```ts
export type DataTableColumn<Row> = {
  key: string
  header: string
  cell: (row: Row) => ReactNode
  /** Present means sortable: the value rows are ordered by. */
  sortValue?: (row: Row) => string | number
  /** Right-aligned, tabular figures. */
  numeric?: boolean
}
```

```ts
/** Pure and stable: equal rows keep their order in both directions. Strings compare with numeric
 *  collation, so "2" sorts before "10". */
export function sortRows<Row>(
  rows: readonly Row[],
  sortValue: ((row: Row) => string | number) | undefined,
  direction: SortDirection
): Row[]
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Sortable

```tsx
type Status = 'In transit' | 'Delivered' | 'Held'

type Shipment = { ref: string; destination: string; weight: number; items: number; status: Status }

const SHIPMENTS: Shipment[] = [
  { ref: 'SHP-201', destination: 'Cluj depot', weight: 8.2, items: 5, status: 'In transit' },
  { ref: 'SHP-202', destination: 'Arad depot', weight: 14.0, items: 12, status: 'Delivered' },
  { ref: 'SHP-203', destination: 'Brasov depot', weight: 3.5, items: 2, status: 'Held' },
  { ref: 'SHP-204', destination: 'Sibiu depot', weight: 22.1, items: 9, status: 'In transit' },
  { ref: 'SHP-205', destination: 'Oradea depot', weight: 6.0, items: 1, status: 'Delivered' },
  { ref: 'SHP-206', destination: 'Timisoara depot', weight: 18.4, items: 15, status: 'Held' },
  { ref: 'SHP-207', destination: 'Iasi depot', weight: 9.9, items: 4, status: 'In transit' },
  { ref: 'SHP-208', destination: 'Constanta depot', weight: 27.3, items: 20, status: 'Delivered' },
]

const STATUS_TONE: Record<Status, 'info' | 'ok' | 'warning'> = {
  'In transit': 'info',
  Delivered: 'ok',
  Held: 'warning',
}

const COLUMNS: DataTableColumn<Shipment>[] = [
  { key: 'ref', header: 'Reference', cell: s => s.ref, sortValue: s => s.ref },
  { key: 'destination', header: 'Destination', cell: s => s.destination },
  { key: 'weight', header: 'Weight (kg)', cell: s => s.weight.toFixed(1), sortValue: s => s.weight, numeric: true },
  { key: 'items', header: 'Items', cell: s => String(s.items), sortValue: s => s.items, numeric: true },
  {
    key: 'status',
    header: 'Status',
    cell: s => (
      <Badge emphasis="solid" tone={STATUS_TONE[s.status]}>
        {s.status}
      </Badge>
    ),
  },
]

<DataTable
  caption="Shipments, sortable"
  columns={COLUMNS}
  rows={SHIPMENTS}
  getRowId={s => s.ref}
  rowHeader="ref"
  defaultSort={{ key: 'ref', direction: 'ascending' }}
/>
```

### Controlled sort: the page, not the table, keeps track of the sort order

```tsx
type Status = 'In transit' | 'Delivered' | 'Held'

type Shipment = { ref: string; destination: string; weight: number; items: number; status: Status }

const SHIPMENTS: Shipment[] = [
  { ref: 'SHP-201', destination: 'Cluj depot', weight: 8.2, items: 5, status: 'In transit' },
  { ref: 'SHP-202', destination: 'Arad depot', weight: 14.0, items: 12, status: 'Delivered' },
  { ref: 'SHP-203', destination: 'Brasov depot', weight: 3.5, items: 2, status: 'Held' },
  { ref: 'SHP-204', destination: 'Sibiu depot', weight: 22.1, items: 9, status: 'In transit' },
  { ref: 'SHP-205', destination: 'Oradea depot', weight: 6.0, items: 1, status: 'Delivered' },
  { ref: 'SHP-206', destination: 'Timisoara depot', weight: 18.4, items: 15, status: 'Held' },
  { ref: 'SHP-207', destination: 'Iasi depot', weight: 9.9, items: 4, status: 'In transit' },
  { ref: 'SHP-208', destination: 'Constanta depot', weight: 27.3, items: 20, status: 'Delivered' },
]

const STATUS_TONE: Record<Status, 'info' | 'ok' | 'warning'> = {
  'In transit': 'info',
  Delivered: 'ok',
  Held: 'warning',
}

const COLUMNS: DataTableColumn<Shipment>[] = [
  { key: 'ref', header: 'Reference', cell: s => s.ref, sortValue: s => s.ref },
  { key: 'destination', header: 'Destination', cell: s => s.destination },
  { key: 'weight', header: 'Weight (kg)', cell: s => s.weight.toFixed(1), sortValue: s => s.weight, numeric: true },
  { key: 'items', header: 'Items', cell: s => String(s.items), sortValue: s => s.items, numeric: true },
  {
    key: 'status',
    header: 'Status',
    cell: s => (
      <Badge emphasis="solid" tone={STATUS_TONE[s.status]}>
        {s.status}
      </Badge>
    ),
  },
]

function ControlledSortExample() {
  const [sort, setSort] = useState<DataTableSort>({ key: 'weight', direction: 'descending' })
  return (
    <DataTable
      caption="Shipments, controlled sort"
      columns={COLUMNS}
      rows={SHIPMENTS}
      getRowId={s => s.ref}
      rowHeader="ref"
      sort={sort}
      onSortChange={setSort}
    />
  )
}

<ControlledSortExample />
```

### With row selection and an action that applies to every selected row

```tsx
type Status = 'In transit' | 'Delivered' | 'Held'

type Shipment = { ref: string; destination: string; weight: number; items: number; status: Status }

const SHIPMENTS: Shipment[] = [
  { ref: 'SHP-201', destination: 'Cluj depot', weight: 8.2, items: 5, status: 'In transit' },
  { ref: 'SHP-202', destination: 'Arad depot', weight: 14.0, items: 12, status: 'Delivered' },
  { ref: 'SHP-203', destination: 'Brasov depot', weight: 3.5, items: 2, status: 'Held' },
  { ref: 'SHP-204', destination: 'Sibiu depot', weight: 22.1, items: 9, status: 'In transit' },
  { ref: 'SHP-205', destination: 'Oradea depot', weight: 6.0, items: 1, status: 'Delivered' },
  { ref: 'SHP-206', destination: 'Timisoara depot', weight: 18.4, items: 15, status: 'Held' },
  { ref: 'SHP-207', destination: 'Iasi depot', weight: 9.9, items: 4, status: 'In transit' },
  { ref: 'SHP-208', destination: 'Constanta depot', weight: 27.3, items: 20, status: 'Delivered' },
]

const STATUS_TONE: Record<Status, 'info' | 'ok' | 'warning'> = {
  'In transit': 'info',
  Delivered: 'ok',
  Held: 'warning',
}

const COLUMNS: DataTableColumn<Shipment>[] = [
  { key: 'ref', header: 'Reference', cell: s => s.ref, sortValue: s => s.ref },
  { key: 'destination', header: 'Destination', cell: s => s.destination },
  { key: 'weight', header: 'Weight (kg)', cell: s => s.weight.toFixed(1), sortValue: s => s.weight, numeric: true },
  { key: 'items', header: 'Items', cell: s => String(s.items), sortValue: s => s.items, numeric: true },
  {
    key: 'status',
    header: 'Status',
    cell: s => (
      <Badge emphasis="solid" tone={STATUS_TONE[s.status]}>
        {s.status}
      </Badge>
    ),
  },
]

function BulkExample() {
  const [rows, setRows] = useState(SHIPMENTS)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const count = selected.size

  const archive = () => {
    if (count === 0) return
    setRows(current => current.filter(row => !selected.has(row.ref)))
    setSelected(new Set())
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <Button variant="secondary" aria-disabled={count === 0 || undefined} onClick={archive} className="self-start">
        {count > 0 ? `Archive ${count} shipment${count === 1 ? '' : 's'}` : 'Archive shipments'}
      </Button>
      <DataTable
        caption="Shipments, selectable"
        columns={COLUMNS}
        rows={rows}
        getRowId={s => s.ref}
        rowHeader="ref"
        selectable
        rowLabel={s => s.ref}
        selected={selected}
        onSelectedChange={setSelected}
      />
    </div>
  )
}

<BulkExample />
```

### With pagination and selection

```tsx
type Status = 'In transit' | 'Delivered' | 'Held'

type Shipment = { ref: string; destination: string; weight: number; items: number; status: Status }

const SHIPMENTS: Shipment[] = [
  { ref: 'SHP-201', destination: 'Cluj depot', weight: 8.2, items: 5, status: 'In transit' },
  { ref: 'SHP-202', destination: 'Arad depot', weight: 14.0, items: 12, status: 'Delivered' },
  { ref: 'SHP-203', destination: 'Brasov depot', weight: 3.5, items: 2, status: 'Held' },
  { ref: 'SHP-204', destination: 'Sibiu depot', weight: 22.1, items: 9, status: 'In transit' },
  { ref: 'SHP-205', destination: 'Oradea depot', weight: 6.0, items: 1, status: 'Delivered' },
  { ref: 'SHP-206', destination: 'Timisoara depot', weight: 18.4, items: 15, status: 'Held' },
  { ref: 'SHP-207', destination: 'Iasi depot', weight: 9.9, items: 4, status: 'In transit' },
  { ref: 'SHP-208', destination: 'Constanta depot', weight: 27.3, items: 20, status: 'Delivered' },
]

const STATUS_TONE: Record<Status, 'info' | 'ok' | 'warning'> = {
  'In transit': 'info',
  Delivered: 'ok',
  Held: 'warning',
}

const COLUMNS: DataTableColumn<Shipment>[] = [
  { key: 'ref', header: 'Reference', cell: s => s.ref, sortValue: s => s.ref },
  { key: 'destination', header: 'Destination', cell: s => s.destination },
  { key: 'weight', header: 'Weight (kg)', cell: s => s.weight.toFixed(1), sortValue: s => s.weight, numeric: true },
  { key: 'items', header: 'Items', cell: s => String(s.items), sortValue: s => s.items, numeric: true },
  {
    key: 'status',
    header: 'Status',
    cell: s => (
      <Badge emphasis="solid" tone={STATUS_TONE[s.status]}>
        {s.status}
      </Badge>
    ),
  },
]

function PagedExample() {
  const [perPage, setPerPage] = useState(4)
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const start = (page - 1) * perPage
  const visible = SHIPMENTS.slice(start, start + perPage)

  return (
    <div className="flex flex-col gap-3 w-full">
      <DataTable
        caption="Shipments, paged"
        columns={COLUMNS}
        rows={visible}
        getRowId={s => s.ref}
        rowHeader="ref"
        selectable
        rowLabel={s => s.ref}
        selected={selected}
        onSelectedChange={setSelected}
      />
      <Pagination
        page={page}
        pageCount={Math.ceil(SHIPMENTS.length / perPage)}
        onPageChange={setPage}
        totalItems={SHIPMENTS.length}
        pageSize={perPage}
        onPageSizeChange={size => {
          setPerPage(size)
          setPage(1)
        }}
        pageSizeOptions={[4, 8, 12]}
        label="Pagination, shipments"
      />
    </div>
  )
}

<PagedExample />
```

### Compact: cells in the label size, for a table read like a log

```tsx
type Status = 'In transit' | 'Delivered' | 'Held'

type Shipment = { ref: string; destination: string; weight: number; items: number; status: Status }

const SHIPMENTS: Shipment[] = [
  { ref: 'SHP-201', destination: 'Cluj depot', weight: 8.2, items: 5, status: 'In transit' },
  { ref: 'SHP-202', destination: 'Arad depot', weight: 14.0, items: 12, status: 'Delivered' },
  { ref: 'SHP-203', destination: 'Brasov depot', weight: 3.5, items: 2, status: 'Held' },
  { ref: 'SHP-204', destination: 'Sibiu depot', weight: 22.1, items: 9, status: 'In transit' },
  { ref: 'SHP-205', destination: 'Oradea depot', weight: 6.0, items: 1, status: 'Delivered' },
  { ref: 'SHP-206', destination: 'Timisoara depot', weight: 18.4, items: 15, status: 'Held' },
  { ref: 'SHP-207', destination: 'Iasi depot', weight: 9.9, items: 4, status: 'In transit' },
  { ref: 'SHP-208', destination: 'Constanta depot', weight: 27.3, items: 20, status: 'Delivered' },
]

const STATUS_TONE: Record<Status, 'info' | 'ok' | 'warning'> = {
  'In transit': 'info',
  Delivered: 'ok',
  Held: 'warning',
}

const COLUMNS: DataTableColumn<Shipment>[] = [
  { key: 'ref', header: 'Reference', cell: s => s.ref, sortValue: s => s.ref },
  { key: 'destination', header: 'Destination', cell: s => s.destination },
  { key: 'weight', header: 'Weight (kg)', cell: s => s.weight.toFixed(1), sortValue: s => s.weight, numeric: true },
  { key: 'items', header: 'Items', cell: s => String(s.items), sortValue: s => s.items, numeric: true },
  {
    key: 'status',
    header: 'Status',
    cell: s => (
      <Badge emphasis="solid" tone={STATUS_TONE[s.status]}>
        {s.status}
      </Badge>
    ),
  },
]

<DataTable
  caption="Shipments"
  hideCaption
  columns={COLUMNS}
  rows={SHIPMENTS}
  getRowId={s => s.ref}
  rowHeader="ref"
  density="compact"
/>
```

### Loading: placeholder rows after 200ms, then the rows fade in (first load only)

```tsx
type Status = 'In transit' | 'Delivered' | 'Held'

type Shipment = { ref: string; destination: string; weight: number; items: number; status: Status }

const SHIPMENTS: Shipment[] = [
  { ref: 'SHP-201', destination: 'Cluj depot', weight: 8.2, items: 5, status: 'In transit' },
  { ref: 'SHP-202', destination: 'Arad depot', weight: 14.0, items: 12, status: 'Delivered' },
  { ref: 'SHP-203', destination: 'Brasov depot', weight: 3.5, items: 2, status: 'Held' },
  { ref: 'SHP-204', destination: 'Sibiu depot', weight: 22.1, items: 9, status: 'In transit' },
  { ref: 'SHP-205', destination: 'Oradea depot', weight: 6.0, items: 1, status: 'Delivered' },
  { ref: 'SHP-206', destination: 'Timisoara depot', weight: 18.4, items: 15, status: 'Held' },
  { ref: 'SHP-207', destination: 'Iasi depot', weight: 9.9, items: 4, status: 'In transit' },
  { ref: 'SHP-208', destination: 'Constanta depot', weight: 27.3, items: 20, status: 'Delivered' },
]

const STATUS_TONE: Record<Status, 'info' | 'ok' | 'warning'> = {
  'In transit': 'info',
  Delivered: 'ok',
  Held: 'warning',
}

const COLUMNS: DataTableColumn<Shipment>[] = [
  { key: 'ref', header: 'Reference', cell: s => s.ref, sortValue: s => s.ref },
  { key: 'destination', header: 'Destination', cell: s => s.destination },
  { key: 'weight', header: 'Weight (kg)', cell: s => s.weight.toFixed(1), sortValue: s => s.weight, numeric: true },
  { key: 'items', header: 'Items', cell: s => String(s.items), sortValue: s => s.items, numeric: true },
  {
    key: 'status',
    header: 'Status',
    cell: s => (
      <Badge emphasis="solid" tone={STATUS_TONE[s.status]}>
        {s.status}
      </Badge>
    ),
  },
]

function LoadingExample() {
  const [rows, setRows] = useState<Shipment[]>([])
  const [loading, setLoading] = useState(true)
  const [loadCount, setLoadCount] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const load = () => {
    clearTimeout(timer.current)
    setRows([])
    setLoading(true)
    setLoadCount(count => count + 1)
    timer.current = setTimeout(() => {
      setRows(SHIPMENTS.slice(0, 5))
      setLoading(false)
    }, 1200)
  }
  useEffect(() => {
    load()
    return () => clearTimeout(timer.current)
  }, [])
  return (
    <div className="flex flex-col gap-3">
      <div>
        <Button variant="secondary" size="sm" onClick={load}>
          Load again
        </Button>
      </div>
      <DataTable key={loadCount} caption="Shipments" hideCaption columns={COLUMNS} rows={rows} loading={loading} getRowId={s => s.ref} rowHeader="ref" />
    </div>
  )
}

<LoadingExample />
```

### A failed load: loading is false and the error shows, never a placeholder that stays

```tsx
type Status = 'In transit' | 'Delivered' | 'Held'

type Shipment = { ref: string; destination: string; weight: number; items: number; status: Status }

const STATUS_TONE: Record<Status, 'info' | 'ok' | 'warning'> = {
  'In transit': 'info',
  Delivered: 'ok',
  Held: 'warning',
}

const COLUMNS: DataTableColumn<Shipment>[] = [
  { key: 'ref', header: 'Reference', cell: s => s.ref, sortValue: s => s.ref },
  { key: 'destination', header: 'Destination', cell: s => s.destination },
  { key: 'weight', header: 'Weight (kg)', cell: s => s.weight.toFixed(1), sortValue: s => s.weight, numeric: true },
  { key: 'items', header: 'Items', cell: s => String(s.items), sortValue: s => s.items, numeric: true },
  {
    key: 'status',
    header: 'Status',
    cell: s => (
      <Badge emphasis="solid" tone={STATUS_TONE[s.status]}>
        {s.status}
      </Badge>
    ),
  },
]

<DataTable
  caption="Shipments"
  hideCaption
  columns={COLUMNS}
  rows={[]}
  loading={false}
  getRowId={s => s.ref}
  rowHeader="ref"
  emptyMessage={
    <Alert tone="hostile" title="Could not load shipments" live>
      Check the connection and try again.
    </Alert>
  }
/>
```

### Empty

```tsx
type Status = 'In transit' | 'Delivered' | 'Held'

type Shipment = { ref: string; destination: string; weight: number; items: number; status: Status }

const STATUS_TONE: Record<Status, 'info' | 'ok' | 'warning'> = {
  'In transit': 'info',
  Delivered: 'ok',
  Held: 'warning',
}

const COLUMNS: DataTableColumn<Shipment>[] = [
  { key: 'ref', header: 'Reference', cell: s => s.ref, sortValue: s => s.ref },
  { key: 'destination', header: 'Destination', cell: s => s.destination },
  { key: 'weight', header: 'Weight (kg)', cell: s => s.weight.toFixed(1), sortValue: s => s.weight, numeric: true },
  { key: 'items', header: 'Items', cell: s => String(s.items), sortValue: s => s.items, numeric: true },
  {
    key: 'status',
    header: 'Status',
    cell: s => (
      <Badge emphasis="solid" tone={STATUS_TONE[s.status]}>
        {s.status}
      </Badge>
    ),
  },
]

<DataTable caption="Returns" columns={COLUMNS} rows={[]} getRowId={s => s.ref} rowHeader="ref" emptyMessage="No returns yet." />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Keep a bulk action's button a tab stop (a place the Tab key lands) while nothing is selected, and mark it `aria-disabled` so screen readers say it is unavailable. (data-table#bulk-action-tab-stop)
- **MUST** · Set `loading` to false on a failed load and show the error. (data-table#failed-load-ends-loading)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "States" line: the table's region needs its error state, which a load stuck on `loading` never shows).
- **SHOULD** · Right-align numbers and mark their column as `numeric`. (data-table#right-align-numbers)
- **SHOULD** · Say how many rows there are near the table, and put `Pagination` below it. (data-table#row-count-and-pagination)
- **SHOULD** · Pass `loading` for the first load only, and keep showing the rows you have on a refresh. (data-table#loading-first-load-only)
- **SHOULD** · Give the table a new `key` when a different dataset loads in the same place (another project, another filter), because only a new instance shows the placeholder and the fade-in again. (data-table#new-key-for-new-dataset)
- **MAY** · Page or filter the rows freely, because select-all acts on the rows shown and keeps what was selected elsewhere, and the count says how many selected rows are out of view. (data-table#page-and-filter-freely)
- **SHOULD NOT** · Make every column sortable, when only the ones people compare need sorting. (data-table#no-sort-everything)
- **SHOULD NOT** · Tint selected or hovered rows, because the checkbox and the count already say it. (data-table#no-row-tint)
- **SHOULD NOT** · Put a form in every cell, because that is a different component. (data-table#no-form-in-cells)

## Anatomy

- **Caption**: Names the table and its scroll region. You can hide it visually and it still works for screen readers.
- **Scroll region**: It can take keyboard focus, so a wide table scrolls from the keyboard.
- **Column header**: A sort button when the column sorts. The sorted column carries aria-sort, an ARIA (Accessible Rich Internet Applications) attribute that tells screen readers which way it's sorted.
- **Row header**: The cell from the rowHeader column. It names its row.
- **Selection**: A checkbox per row, one to select all, and a count above the table. Selected rows don't get a tint.
- **Empty**: One cell that spans every column.
- **Loading**: Five placeholder rows in a SkeletonGroup labelled Loading rows. They appear 200ms into the load and stay at least 300ms, and the rows then fade in once.
