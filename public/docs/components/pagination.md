# Pagination

> Moves through a long list one page at a time. The current page takes the neutral selected look, a selected surface with a 2px signal underline. Where there are too many pages to fit, a gap stands in for the run that's hidden.

- **Other names:** Pager
- Molecule. Source: `src/components/molecules/pagination/Pagination.tsx`
- Rendered docs page: `/components/pagination`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Moving through a long list or table one page at a time.
- **SHOULD NOT** · Steps in a form. Use [Stepper](stepper.md) instead when the pages are steps of a flow, not slices of one list.
- **SHOULD NOT** · A list with fewer than two pages, where nothing is rendered at all.

## Import

```tsx
import { Pagination, paginationRange } from 'src/components/molecules/pagination/Pagination'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `page` | `number` |  | Counts from 1. A number outside the range is pulled back into it. |
| `pageCount` | `number` |  | Below 1, nothing renders. |
| `onPageChange` | `(page: number) => void` |  | It's never called with the page you're already on. |
| `variant` | `'numbered' \| 'compact' \| 'select'` | `'numbered'` | What sits between Previous and Next: the page buttons, a 'Page 3 of 20' readout (which screen readers announce politely, without interrupting, when it changes), or a page Select. Only use 'select' up to a few dozen pages. |
| `siblings` | `number` | `1` | How many pages show on each side of the current page, for 'numbered'. |
| `showFirstLast` | `boolean` | `false` | Adds First page and Last page icon buttons at the ends. Like Previous and Next, they go aria-disabled at the first and last page. |
| `showLabels` | `boolean` | `false` | Shows Previous and Next as text buttons ('Previous', 'Next') with their chevrons, instead of icons alone. |
| `showJump` | `boolean` | `false` | Adds a 'Go to page' field. Enter or Go jumps there, and a number past either end goes to that end. |
| `totalItems` | `number` |  | Together with pageSize, it shows the range on view ('21–40 of 400') at the start and lays the control out as a table footer. |
| `pageSize` | `number` |  | Items per page, used for the range text and the rows-per-page Select. |
| `onPageSizeChange` | `(pageSize: number) => void` |  | Together with pageSize, it shows a rows-per-page Select. When it fires, reset page to 1: the old page may not exist any more. |
| `pageSizeOptions` | `number[]` | `[10, 20, 50, 100]` | The rows-per-page choices. |
| `label` | `string` | `'Pagination'` | The name of the nav landmark (a region screen readers can jump to). |
| `className` | `string` |  | Added to the nav element. |
| `ref` | `Ref<HTMLElement>` |  | Passed through to the nav DOM node (the element in the page). |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `variant`

What sits between Previous and Next. First and Last, labels, the jump field and the table footer work with all three.

| Value | Meaning | Use when |
|---|---|---|
| `numbered` (default) | A button for each page near the current one, plus the first and last, with a gap for each hidden run. | There is room across, and people may want to skip several pages at once. |
| `compact` | A "Page 3 of 20" readout, which screen readers announce politely when it changes. | Space is tight, such as a card or a phone layout. |
| `select` | A page Select between "Page" and "of 20", listing every page. | Up to a few dozen pages, where picking from a list is quicker than stepping. Not for hundreds. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `showFirstLast` | Adds First page and Last page icon buttons at the ends, aria-disabled at the first and last page. | There are many pages and people often go back to the start or straight to the end. |
| `showLabels` | Shows Previous and Next as text buttons with their chevrons, instead of icons alone. | There is room across, and the words Previous and Next read more plainly than chevrons alone. |
| `showJump` | Adds a "Go to page" number field and a Go button. A number past either end goes to that end. | The list runs to hundreds of pages, and people know the page they want. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through the controls in page order: the Rows per page select, First, Previous, each page button (or the Page select), Next, Last, then the Go to page field and its Go button, each only when shown. The gaps (…) and the range text are skipped. At the first or last page, Previous, Next, First and Last stay stops but do nothing, so focus never falls out of the control. The two selects open with the Select keys. |
| `Enter` | On First, Previous, a page button, Next or Last, shows that page as the key goes down; focus stays on the button you pressed, and on a page button it is now the current page. The current page, and Previous or Next at an end, do nothing. In the Go to page field, goes to the page typed (past either end, to that end) and empties the field; focus stays in the field. The Go button does the same, and keeps focus. |
| `Space` | On First, Previous, a page button, Next or Last, shows that page when the key is released, with the same result as Enter; focus stays on the button. On the Go button it goes to the typed page. In the Go to page field, Space types nothing: the field keeps digits only. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
/** Pure. 1-based. Always includes page 1, the last page, the current page and `siblings` pages
 *  either side of it. A gap stands for two or more hidden pages; a single hidden page is shown
 *  instead, because a gap that hides one number costs the same space as the number. */
export function paginationRange(page: number, pageCount: number, siblings = 1): (number | 'gap')[]
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Few pages

```tsx
<Pagination page={2} pageCount={5} onPageChange={() => {}} label="Pagination, few pages" />
```

### Many pages

```tsx
function ManyPagesExample() {
  const [page, setPage] = useState(1)
  const perPage = 20
  const total = 400
  const from = (page - 1) * perPage + 1
  const to = Math.min(page * perPage, total)

  return (
    <div>
      <Pagination page={page} pageCount={20} onPageChange={setPage} label="Pagination, many pages" />
      <p className="font-mono text-xs text-[var(--color-text-muted)] mt-3">
        Showing {from} to {to} of {total} depots
      </p>
    </div>
  )
}

