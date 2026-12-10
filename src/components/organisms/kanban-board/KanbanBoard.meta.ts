import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'KanbanBoard',
  title: 'Kanban board',
  aliases: ['Kanban', 'Board'],
  tier: 'organisms',
  slug: 'kanban-board',
  summary:
    "Cards in columns that people move between stages: by dragging with a pointer, by dragging with the keyboard, or from each card's Move menu. Columns can carry a colour and a card limit and, when you turn it on, people add, edit, delete and reorder them, and switch to a table of the same cards. It's controlled, meaning the board reports each change and the parent updates its columns and items.",
  whenToUse: [
    {
      level: 'should',
      statement: 'Work items that move through a few named stages, where seeing every stage at once is the point.',
    },
    {
      level: 'should-not',
      statement: 'Records compared across many fields.',
      alternatives: [
        { to: 'DataTable', note: 'people compare records across many fields.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A single ordered sequence.',
      alternatives: [
        { to: 'Stepper', note: 'there is one flow and the person is somewhere in it.' },
      ],
    },
  ],
  requires: [
    'A parent that holds items in state and applies each onMove (applyKanbanMove does the update).',
    'For column changes, a parent that holds columns in state too and saves each change (applyKanbanColumnMove, applyKanbanColumnAdd and applyKanbanColumnDelete do the updates).',
  ],
  anatomy: [
    { part: 'Region', description: 'A section named by label that holds the board.' },
    {
      part: 'Scroll track',
      description: "Scrolls the columns sideways on a narrow screen. The page never scrolls sideways. Each column is at least 18rem wide (rem is a unit tied to the base font size), so a title, a count and a six-figure total stay on one line, and the cards in every column start at the same height.",
    },
    {
      part: 'Column',
      description: 'A crosshair frame: the title as a monospaced heading with its meta on the right, then the cards as a list named by the title. With header buttons, the meta and the card limit move to a second line in every column, so the cards still start at the same height.',
    },
    {
      part: 'Column colour',
      description: "A category colour. The title takes its text token, and the colour's fill is laid over the column at 8% and over each card in it at 4% more (KANBAN_TINT). Every text token a card uses keeps AA contrast on it in both themes, except text.muted, which a card on a coloured column does not use.",
    },
    {
      part: 'Header buttons',
      description: 'Add a column after this one (with onColumnAdd), and the More button, named "<title> column options". Its menu holds Edit, Move left, Move right and Delete, each only when its callback is passed.',
    },
    {
      part: 'Card limit',
      description: 'With limit set, "Limit 2/3" under the title, read out as a sentence. Past the limit it says "Over limit" in the warning tone, with an icon. A move past the limit is never blocked.',
    },
    {
      part: 'Column dialog',
      description: 'A Dialog with Name, Colour and Card limit, for a new column and for Edit. Delete is an AlertDialog that, for a column with cards, asks which column they move to, or whether they go with it.',
    },
    {
      part: 'Add card',
      description: 'With onAddCard, a ghost button at the foot of each column, named "Add card to <title>".',
    },
    {
      part: 'View switch',
      description: "With tableColumns, a SegmentedControl named View above the board: Board or Table. The table is a DataTable of the same cards, plus a Status column of the board's own that holds each card's column as a Select.",
    },
    { part: 'Card', description: 'A panel with the body from renderCard. Down its right edge are the Move control at the top and the renderCardCorner mark, if there is one, in the bottom corner.' },
    {
      part: 'Move control',
      description: 'An IconButton named "Move <label>". Enter or a click opens the menu of other columns. Space lifts the card for a keyboard drag.',
    },
    { part: 'Empty column', description: "A dashed box with emptyColumnMessage. It's where you drop a card into an empty column." },
    {
      part: 'Lifted card',
      description: 'The copy being dragged, with a 2px (pixel) signal border, over a dashed outline showing where the card will land.',
    },
    {
      part: 'Change from outside',
      description: "When the parent's items change without a move here (a poll brings someone else's move), each card whose place changed slides from where it was to its new place, 320ms, by transform only. A card that wasn't on the board before snaps in. Nothing slides while a card is held, and a card you moved yourself lands without a slide when the data confirms it. With reduced motion, a moved or new card steps its opacity up instead of travelling.",
    },
    {
      part: 'Loading',
      description: 'Three placeholder cards in each column, shaped like a card, in one SkeletonGroup labelled Loading tasks. They appear 200ms into the load and stay at least 300ms, and the cards then fade in once.',
    },
    {
      part: 'Lifted column',
      description: 'With onColumnMove, a press on a column header lifts the whole column, cards and all, with the same signal border and dashed outline. The other columns make room as it passes.',
    },
  ],
  props: [
    { name: 'label', type: 'string', description: "Required. Names the board's region." },
    {
      name: 'columns',
      type: 'readonly KanbanColumn[]',
      description: "Required. { id, title, icon?, meta?, color?, limit? }, in display order. icon is drawn before the title, hidden from screen readers, in the title's colour. color is a category colour (the same names as Badge color). limit is the most cards the column should hold.",
    },
    { name: 'items', type: 'readonly T[]', description: "Required. Every card. A column shows its items in this array's order." },
    { name: 'getItemId', type: '(item: T) => string', description: 'Required.' },
    { name: 'getColumnId', type: '(item: T) => string', description: "Required. The id of the item's column." },
    {
      name: 'getItemLabel',
      type: '(item: T) => string',
      description: 'Required. The card in plain words. The Move control, its menu and every screen reader announcement use it.',
    },
    {
      name: 'renderCard',
      type: '(item: T) => ReactNode',
      description: "Required. The card's body. It can hold one link or button. The board draws the frame.",
    },
    {
      name: 'renderCardCorner',
      type: '(item: T) => ReactNode',
      description: "A small mark in the card's bottom-right corner, under the Move control, about 2rem square, such as the owner's avatar. Wrap it in aria-hidden (so screen readers skip it) when the card already prints the same name.",
    },
    {
      name: 'renderCardMenu',
      type: '(item: T, moveTo: (columnId: string) => void, columnId: string) => ReactNode',
      description:
        "Replaces the Move menu's default items (the card's name and a Move to item for each other column) with your own DropdownMenu parts, such as View, Edit or Delete. They go inside the board's menu. Call moveTo(columnId) to move the card the way the default menu does: to the end of that column, with onMove, the announcement and focus back on the Move control. columnId is the card's current column.",
    },
    {
      name: 'onMove',
      type: '(itemId: string, toColumnId: string, toIndex: number) => void',
      description: "Required. Called once per move. toIndex is the card's position in the destination column after the move. A move from the menu puts it last.",
    },
    {
      name: 'onColumnMove',
      type: '(columnId: string, toIndex: number) => void',
      description: "Turns on moving columns: a drag on the column's header, and Move left / Move right in its menu. toIndex is the column's place after the move.",
    },
    {
      name: 'onColumnAdd',
      type: '(afterColumnId: string | null, draft: KanbanColumnDraft) => void',
      description: 'Turns on the Add column button in each header, which asks for a name, a colour and a card limit. Make the id yourself and insert the column after afterColumnId. It is null on a board with no columns, which shows one Add column button instead.',
    },
    {
      name: 'onColumnEdit',
      type: '(columnId: string, draft: KanbanColumnDraft) => void',
      description: "Turns on Edit in each column's menu: the same dialog, filled in. draft is { title, color?, limit? }.",
    },
    {
      name: 'onColumnDelete',
      type: '(columnId: string, moveCardsTo: string | null) => void',
      description: "Turns on Delete in each column's menu. An AlertDialog asks first, and for a column with cards, where they go: moveCardsTo is that column's id, or null when they go with it.",
    },
    {
      name: 'onAddCard',
      type: '(columnId: string) => void',
      description: 'Turns on an Add card button at the foot of each column. Make the card in that column, or open your own form for it.',
    },
    { name: 'addCardLabel', type: 'string', default: "'Add card'", description: "The Add card button's words. The column's title is added for screen readers." },
    {
      name: 'tableColumns',
      type: 'readonly DataTableColumn<T>[]',
      description: "Turns on the table view and its Board / Table switch. The same column shape as DataTable's: { key, header, cell, sortValue?, numeric? }.",
    },
    { name: 'tableRowHeader', type: 'string', default: 'the first table column', description: 'The key of the table column that heads each row.' },
    { name: 'statusLabel', type: 'string', default: "'Status'", description: "The header of the table's own column, which holds each card's column." },
    { name: 'view', type: "'board' | 'table'", description: 'The view, when your code controls it. Pass it with onViewChange.' },
    { name: 'defaultView', type: "'board' | 'table'", default: "'board'", description: 'The view it starts in, when the board keeps track of it itself.' },
    { name: 'onViewChange', type: "(view: 'board' | 'table') => void", description: 'Called when someone switches the view.' },
    { name: 'emptyColumnMessage', type: 'string', default: "'Nothing here'", description: 'Shown in a column with no cards, and in an empty table.' },
    {
      name: 'columnHeadingLevel',
      type: '2 | 3 | 4',
      default: '3',
      description: "The heading level of the column titles. Pick one that sits under the page's own heading outline.",
    },
    {
      name: 'selectedItemId',
      type: 'string | null',
      description: "The card whose details are open beside the board, in a SidePanel. It gets a 2px accent.signal.fill border and aria-current, so the board shows which card the panel is about.",
    },
    {
      name: 'loading',
      type: 'boolean',
      default: 'false',
      description: "The first load. While it is true and items is empty, each column shows three placeholder cards, after a 200ms delay so a fast load shows nothing extra. The cards then fade in, on the first load only. It does nothing once cards are on the board, so a refresh keeps them. If the load fails, set it to false and show the error in an Alert: never leave it true, or the placeholder shows for good.",
    },
    { name: 'className', type: 'string', description: 'Goes on the region.' },
    {
      name: 'applyKanbanMove()',
      type: '(items, itemId, toColumnId, toIndex, { getItemId, getColumnId, setColumnId }) => T[]',
      description: "The parent's half of onMove. It returns a new items array with the card in its new column and place.",
    },
    {
      name: 'applyKanbanColumnMove()',
      type: '(columns, columnId, toIndex) => columns',
      description: "The parent's half of onColumnMove: the columns with that one at toIndex.",
    },
    {
      name: 'applyKanbanColumnAdd()',
      type: '(columns, afterColumnId, column) => columns',
      description: "The parent's half of onColumnAdd: the columns with the new one after afterColumnId, or first when that's null.",
    },
    {
      name: 'applyKanbanColumnDelete()',
      type: '(items, columnId, moveCardsTo, { getColumnId, setColumnId }) => T[]',
      description: "The items half of onColumnDelete: the column's cards moved to the end of moveCardsTo, or removed when it's null. Remove the column from columns yourself.",
    },
  ],
  traits: [
    {
      id: 'color',
      traitType: 'variant',
      kind: 'enum',
      appliesTo: ['KanbanColumn', 'KanbanColumnDraft'],
      vocabulary: 'category-color',
      description: 'A category colour for a column: its title takes the colour’s text and the column a faint tint of its fill. It groups, never grades: a red column is not an error.',
      values: ['gray', 'brown', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink', 'red'],
    },
    {
      id: 'view',
      traitType: 'state',
      kind: 'enum',
      description:
        'The view showing, when your code controls it. Pair it with onViewChange. The table view and its Board / Table switch exist only when tableColumns is given; without it the board always shows.',
      values: [
        { id: 'board', description: 'Columns of cards, which people drag between columns or move with the card menu.' },
        {
          id: 'table',
          description: 'The same items as rows in board order, with tableColumns and a column that holds each card\'s column as a Select.',
        },
      ],
    },
    {
      id: 'defaultView',
      traitType: 'variant',
      kind: 'enum',
      description: 'The view the board starts in when it keeps track of the view itself. Needs tableColumns for the table view.',
      values: [
        {
          id: 'board',
          description: 'Opens on the columns of cards.',
          useWhen: 'Work moves through stages and people mostly drag cards between them.',
        },
        {
          id: 'table',
          description: 'Opens on the rows, with the Board / Table switch to go back.',
          useWhen: 'People mostly compare or edit fields across many items, and moving between columns is occasional.',
        },
      ],
    },
    {
      id: 'columnHeadingLevel',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description:
        'Which heading element the column titles render. The look stays the same at every level; pick one that sits under the page\'s own heading outline.',
      values: ['3', '2', '4'],
    },
    {
      id: 'loading',
      traitType: 'state',
      kind: 'boolean',
      description:
        'The first load: while items is empty, each column shows three placeholder cards after a 200ms delay. Once cards are on the board it does nothing, so a refresh keeps them. Set it back to false when a load fails.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves through the Board and Table switch when tableColumns is given, then column by column: the header's Add column and column options buttons, each card's own link or button followed by its Move control, then the column's Add card button. While a card is lifted, Tab cancels the move instead: the card goes back and focus stays on its Move control. During a first load the empty track is the one stop, so it can still be scrolled. In the Table view, Tab moves through the table and each card's column field instead." },
    { key: 'Enter', does: "On a Move control, opens its menu of the other columns with focus on the first item; while the card is lifted, drops it where it is shown, the drop is announced and focus stays on its Move control. On a column's options button, opens its menu: Edit, Move left, Move right and Delete, each only when turned on. On a menu item, runs it and closes the menu: Move to puts the card at the end of that column, with focus on its Move control there; Move left and Move right move the column and keep focus on its options button; Edit opens a dialog that returns focus to that button; Delete asks first, then moves focus to the next column's options button, or the previous one's. On Add card and Add column, runs them." },
    { key: 'Space', does: "On a Move control, lifts the card for a keyboard drag, announces where it is, and keeps focus on the control; while it is lifted, Space drops it, as Enter does. On a column's options button or a menu item, does what Enter does. On the Board and Table switch, selects the focused view." },
    { key: 'ArrowUp', does: 'While a card is lifted, moves it up one place in its column; the new place is announced and focus stays on its Move control. In an open menu, moves focus to the previous item. On the Board and Table switch, selects the other view.' },
    { key: 'ArrowDown', does: 'While a card is lifted, moves it down one place in its column; the new place is announced and focus stays on its Move control. With nothing lifted, on a Move control or a column options button, opens its menu with focus on the first item. In an open menu, moves focus to the next item. On the Board and Table switch, selects the other view.' },
    { key: 'ArrowLeft', does: 'While a card is lifted, moves it into the column to its left, at the nearest place; the new place is announced and focus stays on its Move control. On the Board and Table switch, selects the other view.' },
    { key: 'ArrowRight', does: 'While a card is lifted, moves it into the column to its right, at the nearest place; the new place is announced and focus stays on its Move control. On the Board and Table switch, selects the other view.' },
    { key: 'Escape', does: "While a card is lifted, cancels the move: the card goes back where it was, the cancel is announced, and focus stays on its Move control. In a card's or a column's menu, closes the menu and returns focus to the Move control or options button that opened it. In a column dialog, closes it without saving and returns focus to the column's options button." },
  ],
  rules: [
    {
      id: 'apply-every-move',
      level: 'must',
      statement:
        'Apply `onMove` with `applyKanbanMove`, or with anything that leaves the card at `toIndex` in its new column, because the board is controlled and a move the parent does not apply snaps back where it was.',
      example: {
        wrong: 'onMove={() => {}}  // items never change',
        right: 'onMove={(id, column, index) => setItems(items => applyKanbanMove(items, id, column, index, accessors))}',
      },
    },
    {
      id: 'move-cards-on-column-delete',
      level: 'must',
      statement:
        "Move a deleted column's cards with `applyKanbanColumnDelete` in `onColumnDelete`, because cards left pointing at a column that no longer exists vanish from the board.",
      example: {
        wrong: 'onColumnDelete={id => setColumns(cs => cs.filter(c => c.id !== id))}',
        right: 'onColumnDelete={(id, moveTo) => { setColumns(cs => cs.filter(c => c.id !== id)); setItems(items => applyKanbanColumnDelete(items, id, moveTo, accessors)) }}',
      },
    },
    {
      id: 'tell-cards-apart',
      level: 'must',
      statement:
        'Name each card with `getItemLabel` in words a screen reader listener can tell apart: the candidate, not "Card 3".',
    },
    {
      id: 'save-column-changes',
      level: 'must',
      statement:
        'Save every column change as it happens (order, name, colour, limit), because the board has no Save button of its own.',
    },
    {
      id: 'column-size-in-meta',
      level: 'should',
      statement: "Put a count or a total in each column's meta, so people can see a column's size without counting.",
    },
    {
      id: 'three-to-six-columns',
      level: 'should',
      statement: 'Keep it to the stages of one process, three to six columns.',
    },
    {
      id: 'limit-where-work-piles',
      level: 'should',
      statement: 'Set a card limit on the columns where work piles up, such as In progress or Review.',
    },
    {
      id: 'loading-first-load-only',
      level: 'should',
      statement:
        'Pass `loading` for the first load only; on a refresh, pass the new items and let the board slide the cards that moved.',
    },
    {
      id: 'new-key-for-new-dataset',
      level: 'should',
      statement:
        'Give the board a new `key` when a different dataset loads in the same place (another project, another filter), because a board remembers it has arrived for as long as it is mounted, so only a new instance shows the placeholder and the fade-in again.',
    },
    {
      id: 'no-drag-only-instructions',
      level: 'should-not',
      statement:
        'Write instructions that only mention dragging, because the Move menu is the way to move a card without dragging.',
    },
    {
      id: 'no-reordering-items',
      level: 'should-not',
      statement: 'Reorder items inside `renderCard` or around the board, because the order in `items` is the order shown.',
    },
    {
      id: 'no-edge-to-edge-link',
      level: 'must-not',
      statement:
        "Make the card body a link from edge to edge, because it would swallow the drag and put controls inside each other; put one link on the card's name.",
      example: {
        wrong: 'renderCard={job => <a href={job.url} className="block p-3">...</a>}',
        right: 'renderCard={job => <><a href={job.url}>{job.title}</a><p>{job.team}</p></>}',
      },
    },
    {
      id: 'no-muted-text-in-coloured-column',
      level: 'must-not',
      statement:
        'Use `text.muted` on a card in a coloured column, because in dark theme it drops under 4.5:1 there; use `text.secondary`.',
    },
    {
      id: 'no-meaning-in-column-colour',
      level: 'must-not',
      statement:
        'Let a column colour carry the meaning, because it groups, the way a category colour does, and the title still has to say what the stage is.',
    },
  ],
}
