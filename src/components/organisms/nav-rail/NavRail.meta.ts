import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'NavRail',
  title: 'Nav rail',
  tier: 'organisms',
  slug: 'nav-rail',
  summary:
    'A narrow bar, 64px wide, down the far left of an app. It holds the few sections of the whole app, each an icon over a short label. Picking one usually swaps the Sidebar beside it for that section’s pages.',
  useWhen: 'A narrow app-wide bar of 4–8 sections that each swap a sidebar.',
  notFor: 'Pages inside one section: use Sidebar.',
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
  keyboard: [
    { keys: ['Tab'], does: 'Moves through each item, top to bottom, then the footer items. Focus shows the label in a tooltip.' },
    { keys: ['Enter'], does: 'Follows a link item, or picks a button item.' },
    { keys: ['Space'], does: 'Picks a button item.' },
  ],
  dos: [
    'Keep it to four to eight sections, each with a label of one short word, eight letters at most.',
    'Mark the open section current, and keep the Sidebar beside it in step.',
    'Put settings and help in footerItems, so the main sections stay at the top.',
  ],
  donts: [
    "Don't put pages of one section here. They belong in the Sidebar.",
    "Don't show a count of zero, or a dot and a count together. Leave the one you don't need off.",
    "Don't rely on icons alone. Every item keeps its label.",
  ],
}
