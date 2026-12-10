# NavRail

> A narrow bar, 64px wide, down the far left of an app. It holds the few sections of the whole app, each an icon over a short label. Picking one usually swaps the Sidebar beside it for that section’s pages.

- **Other names:** Navigation rail, Icon rail
- Organism. Source: `src/components/organisms/nav-rail/NavRail.tsx`
- Rendered docs page: `/components/nav-rail`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A narrow app-wide bar of four to eight sections that each swap a sidebar.
- **SHOULD NOT** · Pages inside one section. Use [Sidebar](sidebar.md) instead when the links are pages inside one section, with labels and counts.

## Import

```tsx
import { NavRail } from 'src/components/organisms/nav-rail/NavRail'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- The root TooltipProvider (AppShell and DemoLayout mount it).

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. The name screen readers give the navigation region. |
| `items` | `NavRailItem[]` |  | Required. Each item has id (the key), label, icon, and either href (a link) or onSelect (a button), never both. Optionally current, count (a corner badge, capped at 99+, read as "<label>, <count>") and dot (a small signal square when there is no number, read as "<label>, new"). |
| `footerItems` | `NavRailItem[]` |  | Pinned to the bottom of the rail when it has a height (h-full in a row layout): settings, help. Same shape as items. |
| `header` | `ReactNode` |  | Sits above the items: a product mark, a workspace avatar. |
| `renderLink` | `(props: LinkRenderProps) => ReactNode` | `a plain anchor` | Pass your router's link component here. Map href to its own prop, and pass className, aria-current and onClick through. Return one element, or the item loses its tooltip. |
| `className` | `string` |  | Added to the root classes. Where two Tailwind utility classes clash, the later one wins. |
| `ref` | `Ref<HTMLElement>` |  | The nav element. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through whatever you pass in header, then each item from top to bottom, then the footer items. The item with focus shows its label in a tooltip to its right. |
| `Enter` | On a link item, follows it. On a button item, runs its onSelect, and focus stays on the item. |
| `Space` | On a button item, runs its onSelect when the key is released, as Enter does; focus stays on the item. On a link item, Space scrolls the page instead, as on any link. |
| `Escape` | Hides the focused item's tooltip; focus stays on the item. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type NavRailItem = {
  /** The React key; unique within the rail. */
  id: string
  /** Drawn under the icon, cut short with an ellipsis when it does not fit; the tooltip shows it whole. */
  label: string
  /** Drawn aria-hidden; the label carries the meaning. */
  icon: ReactNode
  /** A link… */
  href?: string
  /** …or a button (exactly one of the two). With href set, onSelect is ignored. */
  onSelect?: () => void
  current?: boolean
  /** A badge on the icon, capped at "99+"; read as "<label>, <count>" with the real number. Hidden at 0. */
  count?: number
  /** A small signal dot when there is no number, read as "<label>, new". Ignored while a count shows. */
  dot?: boolean
}
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Beside a Sidebar: each section in the rail swaps the column next to it

```tsx
type SectionId = 'inbox' | 'work' | 'agents' | 'chat'

const SECTIONS: { id: SectionId; label: string; icon: ReactNode }[] = [
  { id: 'inbox', label: 'Inbox', icon: <Inbox /> },
  { id: 'work', label: 'Work', icon: <Briefcase /> },
  { id: 'agents', label: 'Agents', icon: <Bot /> },
  { id: 'chat', label: 'Chat', icon: <MessageSquare /> },
]

const PAGES: Record<SectionId, SidebarGroup[]> = {
  inbox: [
    {
      title: 'Inbox',
      collapsible: false,
      items: [
        { label: 'Mentions', href: '#mentions', current: true, count: 2 },
        { label: 'Assigned to me', href: '#assigned' },
        { label: 'Archive', href: '#archive' },
      ],
    },
  ],
  work: [
    {
      title: 'Views',
      collapsible: false,
      items: [
        { label: 'My issues', href: '#my-issues', icon: <LayoutList />, current: true },
        { label: 'Board', href: '#board', icon: <LayoutList /> },
      ],
    },
    {
      title: 'Projects',
      items: [
        { label: 'Spring restock', href: '#spring-restock', icon: <Folder /> },
        { label: 'Warehouse move', href: '#warehouse-move', icon: <Folder /> },
      ],
    },
  ],
  agents: [
    {
      title: 'Agents',
      collapsible: false,
      items: [
        { label: 'Runs', href: '#runs', icon: <Sparkles />, current: true },
        { label: 'Skills', href: '#skills', icon: <Sparkles /> },
      ],
    },
  ],
  chat: [
    {
      title: 'Chats',
      collapsible: false,
      items: [
        { label: 'Today', href: '#today', current: true },
        { label: 'Earlier', href: '#earlier' },
      ],
    },
  ],
}

