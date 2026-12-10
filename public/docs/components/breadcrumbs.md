# Breadcrumbs

> Shows where this page sits among the pages above it. The last level is the current page, shown as text. Every level above it is a link.

- **Other names:** Breadcrumb, Breadcrumb trail
- Molecule. Source: `src/components/molecules/breadcrumbs/Breadcrumbs.tsx`
- Rendered docs page: `/components/breadcrumbs`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Showing where a page sits in a hierarchy more than one level deep.
- **SHOULD NOT** · Steps in a sequence. Use [Stepper](stepper.md) instead when the trail is the steps of a flow, not the levels of a hierarchy.
- **SHOULD NOT** · A site with only one level of pages, where the trail would repeat the page title.

## Import

```tsx
import { Breadcrumbs, collapseCrumbs } from 'src/components/molecules/breadcrumbs/Breadcrumbs'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `Crumb[]` |  | { label, href? }. A level with no href shows as plain text. |
| `maxItems` | `number` |  | Collapse the trail when it has more levels than this. It never goes below 3. |
| `label` | `string` | `'Breadcrumb'` | The name of the nav landmark. |
| `className` | `string` |  | Merged onto the nav. |
| `renderLink` | `(props: LinkRenderProps) => ReactNode` | `a plain anchor` | How each linked level is drawn. Pass your router's link component to move between pages inside the app. |
| `ref` | `Ref<HTMLElement>` |  | Passed through to the nav DOM element. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus through the linked levels, first to last. The current page, a level without an href and the collapsed gap are not stops. |
| `Enter` | On a level: follows its link, through renderLink when you pass one. Focus then goes wherever the new page puts it. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type Crumb = { label: string; href?: string }
```

```ts
/** First item, a gap, then the last (maxItems - 1). Three is the floor: below it there is no
 *  middle left to collapse and the gap would replace the only context the trail gives. */
export function collapseCrumbs(items: Crumb[], maxItems?: number): (Crumb | 'gap')[]
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Default

```tsx
const TRAIL = [
  { label: 'Catalogue', href: '/catalogue' },
  { label: 'Optics', href: '/catalogue/optics' },
  { label: 'Holo sights', href: '/catalogue/optics/holo-sights' },
  { label: 'Prism holo sight' },
]

<Breadcrumbs items={TRAIL} label="Breadcrumb, default example" />
```

### Collapsed

```tsx
const DEPOT_TRAIL = [
  { label: 'Depot', href: '/depot' },
  { label: 'Region: North', href: '/depot/north' },
  { label: 'Site: Fell Beck', href: '/depot/north/fell-beck' },
  { label: 'Building: Stores', href: '/depot/north/fell-beck/stores' },
  { label: 'Bay 4', href: '/depot/north/fell-beck/stores/bay-4' },
  { label: 'Crate 118' },
]

<Breadcrumbs items={DEPOT_TRAIL} maxItems={3} label="Breadcrumb, collapsed" />
```

### A level that is not a page

```tsx
const MID_LEVEL_TRAIL = [
  { label: 'Catalogue', href: '/catalogue' },
  { label: 'Optics' },
  { label: 'Holo sights', href: '/catalogue/optics/holo-sights' },
]

<Breadcrumbs items={MID_LEVEL_TRAIL} label="Breadcrumb, mid-level example" />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Start from the top of the hierarchy, not from the home page, when the site has one obvious root. (breadcrumbs#start-at-root)
- **SHOULD** · Use the page's own heading text as its crumb. (breadcrumbs#crumb-is-heading)
- **SHOULD** · Collapse long trails on narrow layouts with `maxItems`. (breadcrumbs#collapse-with-max-items)
- **SHOULD NOT** · Use breadcrumbs for a sequence of steps, because that is a `Stepper`. (breadcrumbs#no-breadcrumbs-for-steps)
- **SHOULD NOT** · Put a breadcrumb trail on a page that is only one level deep. (breadcrumbs#no-trail-one-level-deep)
- **MUST NOT** · Make the current page a link. (breadcrumbs#no-link-current-page)

## Anatomy

- **nav**: A navigation landmark (a region screen readers can jump to) named 'Breadcrumb'.
- **ol**: An ordered list, because the order is the information.
- **Level**: A quiet Link.
- **Current page**: Text with aria-current=page, which tells screen readers it's the page you're on. Never a link to itself.
- **Separator**: A slash in monospaced type, marked aria-hidden so screen readers skip it.
- **Gap**: An ellipsis (…) when the middle levels are collapsed, read out as 'more levels' by screen readers. It isn't a button.
