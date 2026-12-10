# Navbar

> The top of a page: the brand, the main links and a few actions. When its container gets narrow, the links move into a menu sheet. Nothing gets cut off, and nothing is hidden for good.

- **Other names:** Top bar, App bar, Navigation bar
- Organism. Source: `src/components/organisms/navbar/Navbar.tsx`
- Rendered docs page: `/components/navbar`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · The top of a site, with the brand, up to about six main links and a few actions.
- **SHOULD NOT** · App navigation across many grouped pages. Use [Sidebar](sidebar.md) instead when there are many pages in groups, with icons and counts.

### Similar components

- Use [Footer](footer.md) instead when the links are secondary, such as legal pages, at the bottom of the site.
- Use [Tabs](tabs.md) instead when the sections are views of one page, not pages of their own.

## Import

```tsx
import { Navbar } from 'src/components/organisms/navbar/Navbar'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. The name screen readers give the navigation region. |
| `brand` | `ReactNode` |  | Required. The wordmark or logo, usually a link to the home page. |
| `items` | `NavbarItem[]` |  | Required. A link is { label, href, current }. A menu among the links is { label, menu, current }: menu lists { label, href, description } entries, opened from a dropdown on a wide bar and listed as a labelled group in the menu sheet on a narrow one. |
| `actions` | `ReactNode` |  | Controls on the right: icon buttons, a cart link, an account menu. Keep them small, because they stay visible at every width. |
| `renderLink` | `(props: LinkRenderProps) => ReactNode` | `a plain anchor` | Pass your router's link component here. Map href to its own prop, and pass className, aria-current and onClick through. |
| `menuLabel` | `string` | `'Menu'` | The menu button's name for screen readers, and the sheet's title. |
| `menuFooter` | `ReactNode` |  | Shown in the menu sheet under the links. Use it for an action that doesn't fit in actions on a narrow bar. Hide the matching copy in actions below the breakpoint by wrapping it in an element with the classes hidden @2xl:flex (hidden @4xl:flex when collapseBelow is '4xl'). |
| `collapseBelow` | `'2xl' \| '4xl'` | `'2xl'` | The bar's own width below which the links fold into the menu sheet: 2xl is 42rem, 4xl is 56rem. Pick the one at which the brand, every link and the actions still fit on one row with room to spare. |
| `className` | `string` |  | Added to the root classes. Where two Tailwind utility classes clash, the later one wins. |
| `ref` | `Ref<HTMLElement>` |  | The header element. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `collapseBelow`

The bar's own width below which the links fold into the menu sheet. It measures the bar, not the window.

| Value | Meaning | Use when |
|---|---|---|
| `2xl` (default) | Folds the links when the bar is narrower than 42rem. | A short set of links, so the brand, the links and the actions fit on one row down to 42rem. |
| `4xl` | Folds the links when the bar is narrower than 56rem. | Four or more links next to a labelled search, which would crowd the row below 56rem. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through the brand, then each link and menu button in the bar, then the actions. When the bar is narrower than collapseBelow, the links are hidden and the menu button after the actions takes their place. With the menu sheet open, Tab stays inside it, looping through its links, the menuFooter content and Close. |
| `Shift+Tab` | Moves focus back through the bar the same way. In the open menu sheet it loops from the first link back to Close, never out to the page. |
| `Enter` | On a link, follows it. On a menu's button in the bar, opens its dropdown with focus on the first entry; on an entry, follows that link, and the dropdown closes with focus back on its button. On the menu button, opens the menu sheet with focus on its first link. A link followed from the sheet closes it, and focus returns to the menu button. |
| `Space` | On a menu's button or the menu button, opens it as Enter does. On a dropdown entry, follows its link. On a plain link, Space scrolls the page instead, as on any link. |
| `ArrowDown` | On a menu button in the bar, opens its dropdown with focus on the first entry. In an open dropdown, moves focus to the next entry, stopping at the last. |
| `ArrowUp` | In an open dropdown, moves focus to the previous entry, stopping at the first. |
| `Home` | In an open dropdown, moves focus to its first entry. |
| `End` | In an open dropdown, moves focus to its last entry. |
| `Escape` | In an open dropdown, closes it and returns focus to its button. In the open menu sheet, closes the sheet and returns focus to the menu button. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type NavbarItem = NavbarLink | NavbarMenu
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Store navigation

```tsx
const ITEMS = [
  { label: 'Replicas', href: '#replicas' },
  { label: 'Optics', href: '#optics', current: true },
  { label: 'Parts', href: '#parts' },
  { label: 'Care', href: '#care' },
  { label: 'Field notes', href: '#field-notes' },
]

