# EmptyState

> What a list, a table or a page region shows when it has nothing in it: an icon, a title that names what is empty, a sentence on why, and the action that fills it.

- **Other names:** Zero state, Blank slate, No results
- Molecule. Source: `src/components/molecules/empty-state/EmptyState.tsx`
- Rendered docs page: `/components/empty-state`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A list, a table or a region with nothing in it, with the action that fills it.
- **SHOULD NOT** · A list that is still loading. Use [Skeleton](skeleton.md) instead when the content is on its way and its layout is known.
- **SHOULD NOT** · A failed load. Use [Alert](alert.md) instead when the load failed and the person needs to know why and to retry.

## Import

```tsx
import { EmptyState } from 'src/components/molecules/empty-state/EmptyState'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` |  | Required. What is empty, said plainly: “No orders yet”. |
| `level` | `2 \| 3 \| 4` |  | Required, with no default. The heading level the page's outline of headings needs at this point. |
| `description` | `ReactNode` |  | One or two sentences: why it's empty, or what fills it. |
| `icon` | `ReactNode` |  | A lucide icon element. The component sizes it and wraps it in a tile that screen readers skip (aria-hidden). |
| `actions` | `ReactNode` |  | One or two Buttons. The component lays out the row and its gap. |
| `size` | `'sm' \| 'md'` | `'md'` | md for a page region. sm inside a table, a card or a panel. |
| `framed` | `boolean` | `true` | The dashed frame. Turn it off where the container already draws an edge. |
| `className` | `string` |  | Extra CSS classes, merged onto the outer element. When two Tailwind classes clash, the later one wins. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the outer element. |
| `...rest` | `Omit<HTMLAttributes<HTMLDivElement>, 'title'>` |  | Any other div attribute, put on the outer element. role="status" goes here when nothing else on the page tells screen readers that the list has emptied. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `level`

Which heading element the title renders. Required, with no default: the page knows which level continues its outline here. The look stays the same.

| Value | Meaning | Use when |
|---|---|---|
| `2` | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `3` | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |

### `size`

How much room it takes: the padding, the icon tile and the title step.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | Generous padding, the larger icon tile and a larger title. | A page region, or a whole list or table that is empty. |
| `sm` | Tighter padding, a smaller icon tile and the base-size title. | Inside a table, a card or a panel, where the md version would crowd the container. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `framed` | A dashed hairline border around the whole block, which marks the area as an empty slot. On by default. | Keep it on in open page space. Turn it off where the container already draws an edge, such as a card or a table. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus through the buttons you pass in actions, in order. The empty state, its icon and its text never take focus, so without actions it has no stops. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### A page region, after a filter

```tsx
<EmptyState
  level={4}
  icon={<PackageSearch />}
  title="No replicas match"
  description="Nothing in stock matches all three filters. Remove one, or clear them and start again."
  actions={
    <>
      <Button>Clear filters</Button>
      <Button variant="secondary">Browse all replicas</Button>
    </>
  }
/>
```

### First use, one action

```tsx
<EmptyState
  level={4}
  icon={<Heart />}
  title="Your wishlist is empty"
  description="Save a replica from its page and it waits here, with its price and stock."
  actions={<Button variant="secondary">Browse replicas</Button>}
/>
```

### Small and unframed, inside a card

```tsx
<Card as="div" className="max-w-md">
  <CardBody>
    <EmptyState
      level={4}
      size="sm"
      framed={false}
      icon={<StickyNote />}
      title="No notes on this order"
      description="Notes added at the counter show up here."
    />
  </CardBody>
</Card>
```

### Title only

```tsx
<EmptyState level={4} size="sm" title="No returns yet" />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Pass `level`, because only the page knows what the empty region is: a whole page (an `h2`, under the `h1`), a section (`h3`) or a card (`h4`). (empty-state#set-heading-level)
  - Checked by: the type checker, on `src/components/molecules/empty-state/EmptyState.tsx` (TypeScript rejects an EmptyState without `level`, or with `level={1}`, and the `@ts-expect-error` lines in `EmptyState.test.tsx` fail the build if that stops; a level that compiles but skips one in the outline is not caught); then a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line, for a level that does not continue the outline).
- **MUST** · Show a failed load as an `Alert` in the `hostile` tone with a retry, not as an `EmptyState`. (division-ds#failed-load-alert)
- **SHOULD** · Use `size="sm"` and `framed={false}` inside a table, a card or a panel, because the container already draws an edge and the `md` padding is sized for a page region. (empty-state#small-unframed-in-containers)
- **SHOULD** · Name what is empty in the title (“No orders yet”), not the state (“Empty”). (empty-state#title-names-what-is-empty)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "States" line: an empty list says what is empty).
- **SHOULD** · Say in the description what fills it, or why a filter emptied it. (empty-state#description-says-what-fills-it)
- **SHOULD** · Offer the action that fixes it: “Clear filters” after a filter, “Browse replicas” on an empty wishlist. (empty-state#offer-the-fix)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "States" line: an empty list offers the action that fills it).
- **SHOULD NOT** · Use it for a list that's still loading, because nothing has been found yet; show a spinner or a skeleton. (empty-state#no-empty-state-while-loading)
- **SHOULD NOT** · Put more than two actions in it, because a third belongs on the page, not in the empty region. (empty-state#no-more-than-two-actions)
- **SHOULD NOT** · Add `role="status"` when a count on the page already announces the change, because a screen reader user would hear it twice. (empty-state#no-double-status)

### Example: empty-state#set-heading-level

MUST · Pass `level`, because only the page knows what the empty region is: a whole page (an `h2`, under the `h1`), a section (`h3`) or a card (`h4`).

Wrong:

```tsx
<EmptyState title="No orders yet" />
```

Right:

```tsx
<EmptyState level={2} title="No orders yet" />
```

### Example: empty-state#small-unframed-in-containers

SHOULD · Use `size="sm"` and `framed={false}` inside a table, a card or a panel, because the container already draws an edge and the `md` padding is sized for a page region.

Wrong:

```tsx
<Card><EmptyState level={3} title="No notes" /></Card>
```

Right:

```tsx
<Card><EmptyState level={3} size="sm" framed={false} title="No notes" /></Card>
```

## Anatomy

- **Frame**: A dashed edge in border.hairline-strong. It's the one border in the system that reads as an empty slot instead of a surface. Optional, through framed.
- **Icon tile**: Optional. A square on surface.sunken with a thin edge, holding a lucide icon in text.secondary. Screen readers skip it (aria-hidden), because the title already says what the icon would.
- **Title**: A heading element, h2 to h4. Oxanium, semibold, 18px (pixels) at md size and 16px at sm (small), in text.primary.
- **Description**: Optional. 14px body text in text.secondary, with lines no longer than 48 characters.
- **Actions**: Optional. One or two Buttons, centred, in a row that wraps onto a new line with a 12px gap.
