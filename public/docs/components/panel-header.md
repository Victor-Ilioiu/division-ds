# PanelHeader

> The header bar of a dense panel: an optional numbered tag in the accent, a tracked uppercase title in the display font, and a quiet readout at the right in the data font.

- Molecule. Source: `src/components/molecules/panel-header/PanelHeader.tsx`
- Rendered docs page: `/components/panel-header`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Heading a panel on a dense, data-heavy screen where several panels sit side by side and are referred to by number.
- **SHOULD NOT** · A page title. Use [PageHeader](page-header.md) instead when the heading is the title of the page, its h1.
- **SHOULD NOT** · A card's own title, which is CardHeader.

## Import

```tsx
import { PanelHeader } from 'src/components/molecules/panel-header/PanelHeader'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `ReactNode` |  | Required. The panel’s title. |
| `index` | `number \| string` |  | The panel number shown in the tag. A number is padded to two digits ("01"). |
| `meta` | `ReactNode` |  | The right-aligned readout: "42 notes", "12:04". |
| `level` | `2 \| 3 \| 4 \| 5 \| 6` | `2` | The heading level of the title. Pick it from the page outline, not from the size. |
| `className` | `string` |  | Merged with the component's classes. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the root div. |
| `...rest` | `Omit<HTMLAttributes<HTMLDivElement>, 'title'>` |  | Every native div attribute except title. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `level`

Which heading element the title renders. The look stays the same at every level; pick it from the page outline, one below the heading the panel sits under.

| Value | Meaning | Use when |
|---|---|---|
| `2` (default) | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `3` | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |
| `5` | Renders an h5 element, so the outline a screen reader lists puts it at level 5. | It sits inside a part that has an h4. |
| `6` | Renders an h6 element, so the outline a screen reader lists puts it at level 6. | It sits inside a part that has an h5. |

## Keyboard

Takes no keyboard input. Not focusable: a title and a readout, with no controls of its own.

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Numbered, with a readout

```tsx
<div className="flex w-full max-w-md flex-col gap-4">
  <PanelHeader index={1} title="Open orders" meta="42 open" />
  <PanelHeader index={2} title="Shipments" meta="updated 12:04" />
</div>
```

### Title only, at level 3

```tsx
<div className="w-full max-w-md">
  <PanelHeader title="Warehouse stock" level={3} />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Number panels only when the numbers are stable and people refer to them. (panel-header#number-stable-panels)
- **SHOULD** · Keep the readout to one short value. (panel-header#short-readout)
- **SHOULD NOT** · Use the index tag as a status, because it is always the accent and it is the panel’s name. (panel-header#no-index-as-status)
- **MUST NOT** · Skip heading levels to get a smaller title. (panel-header#no-skipped-heading-levels)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line).

## Anatomy

- **Index tag**: Optional. The panel number on accent.signal.fill in accent.signal.ink (the primary Button’s gated pair). A number is padded to two digits.
- **Title**: A real heading (h2 by default): Oxanium, 14px, uppercase, tracked. It truncates before it pushes the readout out.
- **Readout**: Optional. Counts, a time or an id in the data font, text.secondary.
