import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Sidebar',
  title: 'Sidebar',
  aliases: ['Side navigation', 'Side nav'],
  tier: 'organisms',
  slug: 'sidebar',
  summary:
    'The navigation down the side of an app. It holds groups of pages, each page with an icon and an optional count or badge. Groups can fold away, there is room for a header and an account line, and its edge can be dragged to make it wider or narrower.',
  anatomy: [
    {
      part: 'nav',
      description:
        'The navigation region. Screen readers call it by the label prop. A strong hairline on its inline-end edge (the right, in left-to-right text) keeps it separate from the main content. Inside a Sheet, where nothing sits beside it, pass className="border-e-0".',
    },
    {
      part: 'Group title',
      description:
        "A disclosure button (one that shows and hides the list) when the group can fold, plain text when it can't. It's text.secondary, so it still reads on a raised panel. Its list opens and closes by animating its height. Opening also fades and slides each item in, each one a little later than the one before (capped, so a long group never feels slow). Closing fades everything out together, all at once. If someone has asked their system for less motion (prefers-reduced-motion: reduce), both happen instantly.",
    },
    {
      part: 'Item',
      description:
        'An icon, a label and an optional badge and count. The current page gets the selected look the NavRail and Tabs share: the neutral surface.selected, primary text in semibold, and a 2px signal bar on its inline-start edge. Orange is only that bar, never a fill. It also gets aria-current, an ARIA attribute (Accessible Rich Internet Applications, the labels screen readers rely on) that tells screen readers this is the page you are on. Hovering a resting item adds a 12% signal tint.',
    },
    {
      part: 'Item description',
      description:
        "Optional. A few words of context under or beside the label, such as the project a pinned task belongs to: micro size, text.secondary. It sits on the label's line when the label and the description both fit, and drops under the label when they do not, so a row grows to two lines as the Sidebar is made narrower. Each is cut short with an ellipsis on its own line. It never moves the badge, the count or the action. Screen readers read it as the link's description (aria-describedby) after its name, so the name stays the label.",
    },
    {
      part: 'Item badge',
      description:
        'Optional. A solid Badge in a status tone, after the label and before the count, at the end of the row: "2" in warning for two tasks waiting in review. A long label is cut short with an ellipsis; the badge never is. Screen readers hear it as part of the link\'s name, after a comma: the badge\'s label when you give one ("Spring restock, 2 in review"), else its text ("Spring restock, 2"). Give a label whenever the text is a bare number. When the badge text or the item count changes, the new value switches in: its opacity steps up from 35% in three steps over 180ms, never on the first render. It also switches in when a count or badge first appears on an item that had none.',
    },
    {
      part: 'Nested items',
      description:
        "Optional. Pages under an item, such as a project's tasks, indented one level. A chevron button beside the item's link, named \"<label> items\" with aria-expanded saying whether they show (as a group's title does), folds them with the same height animation as a group. Folded, they can't be reached by Tab. One level only. When any item in a group has children, every item without them keeps the chevron's width free at the end of its row, so the counts line up in one column. A child never does: it cannot fold.",
    },
    {
      part: 'Item action',
      description:
        "Optional. A small icon button at the right of an item's row, such as New task. It sits beside the link, not inside it, and shows when the pointer is over the row or anything in the row has focus. It stays in the tab order while it is hidden, and on a touch screen it always shows. When one item has an action, the items beside it without one keep its width free, so the counts stay in one column; that slot is one sm icon button wide.",
    },
    {
      part: 'Group action',
      description:
        "Optional. A small icon button at the right end of the title row, such as New project. It sits next to the fold toggle, not inside it, so pressing it never folds the group. A long title is cut short before it can push the action out.",
    },
    {
      part: 'Group footer',
      description: "Optional. Under the group's items and lined up with them: an Add project button. It folds away with the items.",
    },
    {
      part: 'Resize handle',
      description:
        'Only with onWidthChange. An 8px strip just inside the inline-end edge, over 8px of end padding the Sidebar keeps free for it, so it never covers an action or a fold toggle: a vertical separator (role="separator") whose value is the width, between minWidth and maxWidth. Drag it, or focus it and use the arrow keys. Its line turns accent.signal.indicator on hover, on focus and while dragging, and its focus ring is drawn inside it, so a parent that clips never hides it. The same behaviour as the SidePanel\'s edge, from one shared hook.',
    },
    { part: 'Header', description: 'Sits above the groups: a product name, a workspace switcher.' },
    { part: 'Footer', description: 'Pinned below the groups: the signed-in account, a help link.' },
  ],
  props: [
    {
      name: 'label',
      type: 'string',
      description: 'Required. The name screen readers give the navigation region.',
    },
    {
      name: 'groups',
      type: 'SidebarGroup[]',
      description:
        'Required. Each group has title, icon, items, collapsible and defaultOpen, and optionally action (a small icon button at the right end of the title row, beside the fold toggle, never inside it) footer (under the items, lined up with them, hidden while the group is folded), count (a short right-aligned readout in the data font, such as "2/2", read as part of the toggle’s name) onOpenChange (called with the new state when the reader folds or unfolds it) and open (controls the fold from outside, paired with onOpenChange, for a page that opens one group and folds the rest). Each item can carry count (a number in the data font), badge ({ text, tone, label? }: a solid Badge in a status tone after the label and before the count, never cut short, heard after a comma as label, or text when there is no label), description (a few words of context in the micro size, such as a pinned task’s project: on the label’s line when both fit, under it when not, never cut into the badge or count, and read as the link’s description, not its name), bar (a 2px MeterBar under the item), children (pages under it, indented one level behind a fold toggle named "<label> items"; one level only), defaultOpen (whether those children start shown, false by default, always true when one of them is current) and action (a small icon button at the right of the row, shown on hover and on focus). Labels truncate in a narrow column instead of pushing the count out.',
    },
    { name: 'header', type: 'ReactNode', description: 'Sits above the groups: a product name, a workspace switcher.' },
    {
      name: 'footer',
      type: 'ReactNode',
      description:
        'Pinned below the groups when the Sidebar has a height (h-full in a column layout): the signed-in account, a help link.',
    },
    {
      name: 'renderLink',
      type: '(props: LinkRenderProps) => ReactNode',
      default: 'a plain anchor',
      description:
        "Pass your router's link component here. Map href to its own prop, and pass className, aria-current, aria-describedby and onClick through. If aria-describedby is left out it is dropped silently: the link's name stays correct, but screen readers lose the item's description.",
    },
    {
      name: 'width',
      type: 'number',
      description:
        'The width in pixels. With onWidthChange, the width the handle starts from: store what onWidthChange reports and pass it back here. Alone, a fixed width. Clamped to minWidth and maxWidth. Leave it out and the Sidebar fills its column, or takes the width a className gives it.',
    },
    {
      name: 'onWidthChange',
      type: '(width: number) => void',
      description:
        'Turns on the resize handle, and is called with each new width from a drag or a key. Store the value (in localStorage, say) so the Sidebar opens at the same width next time. Without it there is no handle. SIDEBAR_WIDTH, exported beside the component, holds the bounds, the 256px starting width used when width is left out, and the 16px keyboard step.',
    },
    { name: 'minWidth', type: 'number', default: '200', description: 'The narrowest the handle can make it.' },
    { name: 'maxWidth', type: 'number', default: '400', description: 'The widest the handle can make it.' },
    { name: 'resizeLabel', type: 'string', default: "'Resize sidebar'", description: "The resize handle's accessible name." },
    {
      name: 'className',
      type: 'string',
      description:
        'Added to the root classes. Where two Tailwind utility classes clash, the later one wins. className="border-e-0" turns off the inline-end border, where nothing sits beside the Sidebar (in a Sheet, or when your layout draws the line itself). With a resize handle, keep at least 8px of end padding (the Sidebar sets pe-2 itself; more is fine) so the handle never covers an action, and scroll a tall Sidebar from a parent, not with overflow on the Sidebar itself: the handle would scroll away with the items.',
    },
    { name: 'id', type: 'string', description: "The nav's id, which the resize handle's aria-controls names. One is generated when you give none." },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'The nav element.' },
  ],
  traits: [
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      appliesTo: ['SidebarItemBadge'],
      vocabulary: 'status-tone',
      description: 'The status of an item’s badge, as Badge’s tone: warning for something waiting on the reader.',
      values: ['neutral', 'signal', 'ok', 'warning', 'hostile', 'info'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves through whatever you pass in header, then each group in turn: its title when the group can fold, and its action; then each item\'s link, its action and its fold toggle (named "<label> items"); then the group footer. Items in a folded group or under a folded item are skipped. Then the footer, and last the resize handle when onWidthChange is given.' },
    { key: 'Enter', does: "On an item, follows its link. On a group's title or an item's fold toggle, folds or unfolds it; focus stays on the button, and unfolded items come next in the Tab order." },
    { key: 'Space', does: "On a group's title or a fold toggle, folds or unfolds it as Enter does, when the key is released; focus stays on the button. On an item's link, Space scrolls the page instead, as on any link." },
    { key: 'ArrowLeft', does: 'On the resize handle, narrows the sidebar by 16 pixels, or 64 with Shift, down to minWidth (200 by default). Focus stays on the handle, whose value gives the new width. In a right-to-left page it widens the sidebar instead.' },
    { key: 'ArrowRight', does: 'On the resize handle, widens the sidebar by 16 pixels, or 64 with Shift, up to maxWidth (400 by default). Focus stays on the handle, whose value gives the new width. In a right-to-left page it narrows the sidebar instead.' },
    { key: 'Home', does: 'On the resize handle, sets the sidebar to its narrowest, minWidth (200 pixels by default). Focus stays on the handle.' },
    { key: 'End', does: 'On the resize handle, sets the sidebar to its widest, maxWidth (400 pixels by default). Focus stays on the handle.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'App navigation down the side, with grouped pages, icons and counts.' },
    {
      level: 'should-not',
      statement: 'A site header with a few links.',
      alternatives: [
        { to: 'Navbar', note: 'there are a few main links across the top of a site.' },
      ],
    },
  ],
  alternatives: [
    { to: 'NavRail', note: 'the app has four to eight sections that each swap their own list of pages.' },
  ],
  rules: [
    {
      id: 'description-tells-apart',
      level: 'should',
      statement:
        'Use a `description` to tell apart items whose labels repeat across groups or projects: the project a pinned task belongs to.',
    },
    {
      id: 'counts-need-attention',
      level: 'should',
      statement: 'Show counts only for things that need attention: open orders, not total products.',
    },
    { id: 'current-group-open', level: 'should', statement: 'Keep the group that holds the current page open.' },
    {
      id: 'sheet-on-narrow-screens',
      level: 'should',
      statement: 'Put the whole sidebar in a `Sheet` behind a button on a narrow screen.',
    },
    {
      id: 'badge-label',
      level: 'should',
      statement:
        "Give a badge a `label` that says what its number counts: `{ text: '2', tone: 'warning', label: '2 in review' }`.",
    },
    { id: 'remember-width', level: 'should', statement: 'Remember the width people drag it to.' },
    {
      id: 'no-sentence-description',
      level: 'should-not',
      statement: 'Write a sentence in a `description`, because it takes a few words: a project, a place, an owner.',
    },
    {
      id: 'no-deep-nesting',
      level: 'should-not',
      statement: 'Nest groups inside groups, or items more than one level deep.',
    },
    {
      id: 'no-second-job-for-action',
      level: 'should-not',
      statement: 'Give the action a second job, because it does one thing to its item, such as New task.',
    },
    {
      id: 'no-zero-counts',
      level: 'should-not',
      statement: 'Show a count of zero, or a badge of zero; leave it off.',
    },
    {
      id: 'no-badge-for-totals',
      level: 'should-not',
      statement:
        'Use a badge for a plain total, because a badge marks something waiting on the reader, and a total is a count.',
    },
    {
      id: 'no-icon-only-items',
      level: 'must-not',
      statement: 'Rely on icons alone, because every item keeps its label.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/organisms/sidebar/Sidebar.tsx',
          note: 'TypeScript rejects an item with no `label`: it is required on `SidebarItem`; an empty string still compiles',
        },
      ],
    },
  ],
}
