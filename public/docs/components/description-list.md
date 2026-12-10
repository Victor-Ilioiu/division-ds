# DescriptionList

> Pairs of a term and its value, all about one thing, in one to three columns. The columns drop away as the space they get narrows. It's a real dl (the HTML description list element): a label in a monospaced font over each value, and a thin line above each pair.

- **Other names:** Key-value list, Definition list, Property list
- Molecule. Source: `src/components/molecules/description-list/DescriptionList.tsx`
- Rendered docs page: `/components/description-list`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · The fixed fields of one record, such as serial, firmware, owner and dates.
- **SHOULD NOT** · Many records. Use [DataTable](data-table.md) instead when there is more than one record to compare.
- **SHOULD NOT** · One headline number. Use [Stat](stat.md) instead when one number and how it has moved is the point.

## Import

```tsx
import { DescriptionList } from 'src/components/molecules/description-list/DescriptionList'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `readonly DescriptionListItem[]` |  | Required. The pairs, in the order people read them. |
| `columns` | `1 \| 2 \| 3` | `1` | How many columns at full width. It drops to one when the container is narrower than 28rem. |
| `className` | `string` |  | On the container. |
| `ref` | `Ref<HTMLDivElement>` |  | Forwarded to the container. |
| `term (DescriptionListItem)` | `string` |  | Required. The field name: "Serial". |
| `description (DescriptionListItem)` | `ReactNode` |  | Required. Its value. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `columns`

How many columns the term and value pairs flow into at full width. The count follows the container’s width, not the screen’s, and drops to one when the container is narrow.

| Value | Meaning | Use when |
|---|---|---|
| `1` (default) | One pair under another in a single column, at every width. | A side panel, a Sheet, or a short list of a few fields. |
| `2` | Two columns once the container is wide enough, one below that. | A detail page with a dozen or so short fields, where one column leaves the right side empty. |
| `3` | Up to three columns in a wide container: two at medium width, one when narrow. | A full-width summary with many short values, such as a device’s specifications. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus through any links or buttons you put in the descriptions, pair by pair in source order. The list, its terms and plain-text descriptions are never stops. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type DescriptionListItem = {
  /** The name of the field: "Serial", "Last seen". Shown as a mono label. */
  term: string
  /** Its value: text, a Badge, a Link. */
  description: ReactNode
}
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### One column

```tsx
<div className="w-full max-w-sm">
  <DescriptionList
    items={[
      { term: 'Serial', description: 'HS-4471-B' },
      { term: 'Status', description: <Badge tone="ok">Online</Badge> },
      { term: 'Firmware', description: '2.8.1' },
      { term: 'Last seen', description: '15 Oct, 09:58' },
    ]}
  />
</div>
```

### Three columns, fewer as the container narrows

```tsx
<div className="w-full">
  <DescriptionList
    columns={3}
    items={[
      { term: 'Order', description: 'ORD-2291' },
      { term: 'Placed', description: '12 Oct 2026' },
      { term: 'Ships', description: '16 Oct 2026' },
      { term: 'Depot', description: 'Cluj, bay 4' },
      { term: 'Carrier', description: 'Regular courier' },
      { term: 'Weight', description: '22.1 kg' },
    ]}
  />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Order pairs the way someone reads the record: identity first, then state, then dates. (description-list#reading-order)
- **SHOULD** · Say "None" or "Not set" for an empty value rather than leaving the description blank. (description-list#say-none)
- **SHOULD** · Use two or three columns only for short values, because long text reads better in one. (description-list#columns-for-short-values)
- **SHOULD NOT** · Use it for a list of records, because that is what `DataTable` is for. (description-list#no-list-of-records)
- **SHOULD NOT** · Put a form field in a description, because a record people can edit is a form. (description-list#no-form-fields)
- **SHOULD NOT** · Repeat a term inside one list. (description-list#no-repeated-terms)

## Anatomy

- **Container**: A div with @container (a container query), so the columns follow the width of this box, not of the screen.
- **List**: A dl laid out as a grid: one column, two from 28rem wide, three from 42rem (as far as columns allows). A rem is the base text size, usually 16 pixels.
- **Pair**: A div holding one dt (the term) and one dd (its value), with a thin line above.
- **Term**: The dt, styled as a label: monospaced, uppercase, 11px (pixels).
- **Description**: The dd, in body text. It holds text, a Badge or a Link.
