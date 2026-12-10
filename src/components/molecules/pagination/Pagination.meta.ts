import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Pagination',
  title: 'Pagination',
  aliases: ['Pager'],
  tier: 'molecules',
  slug: 'pagination',
  summary:
    "Moves through a long list one page at a time. The current page takes the neutral selected look, a selected surface with a 2px signal underline. Where there are too many pages to fit, a gap stands in for the run that's hidden.",
  anatomy: [
    { part: 'nav', description: "The navigation region, named 'Pagination'." },
    {
      part: 'Previous / Next',
      description:
        "Ghost IconButtons (icon-only buttons with no fill). At the first and last page they're aria-disabled rather than disabled. ARIA (Accessible Rich Internet Applications) attributes tell screen readers about a control, and aria-disabled only marks the button as unavailable. It stays a real stop when you press Tab, so keyboard focus never drops to the page body when one stops working.",
    },
    { part: 'Page', description: "A small Button named 'Page n', with tabular figures (digits that all take the same width)." },
    {
      part: 'Current page',
      description:
        "The neutral selected surface with primary text in semibold and a 2px signal underline, with aria-current=page so screen readers say it's the current one. It isn't disabled, so Tab still reaches it.",
    },
    { part: 'Gap', description: "An ellipsis that stands for two or more hidden pages. It's aria-hidden, so screen readers skip it." },
    { part: 'First / Last', description: 'Optional (showFirstLast). Ghost IconButtons, aria-disabled at the first and last page.' },
    { part: 'Readout or page Select', description: "Takes the place of the page buttons when variant is 'compact' or 'select'." },
    { part: 'Range and rows per page', description: 'Optional (totalItems, pageSize, onPageSizeChange). These turn the control into a table footer: the range at the start, the controls at the end.' },
    { part: 'Go to page', description: 'Optional (showJump). A small number Input with a visible label, and a Go button.' },
  ],
  props: [
    { name: 'page', type: 'number', description: 'Counts from 1. A number outside the range is pulled back into it.' },
    { name: 'pageCount', type: 'number', description: 'Below 1, nothing renders.' },
    {
      name: 'onPageChange',
      type: '(page: number) => void',
      description: "It's never called with the page you're already on.",
    },
    {
      name: 'variant',
      type: "'numbered' | 'compact' | 'select'",
      default: "'numbered'",
      description:
        "What sits between Previous and Next: the page buttons, a 'Page 3 of 20' readout (which screen readers announce politely, without interrupting, when it changes), or a page Select. Only use 'select' up to a few dozen pages.",
    },
    { name: 'siblings', type: 'number', default: '1', description: "How many pages show on each side of the current page, for 'numbered'." },
    { name: 'showFirstLast', type: 'boolean', default: 'false', description: 'Adds First page and Last page icon buttons at the ends. Like Previous and Next, they go aria-disabled at the first and last page.' },
    { name: 'showLabels', type: 'boolean', default: 'false', description: "Shows Previous and Next as text buttons ('Previous', 'Next') with their chevrons, instead of icons alone." },
    { name: 'showJump', type: 'boolean', default: 'false', description: "Adds a 'Go to page' field. Enter or Go jumps there, and a number past either end goes to that end." },
    { name: 'totalItems', type: 'number', description: "Together with pageSize, it shows the range on view ('21–40 of 400') at the start and lays the control out as a table footer." },
    { name: 'pageSize', type: 'number', description: 'Items per page, used for the range text and the rows-per-page Select.' },
    { name: 'onPageSizeChange', type: '(pageSize: number) => void', description: "Together with pageSize, it shows a rows-per-page Select. When it fires, reset page to 1: the old page may not exist any more." },
    { name: 'pageSizeOptions', type: 'number[]', default: '[10, 20, 50, 100]', description: 'The rows-per-page choices.' },
    { name: 'label', type: 'string', default: "'Pagination'", description: 'The name of the nav landmark (a region screen readers can jump to).' },
    { name: 'className', type: 'string', description: 'Added to the nav element.' },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'Passed through to the nav DOM node (the element in the page).' },
  ],
  traits: [
    {
      id: 'variant',
      traitType: 'variant',
      kind: 'enum',
      description: 'What sits between Previous and Next. First and Last, labels, the jump field and the table footer work with all three.',
      values: [
        {
          id: 'numbered',
          description: 'A button for each page near the current one, plus the first and last, with a gap for each hidden run.',
          useWhen: 'There is room across, and people may want to skip several pages at once.',
        },
        {
          id: 'compact',
          description: 'A "Page 3 of 20" readout, which screen readers announce politely when it changes.',
          useWhen: 'Space is tight, such as a card or a phone layout.',
        },
        {
          id: 'select',
          description: 'A page Select between "Page" and "of 20", listing every page.',
          useWhen: 'Up to a few dozen pages, where picking from a list is quicker than stepping. Not for hundreds.',
        },
      ],
    },
    {
      id: 'showFirstLast',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Adds First page and Last page icon buttons at the ends, aria-disabled at the first and last page.',
      useWhen: 'There are many pages and people often go back to the start or straight to the end.',
    },
    {
      id: 'showLabels',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Shows Previous and Next as text buttons with their chevrons, instead of icons alone.',
      useWhen: 'There is room across, and the words Previous and Next read more plainly than chevrons alone.',
    },
    {
      id: 'showJump',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Adds a "Go to page" number field and a Go button. A number past either end goes to that end.',
      useWhen: 'The list runs to hundreds of pages, and people know the page they want.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves through the controls in page order: the Rows per page select, First, Previous, each page button (or the Page select), Next, Last, then the Go to page field and its Go button, each only when shown. The gaps (…) and the range text are skipped. At the first or last page, Previous, Next, First and Last stay stops but do nothing, so focus never falls out of the control. The two selects open with the Select keys.' },
    { key: 'Enter', does: 'On First, Previous, a page button, Next or Last, shows that page as the key goes down; focus stays on the button you pressed, and on a page button it is now the current page. The current page, and Previous or Next at an end, do nothing. In the Go to page field, goes to the page typed (past either end, to that end) and empties the field; focus stays in the field. The Go button does the same, and keeps focus.' },
    { key: 'Space', does: 'On First, Previous, a page button, Next or Last, shows that page when the key is released, with the same result as Enter; focus stays on the button. On the Go button it goes to the typed page. In the Go to page field, Space types nothing: the field keeps digits only.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'Moving through a long list or table one page at a time.' },
    {
      level: 'should-not',
      statement: 'Steps in a form.',
      alternatives: [
        { to: 'Stepper', note: 'the pages are steps of a flow, not slices of one list.' },
      ],
    },
    { level: 'should-not', statement: 'A list with fewer than two pages, where nothing is rendered at all.' },
  ],
  rules: [
    {
      id: 'focus-top-after-change',
      level: 'must',
      statement: 'Move focus to the top of the new page of results after a change.',
    },
    {
      id: 'say-result-count',
      level: 'should',
      statement: "Say how many results there are somewhere near it: 'Showing 41 to 60 of 312'.",
    },
    {
      id: 'one-sibling-when-narrow',
      level: 'should',
      statement: 'Keep `siblings` at 1 on narrow layouts.',
    },
    {
      id: 'totals-under-data-table',
      level: 'should',
      statement:
        "Pass `totalItems` and `pageSize` under a data table, so the footer says what's on view and you need no separate line of text.",
    },
    {
      id: 'compact-when-tight',
      level: 'should',
      statement: 'Use `variant="compact"` where space is tight, such as a card or a phone layout.',
    },
    {
      id: 'no-single-page',
      level: 'should-not',
      statement: 'Paginate fewer than two pages; render nothing instead.',
    },
    {
      id: 'no-pagination-for-form-steps',
      level: 'should-not',
      statement: 'Use pagination for steps in a form, which is what `Stepper` is for.',
    },
    {
      id: 'no-select-for-hundreds',
      level: 'should-not',
      statement: 'Use `variant="select"` for hundreds of pages, because a list that long needs `showJump` instead.',
    },
    {
      id: 'no-round-buttons',
      level: 'should-not',
      statement: "Round the buttons into circles or pills, because the square and the cut corner are this system's shape.",
    },
    {
      id: 'no-disabled-current-page',
      level: 'must-not',
      statement: 'Disable the current page, because Tab would skip it.',
    },
  ],
}