const BRAND = (
  <a
    href="#home"
    className="inline-flex items-center min-h-10 font-display font-bold uppercase tracking-[0.14em] text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]"
  >
    Hexline
  </a>
)

const ACTIONS = (
  <>
    <IconButton label="Search" variant="ghost">
      <Search aria-hidden="true" className="w-5 h-5" />
    </IconButton>
    <IconButton label="Cart, 2 items" variant="ghost" asChild>
      <a href="#cart">
        <ShoppingBag aria-hidden="true" className="w-5 h-5" />
      </a>
    </IconButton>
  </>
)

<Navbar label="Store navigation" brand={BRAND} items={ITEMS} actions={ACTIONS} />
```

### A menu among the links

```tsx
const ITEMS = [
  { label: 'Replicas', href: '#replicas' },
  { label: 'Optics', href: '#optics', current: true },
  { label: 'Parts', href: '#parts' },
  { label: 'Care', href: '#care' },
  { label: 'Field notes', href: '#field-notes' },
]

const BRAND = (
  <a
    href="#home"
    className="inline-flex items-center min-h-10 font-display font-bold uppercase tracking-[0.14em] text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]"
  >
    Hexline
  </a>
)

const ACTIONS = (
  <>
    <IconButton label="Search" variant="ghost">
      <Search aria-hidden="true" className="w-5 h-5" />
    </IconButton>
    <IconButton label="Cart, 2 items" variant="ghost" asChild>
      <a href="#cart">
        <ShoppingBag aria-hidden="true" className="w-5 h-5" />
      </a>
    </IconButton>
  </>
)

<Navbar
  label="Store navigation with a menu"
  brand={BRAND}
  items={[
    ...ITEMS.slice(0, 3),
    {
      label: 'Guides',
      menu: [
        { label: 'Sizing', href: '#sizing', description: 'Fit charts for every replica.' },
        { label: 'Returns', href: '#returns', description: 'Thirty days, no questions.' },
      ],
    },
  ]}
  actions={ACTIONS}
/>
```

### A narrow container

```tsx
const ITEMS = [
  { label: 'Replicas', href: '#replicas' },
  { label: 'Optics', href: '#optics', current: true },
  { label: 'Parts', href: '#parts' },
  { label: 'Care', href: '#care' },
  { label: 'Field notes', href: '#field-notes' },
]

const BRAND = (
  <a
    href="#home"
    className="inline-flex items-center min-h-10 font-display font-bold uppercase tracking-[0.14em] text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]"
  >
    Hexline
  </a>
)

const ACTIONS = (
  <>
    <IconButton label="Search" variant="ghost">
      <Search aria-hidden="true" className="w-5 h-5" />
    </IconButton>
    <IconButton label="Cart, 2 items" variant="ghost" asChild>
      <a href="#cart">
        <ShoppingBag aria-hidden="true" className="w-5 h-5" />
      </a>
    </IconButton>
  </>
)

<div className="max-w-sm">
  <Navbar label="Store navigation, narrow" brand={BRAND} items={ITEMS} actions={ACTIONS} />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Mark exactly one item as current. (navbar#one-current-item)
- **MUST** · Give each navbar its own label when a page has more than one. (navbar#label-each-navbar)
- **SHOULD** · Keep actions to icon buttons with names, or one short button. (navbar#few-actions)
- **SHOULD NOT** · Put more than about six links in the bar; group the rest under a page. (navbar#no-more-than-six-links)
- **SHOULD NOT** · Hide an action inside the menu that the bar shows at wide widths only. (navbar#no-action-only-in-menu)
- **MUST NOT** · Mark a link as current with colour alone, because the selected surface, the underline and `aria-current` all move with it. (navbar#no-colour-only-current)

## Anatomy

- **Header**: The page's banner landmark, a region screen readers can jump straight to, at the top level of the page.
- **Brand**: The wordmark or logo, usually a link to the home page.
- **Links**: A named navigation region. The current page sits on the neutral selected surface with a 2px signal underline, plus aria-current, an ARIA attribute (Accessible Rich Internet Applications, the labels screen readers rely on) that tells screen readers this is the page you are on.
- **Actions**: They stay visible at every width.
- **Menu**: When the container is narrower than 42rem (rem is a unit based on the root text size, usually 16 pixels), an icon button opens the same links in a Sheet. If the container widens past that breakpoint while the sheet is open, the sheet stays open. It doesn't close itself when the links reappear in the bar.