<ManyPagesExample />
```

### Wider context: two page numbers on each side of the current page

```tsx
<Pagination
  page={10}
  pageCount={20}
  siblings={2}
  onPageChange={() => {}}
  label="Pagination, wider context"
/>
```

### First and last

```tsx
function Live(props: Omit<Parameters<typeof Pagination>[0], 'page' | 'onPageChange'>) {
  const [page, setPage] = useState(4)
  return <Pagination {...props} page={page} onPageChange={setPage} />
}

<Live pageCount={20} showFirstLast label="Pagination, first and last" />
```

### With labels

```tsx
function Live(props: Omit<Parameters<typeof Pagination>[0], 'page' | 'onPageChange'>) {
  const [page, setPage] = useState(4)
  return <Pagination {...props} page={page} onPageChange={setPage} />
}

<Live pageCount={20} showLabels label="Pagination, with labels" />
```

### Compact

```tsx
function Live(props: Omit<Parameters<typeof Pagination>[0], 'page' | 'onPageChange'>) {
  const [page, setPage] = useState(4)
  return <Pagination {...props} page={page} onPageChange={setPage} />
}

<Live variant="compact" pageCount={20} showFirstLast label="Pagination, compact" />
```

### Page select

```tsx
function Live(props: Omit<Parameters<typeof Pagination>[0], 'page' | 'onPageChange'>) {
  const [page, setPage] = useState(4)
  return <Pagination {...props} page={page} onPageChange={setPage} />
}

<Live variant="select" pageCount={12} label="Pagination, page select" />
```

### Go to page

```tsx
function Live(props: Omit<Parameters<typeof Pagination>[0], 'page' | 'onPageChange'>) {
  const [page, setPage] = useState(4)
  return <Pagination {...props} page={page} onPageChange={setPage} />
}

<Live pageCount={48} showJump label="Pagination, go to page" />
```

### Table footer

```tsx
function TableFooterExample() {
  const total = 397
  const [page, setPage] = useState(2)
  const [pageSize, setPageSize] = useState(20)
  return (
    <div className="w-full">
      <Pagination
        page={page}
        pageCount={Math.ceil(total / pageSize)}
        onPageChange={setPage}
        totalItems={total}
        pageSize={pageSize}
        onPageSizeChange={size => {
          setPageSize(size)
          setPage(1)
        }}
        showFirstLast
        label="Pagination, table footer"
      />
    </div>
  )
}

<TableFooterExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Move focus to the top of the new page of results after a change. (pagination#focus-top-after-change)
- **SHOULD** · Say how many results there are somewhere near it: 'Showing 41 to 60 of 312'. (pagination#say-result-count)
- **SHOULD** · Keep `siblings` at 1 on narrow layouts. (pagination#one-sibling-when-narrow)
- **SHOULD** · Pass `totalItems` and `pageSize` under a data table, so the footer says what's on view and you need no separate line of text. (pagination#totals-under-data-table)
- **SHOULD** · Use `variant="compact"` where space is tight, such as a card or a phone layout. (pagination#compact-when-tight)
- **SHOULD NOT** · Paginate fewer than two pages; render nothing instead. (pagination#no-single-page)
- **SHOULD NOT** · Use pagination for steps in a form, which is what `Stepper` is for. (pagination#no-pagination-for-form-steps)
- **SHOULD NOT** · Use `variant="select"` for hundreds of pages, because a list that long needs `showJump` instead. (pagination#no-select-for-hundreds)
- **SHOULD NOT** · Round the buttons into circles or pills, because the square and the cut corner are this system's shape. (pagination#no-round-buttons)
- **MUST NOT** · Disable the current page, because Tab would skip it. (pagination#no-disabled-current-page)

## Anatomy

- **nav**: The navigation region, named 'Pagination'.
- **Previous / Next**: Ghost IconButtons (icon-only buttons with no fill). At the first and last page they're aria-disabled rather than disabled. ARIA (Accessible Rich Internet Applications) attributes tell screen readers about a control, and aria-disabled only marks the button as unavailable. It stays a real stop when you press Tab, so keyboard focus never drops to the page body when one stops working.
- **Page**: A small Button named 'Page n', with tabular figures (digits that all take the same width).
- **Current page**: The neutral selected surface with primary text in semibold and a 2px signal underline, with aria-current=page so screen readers say it's the current one. It isn't disabled, so Tab still reaches it.
- **Gap**: An ellipsis that stands for two or more hidden pages. It's aria-hidden, so screen readers skip it.
- **First / Last**: Optional (showFirstLast). Ghost IconButtons, aria-disabled at the first and last page.
- **Readout or page Select**: Takes the place of the page buttons when variant is 'compact' or 'select'.
- **Range and rows per page**: Optional (totalItems, pageSize, onPageSizeChange). These turn the control into a table footer: the range at the start, the controls at the end.
- **Go to page**: Optional (showJump). A small number Input with a visible label, and a Go button.