const FOOTER: NavRailItem[] = [
  { id: 'settings', label: 'Settings', icon: <Settings />, href: '#settings' },
  { id: 'help', label: 'Help', icon: <CircleHelp />, href: '#help' },
]

function ShellExample() {
  const [open, setOpen] = useState<SectionId>('work')
  const items: NavRailItem[] = SECTIONS.map(section => ({
    ...section,
    current: section.id === open,
    onSelect: () => setOpen(section.id),
  }))
  const title = SECTIONS.find(section => section.id === open)!.label
  return (
    <div className="flex h-96 w-full">
      <NavRail label="App sections" items={items} footerItems={FOOTER} className="h-full border-r border-[var(--color-border-hairline)]" />
      <div className="min-w-0 flex-1 max-w-64 pl-4 pt-2">
        <Sidebar label={`${title} pages`} groups={PAGES[open]} className="border-e-0" />
      </div>
    </div>
  )
}

<ShellExample />
```

### Badges: a count, a count past 99, a count on the current item and a dot

```tsx
const BADGES: NavRailItem[] = [
  { id: 'inbox', label: 'Inbox', icon: <Inbox />, href: '#inbox', count: 3 },
  { id: 'work', label: 'Work', icon: <Briefcase />, href: '#work', current: true, count: 12 },
  { id: 'agents', label: 'Agents', icon: <Bot />, href: '#agents', count: 128 },
  { id: 'chat', label: 'Chat', icon: <MessageSquare />, href: '#chat', dot: true },
]

<NavRail label="Sections with badges" items={BADGES} />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Mark the open section current, and keep the `Sidebar` beside it in step. (nav-rail#mark-current-section)
- **SHOULD** · Keep it to four to eight sections, each with a label of one short word, eight letters at most. (nav-rail#four-to-eight-sections)
- **SHOULD** · Put settings and help in `footerItems`, so the main sections stay at the top. (nav-rail#settings-in-footer)
- **SHOULD NOT** · Put pages of one section here, because they belong in the `Sidebar`. (nav-rail#no-section-pages)
- **SHOULD NOT** · Show a count of zero, or a dot and a count together; leave the one you don't need off. (nav-rail#no-zero-or-double-badge)
- **MUST NOT** · Rely on icons alone, because every item keeps its label. (nav-rail#no-icon-only-items)
  - Checked by: the type checker, on `src/components/organisms/nav-rail/NavRail.tsx` (TypeScript rejects an item without `label`, which the rail always draws under the icon; an empty string still compiles).

## Anatomy

- **nav**: The navigation region, 64px wide. Screen readers call it by the label prop.
- **Header**: Optional. Sits above the items: a product mark, a workspace avatar.
- **Item**: A link when it has href, a button when it has onSelect. An icon over a label in sentence case, 12px in the body font, the same size on every item; a label of up to eight letters (Settings) fits whole; a longer one ends in an ellipsis, and a tooltip on hover and on focus shows it whole. The current section gets the neutral selected surface, semibold text and a 2px signal-coloured bar on its inline-start edge, plus aria-current="page", which tells a screen reader this is where you are. Hover keeps the faint signal wash, so a hovered item and the current one never look alike.
- **Badge**: Optional. A count on the corner of the icon, capped at 99+. A screen reader hears the item as "Work, 3", with the real number even past 99. A count of 0 shows nothing.
- **Dot**: Optional. A small square in the signal colour when something is new but there is no number. Read as "Inbox, new".
- **Footer items**: Optional. A second list pinned to the bottom of the rail when the rail has a height: settings, help.
