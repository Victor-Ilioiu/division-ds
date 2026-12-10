import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'NavRail',
  title: 'Nav rail',
  aliases: ['Navigation rail', 'Icon rail'],
  tier: 'organisms',
  slug: 'nav-rail',
  summary:
    'A narrow bar, 64px wide, down the far left of an app. It holds the few sections of the whole app, each an icon over a short label. Picking one usually swaps the Sidebar beside it for that section’s pages.',
  whenToUse: [
    { level: 'should', statement: 'A narrow app-wide bar of four to eight sections that each swap a sidebar.' },
    {
      level: 'should-not',
      statement: 'Pages inside one section.',
      alternatives: [
        { to: 'Sidebar', note: 'the links are pages inside one section, with labels and counts.' },
      ],
    },
  ],
  requires: ['The root TooltipProvider (AppShell and DemoLayout mount it).'],
  anatomy: [
    { part: 'nav', description: 'The navigation region, 64px wide. Screen readers call it by the label prop.' },
    { part: 'Header', description: 'Optional. Sits above the items: a product mark, a workspace avatar.' },
    {
      part: 'Item',
      description:
        'A link when it has href, a button when it has onSelect. An icon over a label in sentence case, 12px in the body font, the same size on every item; a label of up to eight letters (Settings) fits whole; a longer one ends in an ellipsis, and a tooltip on hover and on focus shows it whole. The current section gets the neutral selected surface, semibold text and a 2px signal-coloured bar on its inline-start edge, plus aria-current="page", which tells a screen reader this is where you are. Hover keeps the faint signal wash, so a hovered item and the current one never look alike.',
    },
    {
      part: 'Badge',
      description:
        'Optional. A count on the corner of the icon, capped at 99+. A screen reader hears the item as "Work, 3", with the real number even past 99. A count of 0 shows nothing.',
    },
    {
      part: 'Dot',
      description: 'Optional. A small square in the signal colour when something is new but there is no number. Read as "Inbox, new".',
    },
    {
      part: 'Footer items',
      description: 'Optional. A second list pinned to the bottom of the rail when the rail has a height: settings, help.',
    },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. The name screen readers give the navigation region.' },
    {
      name: 'items',
      type: 'NavRailItem[]',
      description:
        'Required. Each item has id (the key), label, icon, and either href (a link) or onSelect (a button), never both. Optionally current, count (a corner badge, capped at 99+, read as "<label>, <count>") and dot (a small signal square when there is no number, read as "<label>, new").',
    },
    {
      name: 'footerItems',
      type: 'NavRailItem[]',
      description: 'Pinned to the bottom of the rail when it has a height (h-full in a row layout): settings, help. Same shape as items.',
    },
    { name: 'header', type: 'ReactNode', description: 'Sits above the items: a product mark, a workspace avatar.' },
    {
      name: 'renderLink',
      type: '(props: LinkRenderProps) => ReactNode',
      default: 'a plain anchor',
      description:
        "Pass your router's link component here. Map href to its own prop, and pass className, aria-current and onClick through. Return one element, or the item loses its tooltip.",
    },
    {
      name: 'className',
      type: 'string',
      description: 'Added to the root classes. Where two Tailwind utility classes clash, the later one wins.',
    },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'The nav element.' },
  ],
  traits: [],
  keyboard: [
    { key: 'Tab', does: 'Moves through whatever you pass in header, then each item from top to bottom, then the footer items. The item with focus shows its label in a tooltip to its right.' },
    { key: 'Enter', does: 'On a link item, follows it. On a button item, runs its onSelect, and focus stays on the item.' },
    { key: 'Space', does: 'On a button item, runs its onSelect when the key is released, as Enter does; focus stays on the item. On a link item, Space scrolls the page instead, as on any link.' },
    { key: 'Escape', does: "Hides the focused item's tooltip; focus stays on the item." },
  ],
  rules: [
    {
      id: 'mark-current-section',
      level: 'must',
      statement: 'Mark the open section current, and keep the `Sidebar` beside it in step.',
    },
    {
      id: 'four-to-eight-sections',
      level: 'should',
      statement: 'Keep it to four to eight sections, each with a label of one short word, eight letters at most.',
    },
    {
      id: 'settings-in-footer',
      level: 'should',
      statement: 'Put settings and help in `footerItems`, so the main sections stay at the top.',
    },
    {
      id: 'no-section-pages',
      level: 'should-not',
      statement: 'Put pages of one section here, because they belong in the `Sidebar`.',
    },
    {
      id: 'no-zero-or-double-badge',
      level: 'should-not',
      statement: "Show a count of zero, or a dot and a count together; leave the one you don't need off.",
    },
    {
      id: 'no-icon-only-items',
      level: 'must-not',
      statement: 'Rely on icons alone, because every item keeps its label.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/organisms/nav-rail/NavRail.tsx',
          note: 'TypeScript rejects an item without `label`, which the rail always draws under the icon; an empty string still compiles',
        },
      ],
    },
  ],
}
