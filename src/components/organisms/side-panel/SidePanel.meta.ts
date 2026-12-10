import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'SidePanel',
  title: 'Side panel',
  aliases: ['Detail panel', 'Inspector'],
  tier: 'organisms',
  slug: 'side-panel',
  summary:
    "A wide panel docked beside the page's content, for reading or editing one item while the list or board it came from stays in view. It is not modal: there is no scrim (the dimmed layer a Sheet puts over the page), the page keeps working, and opening another item swaps what the panel shows. Its leading edge can be dragged, or moved with the arrow keys, to make it wider or narrower.",
  whenToUse: [
    {
      level: 'should',
      statement: 'The details of one item from a board, list or table, read and edited while that board or list stays visible and usable beside it.',
    },
    {
      level: 'should-not',
      statement: 'A task that must be finished or cancelled before anything else.',
      alternatives: [
        { to: 'Dialog', note: 'the task must be finished or cancelled before the person goes on.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Filters or navigation on a narrow screen.',
      alternatives: [
        { to: 'Sheet', note: 'the panel holds filters or navigation and may cover the page.' },
      ],
    },
  ],
  alternatives: [
    { to: 'AlertDialog', note: 'the person must confirm a destructive action before anything else.' },
  ],
  requires: [
    'A flex row: put the page content (with min-w-0 flex-1) and the panel side by side, so the panel pushes the content aside instead of covering it. With minPageWidth the row must get its width from outside (a block or flex row that fills its container, not a shrink-to-fit one) and must not clip overflow where the panel paints.',
    'A height when the page scrolls inside a container: it is sticky at the top and h-dvh by default. In a padded scroll area, pass className="md:h-[calc(100dvh-4rem)]" or whatever fits.',
  ],
  anatomy: [
    { part: 'Panel', description: 'An aside (a complementary landmark, which screen readers can jump to) named by the title. Its box in the row is full height, sticky and as wide as the row can spare. Its surface is surface.base with a strong hairline on its leading edge, and paints at the full width, over the page when the row cannot spare it (minPageWidth).' },
    { part: 'Resize handle', description: 'The leading edge: a vertical separator with the width as its value. The line turns accent.signal.indicator on hover, on focus and while dragging.' },
    { part: 'Eyebrow', description: "Optional, on the header's first row, in the data font: the item's key, type or column. One line: when the actions need the room it ends in an ellipsis." },
    { part: 'Actions', description: "Optional controls at the end of the header's first row, before the close button." },
    { part: 'Close', description: 'A ghost icon button at the end of the first row.' },
    { part: 'Title', description: "Required. An h2 by default, and the panel's accessible name. It takes focus when the panel opens. On its own row under the eyebrow and actions, so it has the header's full width and breaks only a word longer than that." },
    { part: 'Body', description: 'The part that scrolls. The header and the footer stay put.' },
    { part: 'Footer', description: 'Optional, under the body: the buttons of a form, right-aligned.' },
  ],
  props: [
    { name: 'open', type: 'boolean', description: 'Required. Whether the panel is shown. Closed, it renders nothing.' },
    { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Required. Called with false by the close button and by Escape inside the panel.' },
    { name: 'title', type: 'string', description: "Required. The visible heading and the panel's accessible name." },
    { name: 'eyebrow', type: 'ReactNode', description: "A short line above the title: the item's key, its type, its column." },
    { name: 'description', type: 'string', description: 'Shown under the title. Screen readers read it as the accessible description.' },
    { name: 'actions', type: 'ReactNode', description: 'Controls in the header, before the close button, such as Run or a DropdownMenu. Keep it to two or three.' },
    { name: 'footer', type: 'ReactNode', description: "Pinned under the body, outside the scroll: a form's Cancel and Save. Laid out as a right-aligned row with a gap." },
    { name: 'width', type: 'number', description: 'The width in pixels, when your code controls it. Pass it together with onWidthChange.' },
    { name: 'defaultWidth', type: 'number', default: '560', description: 'The width it opens at, when it keeps track of the width itself. SIDE_PANEL_WIDTH, exported beside the component, holds the three defaults and the 32px keyboard step.' },
    { name: 'minWidth', type: 'number', default: '360', description: 'The narrowest the handle can make it.' },
    { name: 'maxWidth', type: 'number', default: '960', description: 'The widest the handle can make it.' },
    { name: 'onWidthChange', type: '(width: number) => void', description: 'Called as the width changes, from a drag or a key. Store the value (in localStorage, say) to open at the same width next time.' },
    { name: 'minPageWidth', type: 'number', description: "The pixels the panel's parent row keeps for its other children. When width would leave them less, the panel's box in the row stays that much narrower (never under minWidth) and its surface keeps growing to the full width over the page, with a shadow on its leading edge. The row is measured live, so a window resize, a sidebar drag or a collapse moves the line. Unset, the panel always pushes the page. The parent's width must not depend on its children's. While it overlaps, the panel sets --side-panel-overlap on that row, for the row's other children: the pixels of the page it covers (0px when it covers none), removed when it closes; the panel resets it to 0px for its own content. KanbanBoard and DataTable pad the end of their horizontal scroll by it, so their last column can scroll out from under the panel." },
    { name: 'resizeLabel', type: 'string', default: "'Resize panel'", description: "The resize handle's accessible name." },
    { name: 'closeLabel', type: 'string', default: "'Close'", description: "The close button's accessible name." },
    { name: 'closeOnEscape', type: 'boolean', default: 'true', description: 'Whether Escape inside the panel closes it. An Escape that closes a menu or a listbox opened from the panel never does.' },
    { name: 'headingLevel', type: '2 | 3', default: '2', description: "The title's heading level, so it carries on the page's outline." },
    { name: 'className', type: 'string', description: 'Merged with the panel classes. When Tailwind utility classes clash, the later one wins: this is where a height goes.' },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'The aside element.' },
    { name: 'aria-labelledby / aria-describedby', type: '—', description: 'Left out on purpose. The title and description are the only source of the name and description.' },
    { name: '...rest', type: "Omit<HTMLAttributes<HTMLElement>, 'title'>", description: 'Every other native attribute, onto the aside.' },
  ],
  traits: [
    {
      id: 'open',
      traitType: 'state',
      kind: 'boolean',
      description: 'Whether the panel is shown. Closed, it renders nothing. Required, and paired with onOpenChange, which the close button and Escape call.',
    },
    {
      id: 'headingLevel',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description: 'Which heading element the panel title renders, so it carries on the page\'s outline. The look stays the same.',
      values: ['2', '3'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'When the panel opens, focus is on its heading, so Tab goes on to the first control in its body, then the footer, then out into the page: the panel traps nothing. The resize handle, the actions you pass and Close come before the heading, so Shift+Tab reaches them.' },
    { key: 'Shift+Tab', does: 'From the heading, moves focus back to Close, then the actions you pass, then the resize handle on the panel edge, then out into the page before the panel.' },
    { key: 'Enter', does: 'On Close, closes the panel and returns focus to whatever opened it. On the actions and the controls in the body and footer, does what that control does.' },
    { key: 'Space', does: 'On Close, closes the panel when the key is released and returns focus to whatever opened it, as Enter does. On the other controls, does what that control does.' },
    { key: 'Escape', does: 'With focus anywhere inside the panel, closes it and returns focus to whatever opened it. An Escape that closes a menu or list opened from inside the panel closes only that, and with closeOnEscape set to false Escape leaves the panel open and focus where it is.' },
    { key: 'ArrowLeft', does: 'On the resize handle, widens the panel by 32 pixels, or 128 with Shift, up to maxWidth (960 by default). Focus stays on the handle, whose value gives the new width. In a right-to-left page it narrows the panel instead.' },
    { key: 'ArrowRight', does: 'On the resize handle, narrows the panel by 32 pixels, or 128 with Shift, down to minWidth (360 by default). Focus stays on the handle, whose value gives the new width. In a right-to-left page it widens the panel instead.' },
    { key: 'Home', does: 'On the resize handle, sets the panel to its narrowest, minWidth (360 pixels by default). Focus stays on the handle.' },
    { key: 'End', does: 'On the resize handle, sets the panel to its widest, maxWidth (960 pixels by default). Focus stays on the handle.' },
  ],
  rules: [
    {
      id: 'save-as-you-go',
      level: 'must',
      statement:
        'Save a field as it is changed or left, as an issue tracker does, so closing the panel never loses work.',
    },
    {
      id: 'scroller-clears-panel',
      level: 'must',
      statement:
        "Give a horizontal scroller you make yourself among the row's other children `padding-inline-end` and `scroll-padding-inline-end` of `var(--side-panel-overlap, 0px)`, so its end can scroll clear of an overlapping panel.",
    },
    {
      id: 'open-from-item',
      level: 'should',
      statement:
        'Open it from the item itself (a card title, a row) and swap its content when another item is opened, without closing it first.',
    },
    {
      id: 'mark-open-item',
      level: 'should',
      statement: "Mark the open item in the list; `KanbanBoard`'s `selectedItemId` does it for a board.",
    },
    {
      id: 'remember-width',
      level: 'should',
      statement: 'Remember the width people drag it to.',
    },
    {
      id: 'min-page-width',
      level: 'should',
      statement:
        'Pass `minPageWidth` (480, say) next to a board or a table, so a wide panel never leaves the page a sliver.',
    },
    {
      id: 'dialog-from-panel',
      level: 'may',
      statement: 'Open a `Dialog` or `AlertDialog` from inside it.',
    },
    {
      id: 'no-blocking-choice',
      level: 'should-not',
      statement: 'Use it for a choice the page has to wait for, because that is a `Dialog`.',
    },
    {
      id: 'no-fixed-overlay',
      level: 'should-not',
      statement:
        'Put it over the content with `position: fixed` on a wide screen, because docked beside the content is the point; `minPageWidth` is the one place it overlaps, and the component does that itself.',
    },
    {
      id: 'no-sheet-or-second-panel',
      level: 'must-not',
      statement: 'Open a `Sheet` or a second `SidePanel` from it.',
    },
  ],
}
