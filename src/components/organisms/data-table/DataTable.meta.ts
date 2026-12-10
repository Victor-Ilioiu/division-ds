import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'DataTable',
  title: 'Data table',
  aliases: ['Table', 'Data grid'],
  tier: 'organisms',
  slug: 'data-table',
  summary:
    "Rows of records that people read, compare and sort. It's a real HTML table with a caption, column and row headers, and sortable columns. When there's a job to do, each row gets a checkbox.",
  anatomy: [
    { part: 'Caption', description: "Names the table and its scroll region. You can hide it visually and it still works for screen readers." },
    { part: 'Scroll region', description: 'It can take keyboard focus, so a wide table scrolls from the keyboard.' },
    {
      part: 'Column header',
      description: "A sort button when the column sorts. The sorted column carries aria-sort, an ARIA (Accessible Rich Internet Applications) attribute that tells screen readers which way it's sorted.",
    },
    { part: 'Row header', description: "The cell from the rowHeader column. It names its row." },
    {
      part: 'Selection',
      description: "A checkbox per row, one to select all, and a count above the table. Selected rows don't get a tint.",
    },
    { part: 'Empty', description: 'One cell that spans every column.' },
    {
      part: 'Loading',
      description: "Five placeholder rows in a SkeletonGroup labelled Loading rows. They appear 200ms into the load and stay at least 300ms, and the rows then fade in once.",
    },
  ],
  props: [
    { name: 'caption', type: 'string', description: "Required. Names the table and its scroll region." },
    { name: 'hideCaption', type: 'boolean', default: 'false', description: "Hides the caption visually. It still names the table and its scroll region for screen readers." },
    {
      name: 'columns',
      type: 'DataTableColumn<Row>[]',
      description: 'Required. Each column has key, header, cell, sortValue and numeric.',
    },
    { name: 'rows', type: 'readonly Row[]', description: 'Required.' },
    { name: 'getRowId', type: '(row: Row) => string', description: 'Required.' },
    {
      name: 'rowHeader',
      type: 'string',
      description: 'Required. The key of the column that heads each row.',
    },
    { name: 'defaultSort', type: 'DataTableSort', description: "Starts the table sorted. Uncontrolled: the table keeps track of the sort itself after that." },
    {
      name: 'sort',
      type: 'DataTableSort',
      description: "Controlled sort, meaning your code holds the sort and passes it in. Set it together with onSortChange. A header click then only reports the next sort.",
    },
    {
      name: 'onSortChange',
      type: '(sort: DataTableSort) => void',
      description: 'Called with the next sort on every header click, whether sort is controlled or not.',
    },
    {
      name: 'density',
      type: "'default' | 'compact'",
      default: "'default'",
      description: "Compact sets cells in the label type role (13px) on tighter padding, for a table read like a log or a queue. Default cells stay at the body size.",
    },
    {
      name: 'loading',
      type: 'boolean',
      default: 'false',
      description: "The first load. While it is true and rows is empty, placeholder rows stand in for the data, after a 200ms delay so a fast load shows nothing extra. The fade-in plays on the first load only. It does nothing once rows are on screen, so a refresh keeps its rows and never replays it. If the load fails, set it to false and show the error (an Alert, or the error as emptyMessage): never leave it true, or the placeholder shows for good.",
    },
    { name: 'emptyMessage', type: 'ReactNode', default: "'Nothing to show.'", description: 'Shown across every column when rows is empty.' },
    { name: 'selectable', type: 'boolean', default: 'false', description: 'Turns on the checkbox column.' },
    {
      name: 'rowLabel',
      type: '(row: Row) => string',
      description: "Required when selectable. Gives each row's checkbox its name.",
    },
    { name: 'selected', type: 'ReadonlySet<string>', description: 'Controlled selection (your code holds it), keyed by getRowId.' },
    { name: 'defaultSelected', type: 'Iterable<string>', description: "The starting selection when it's uncontrolled (the table holds it)." },
    {
      name: 'onSelectedChange',
      type: '(selected: Set<string>) => void',
      description: 'Called with the next selection on every change.',
    },
    { name: 'className', type: 'string', description: 'Goes on the table element.' },
    { name: 'ref', type: 'Ref<HTMLTableElement>', description: 'Points at the table element.' },
  ],
  traits: [
    {
      id: 'direction',
      traitType: 'state',
      kind: 'enum',
      appliesTo: ['DataTableSort'],
      description: 'Which way the sorted column runs, shown by the glyph in its header and by aria-sort. Equal rows keep their order either way.',
      values: [
        { id: 'ascending', description: 'Lowest first: A to Z, 1 to 10, with "2" before "10" in text.' },
        { id: 'descending', description: 'Highest first: Z to A, 10 to 1, the reverse of ascending.' },
      ],
    },
    {
      id: 'density',
      traitType: 'variant',
      kind: 'enum',
      description: 'How tightly the rows are set.',
      values: [
        {
          id: 'default',
          description: 'Cells at the body text size, on the everyday padding.',
          useWhen: 'Most tables, where each row is read on its own.',
        },
        {
          id: 'compact',
          description: 'Cells in the 13px label type role, on tighter padding, so more rows fit on screen.',
          useWhen: 'A table read like a log or a queue, scanned down many rows at once.',
        },
      ],
    },
    {
      id: 'selectable',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Adds a checkbox column, with a select-all box in the header. Needs rowLabel to name each row\'s checkbox.',
      useWhen: 'People act on several rows at once, such as archiving or exporting a chosen set.',
    },
    {
      id: 'hideCaption',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Hides the caption from sight. It still names the table and its scroll region for screen readers.',
      useWhen: 'A heading right above the table already says what the caption would.',
    },
    {
      id: 'loading',
      traitType: 'state',
      kind: 'boolean',
      description:
        'The first load: while rows is empty, placeholder rows stand in for the data after a 200ms delay. Once rows are on screen it does nothing, so a refresh keeps them. Set it back to false when a load fails.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the scroll region around the table first (always a stop, so a table wider than the screen can be scrolled), then through the header: Select all rows when rows are selectable, then each sortable column button, left to right; then each row checkbox, top to bottom. Plain headers and cells are not stops, though a link or button you render in a cell is.' },
    { key: 'Enter', does: 'On a sort button, sorts the rows by that column, ascending first, and flips the direction on the next press; the new order is announced and focus stays on the button. On a checkbox, nothing happens, as on a native checkbox.' },
    { key: 'Space', does: 'On a sort button, sorts as Enter does, when the key is released. On a row checkbox, selects or clears that row; on Select all rows, selects every row shown, or clears them all when every one is already selected. The selected count is announced and focus stays on the checkbox.' },
    { key: 'ArrowLeft', does: 'With the scroll region focused, scrolls the table left when it is wider than the region. Focus stays on the region.' },
    { key: 'ArrowRight', does: 'With the scroll region focused, scrolls the table right when it is wider than the region. Focus stays on the region.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'Records people read, compare and sort across columns, with optional bulk selection.',
    },
    {
      level: 'should-not',
      statement: 'A list people scan row by row.',
      alternatives: [
        { to: 'ListItem', note: 'people scan rows one by one rather than compare columns.' },
      ],
    },
    { level: 'should-not', statement: 'A form in every cell.' },
  ],
  alternatives: [
    { to: 'DescriptionList', note: 'the fields all belong to one record.' },
    { to: 'KanbanBoard', note: 'the items move through a few named stages and seeing every stage at once is the point.' },
    { to: 'Timeline', note: 'the rows are the history of one thing, read in order.' },
  ],
  rules: [
    {
      id: 'bulk-action-tab-stop',
      level: 'must',
      statement:
        "Keep a bulk action's button a tab stop (a place the Tab key lands) while nothing is selected, and mark it `aria-disabled` so screen readers say it is unavailable.",
    },
    {
      id: 'failed-load-ends-loading',
      level: 'must',
      statement: 'Set `loading` to false on a failed load and show the error.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "States" line: the table\'s region needs its error state, which a load stuck on `loading` never shows',
        },
      ],
    },
    {
      id: 'right-align-numbers',
      level: 'should',
      statement: 'Right-align numbers and mark their column as `numeric`.',
    },
    {
      id: 'row-count-and-pagination',
      level: 'should',
      statement: 'Say how many rows there are near the table, and put `Pagination` below it.',
    },
    {
      id: 'loading-first-load-only',
      level: 'should',
      statement: 'Pass `loading` for the first load only, and keep showing the rows you have on a refresh.',
    },
    {
      id: 'new-key-for-new-dataset',
      level: 'should',
      statement:
        'Give the table a new `key` when a different dataset loads in the same place (another project, another filter), because only a new instance shows the placeholder and the fade-in again.',
    },
    {
      id: 'page-and-filter-freely',
      level: 'may',
      statement:
        'Page or filter the rows freely, because select-all acts on the rows shown and keeps what was selected elsewhere, and the count says how many selected rows are out of view.',
    },
    {
      id: 'no-sort-everything',
      level: 'should-not',
      statement: 'Make every column sortable, when only the ones people compare need sorting.',
    },
    {
      id: 'no-row-tint',
      level: 'should-not',
      statement: 'Tint selected or hovered rows, because the checkbox and the count already say it.',
    },
    {
      id: 'no-form-in-cells',
      level: 'should-not',
      statement: 'Put a form in every cell, because that is a different component.',
    },
  ],
}
