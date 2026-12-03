import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Sidebar',
  title: 'Sidebar',
  tier: 'organisms',
  slug: 'sidebar',
  summary:
    'The navigation down the side of an app. It holds groups of pages, each page with an icon and an optional count. Groups can fold away, and there is room for a header and an account line.',
  anatomy: [
    {
      part: 'nav',
      description: 'The navigation region. Screen readers call it by the label prop.',
    },
    {
      part: 'Group title',
      description:
        "A disclosure button (one that shows and hides the list) when the group can fold, plain text when it can't. It's text.secondary, so it still reads on a raised panel. Its list opens and closes by animating its height. Opening also fades and slides each item in, each one a little later than the one before (capped, so a long group never feels slow). Closing fades everything out together, all at once. If someone has asked their system for less motion (prefers-reduced-motion: reduce), both happen instantly.",
    },
    {
      part: 'Item',
      description:
        'An icon, a label and an optional count. The current page gets the fill, plus aria-current, an ARIA attribute (Accessible Rich Internet Applications, the labels screen readers rely on) that tells screen readers this is the page you are on.',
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
        'Required. Each group has title, icon, items, collapsible and defaultOpen, and optionally action (a small icon button at the right end of the title row, beside the fold toggle, never inside it) footer (under the items, lined up with them, hidden while the group is folded), count (a short right-aligned readout in the data font, such as "2/2", read as part of the toggle’s name) onOpenChange (called with the new state when the reader folds or unfolds it) and open (controls the fold from outside, paired with onOpenChange, for a page that opens one group and folds the rest). Each item can carry count (a number in the data font), bar (a 2px MeterBar under the item), children (pages under it, indented one level behind a fold toggle named "<label> items"; one level only), defaultOpen (whether those children start shown, false by default, always true when one of them is current) and action (a small icon button at the right of the row, shown on hover and on focus). Labels truncate in a narrow column instead of pushing the count out.',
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
        "Pass your router's link component here. Map href to its own prop, and pass className, aria-current and onClick through.",
    },
    {
      name: 'className',
      type: 'string',
      description: 'Added to the root classes. Where two Tailwind utility classes clash, the later one wins.',
    },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'The nav element.' },
  ],
  keyboard: [
    {
      keys: ['Tab'],
      does: 'Moves through each group title that can fold, then each visible item, its action and its fold toggle ("<label> items", which reads as expanded or collapsed). Folded children are skipped.',
    },
    { keys: ['Enter'], does: "Follows an item, or folds and unfolds a group or an item's children." },
    { keys: ['Space'], does: "Folds and unfolds a group or an item's children." },
  ],
  useWhen: 'App navigation down the side: grouped pages with icons and counts.',
  notFor: 'A site header with a few links: use Navbar.',
  dos: [
    'Only show counts for things that need attention: open orders, not total products.',
    'Keep the group that holds the current page open.',
    'On a narrow screen, put the whole sidebar in a Sheet behind a button.',
  ],
  donts: [
    "Don't nest groups inside groups, or items more than one level deep.",
    "Don't give the action a second job. It does one thing to its item, such as New task.",
    "Don't show a count of zero. Leave it off.",
    "Don't rely on icons alone. Every item keeps its label.",
  ],
}
