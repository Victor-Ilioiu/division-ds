# PageHeader

> The top of a screen. It holds the page’s one h1 (the main, level-1 heading), and can add an eyebrow, a description, a breadcrumb trail and the page’s own actions at the far edge.

- **Other names:** Page title
- Molecule. Source: `src/components/molecules/page-header/PageHeader.tsx`
- Rendered docs page: `/components/page-header`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · The top of every screen, with its one h1, an eyebrow, a description, breadcrumbs and page actions.
- **SHOULD NOT** · A section inside a page. Use [SectionHeading](section-heading.md) instead when the heading opens a part of the page, not the page itself.

### Similar components

- Use [PanelHeader](panel-header.md) instead when the heading names one panel among several on a dense screen.

## Import

```tsx
import { PageHeader } from 'src/components/molecules/page-header/PageHeader'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` |  | Required. The page’s name, shown as its h1. |
| `eyebrow` | `ReactNode` |  | A short label above the title: the area the page belongs to. |
| `description` | `ReactNode` |  | One or two sentences under the title. |
| `actions` | `ReactNode` |  | The page’s own actions, usually one or two Buttons. The component lays out the row and its gap. |
| `breadcrumbs` | `ReactNode` |  | A Breadcrumbs element, drawn above the eyebrow. |
| `id` | `string` |  | Goes on the h1, not the wrapper, so main can point aria-labelledby at it. That ARIA (Accessible Rich Internet Applications) attribute lets the main area take its name from the heading. |
| `level` | `1 \| 2` | `1` | Use 2 only for a page-style header inside a page that already has its h1 (a pane, a tab panel). It looks the same either way. |
| `className` | `string` |  | Extra CSS classes, merged onto the outer element. When two Tailwind classes clash, the later one wins. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the outer element. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `level`

Which heading element the title renders. The look is the same at both levels; a screen’s own header is its h1.

| Value | Meaning | Use when |
|---|---|---|
| `1` (default) | Renders an h1 element, so the outline a screen reader lists puts it at level 1. | It is the screen’s own header, at the top of the page. Almost always. |
| `2` | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | A page-style header sits inside a page that already has its h1: a pane, a tab panel, a docs example. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through the links in the breadcrumbs you pass, then through the actions you pass, in that order: the trail comes first in the page. The header, its title, eyebrow and description are never stops, so a header with neither slot filled is passed over. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Title and description

```tsx
<PageHeader level={2} title="Orders" description="Every order from the last 90 days, newest first." />
```

### With an eyebrow and actions

```tsx
<PageHeader
  level={2}
  eyebrow="Operations"
  title="Inventory"
  description="Stock across both depots, counted at close of day."
  actions={
    <>
      <Button variant="secondary">Export</Button>
      <Button>Add replica</Button>
    </>
  }
/>
```

### Under a breadcrumb trail

```tsx
<PageHeader
  level={2}
  breadcrumbs={
    <Breadcrumbs
      items={[
        { label: 'Account', href: '#account' },
        { label: 'Settings', href: '#settings' },
        { label: 'Notifications' },
      ]}
    />
  }
  title="Notifications"
  description="What we send, and where."
  actions={<Button variant="secondary">Reset to defaults</Button>}
/>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Use one `PageHeader` per screen, at the top, inside `main`. (page-header#one-per-screen)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line ("One `PageHeader`, so one `h1`"); where it sits is not on the line).
- **MUST** · Give the h1 an `id` and use it to name `main` when the page has more than one landmark (a named region screen readers can jump to). (page-header#name-main-with-h1)
- **SHOULD** · Keep the eyebrow to the area’s name (“Operations”) and the title to the page’s, so the eyebrow names where the page sits and never repeats the title. (page-header#eyebrow-names-area)
- **SHOULD** · Put the page’s primary action last in the actions row, so it lands at the far edge. (page-header#primary-action-last)
- **SHOULD NOT** · Put the page’s filters or tabs in the `actions` slot, because they belong to the content under it. (page-header#no-filters-in-actions)
- **MUST NOT** · Pass `level={2}` to a screen's own `PageHeader`, because it is the screen's h1 (the examples on the docs page pass it only because that page has its own h1). (page-header#no-level-on-screen-header)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line: with `level={2}` the screen has no `h1`).
- **MUST NOT** · Use a `PageHeader` for a section inside a page, because a page has one h1 and every heading under it is a `SectionHeading` at the level the outline of headings needs. (page-header#no-page-header-for-sections)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line: one `PageHeader`, and section headings are `SectionHeading` at the level the outline needs).
- **MUST NOT** · Pass an array to `breadcrumbs`, because it is a slot that takes a `Breadcrumbs` element, which keeps its own `renderLink` and `maxItems`. (page-header#no-breadcrumbs-array)
  - Checked by: the type checker, on `src/components/molecules/page-header/PageHeader.tsx` (TypeScript rejects an array of crumb objects: `breadcrumbs` is a `ReactNode`; an array of elements still compiles).
- **MUST NOT** · Add a second h1 inside the description or the actions. (page-header#no-second-h1)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line ("One `PageHeader`, so one `h1`")).

### Example: page-header#no-level-on-screen-header

MUST NOT · Pass `level={2}` to a screen's own `PageHeader`, because it is the screen's h1 (the examples on the docs page pass it only because that page has its own h1).

Wrong:

```tsx
<PageHeader level={2} title="Orders" />
```

Right:

```tsx
<PageHeader title="Orders" />
```

### Example: page-header#no-page-header-for-sections

MUST NOT · Use a `PageHeader` for a section inside a page, because a page has one h1 and every heading under it is a `SectionHeading` at the level the outline of headings needs.

Wrong:

```tsx
<PageHeader title="Inventory" />
<PageHeader title="Low stock" />
```

Right:

```tsx
<PageHeader title="Inventory" />
<SectionHeading level={2} title="Low stock" />
```

### Example: page-header#no-breadcrumbs-array

MUST NOT · Pass an array to `breadcrumbs`, because it is a slot that takes a `Breadcrumbs` element, which keeps its own `renderLink` and `maxItems`.

Wrong:

```tsx
<PageHeader title="Inventory" breadcrumbs={[{ label: "Operations" }]} />
```

Right:

```tsx
<PageHeader title="Inventory" breadcrumbs={<Breadcrumbs items={[{ label: "Operations", href: "/ops" }, { label: "Inventory" }]} />} />
```

## Anatomy

- **Breadcrumbs**: Optional. A Breadcrumbs trail above everything else, first in reading order.
- **Eyebrow**: Optional. A small label: JetBrains Mono, 12px (pixels), semibold, uppercase, in text.muted. It's a paragraph above the h1 and isn't part of the heading's name.
- **Title**: The page’s h1. Oxanium, semibold, 24px, growing to 30px when the header gets 48rem or more of width (a rem is the base text size, usually 16px).
- **Description**: Optional. 16px body text in text.secondary, with lines no longer than 64 characters.
- **Actions**: Optional. The page’s own controls at the far edge, in a row with a 12px gap. The row drops under the title when it runs out of room.
