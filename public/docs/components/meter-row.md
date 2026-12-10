# MeterRow

> A ranked-list row: a label at the left, its value at the right in the data font, and a 2px bar under both showing the value against the list’s max. MeterBar is the bar on its own; MeterAxis puts tick labels under a list of rows.

- **Other names:** Bar list, Ranked list
- **Also on this page:** `MeterAxis`, `MeterBar`
- Molecule. Source: `src/components/molecules/meter-row/MeterRow.tsx`
- Rendered docs page: `/components/meter-row`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A ranked list of values against one max, such as the busiest warehouses or the spend per project.
- **SHOULD NOT** · A trend over time. Use [ChartPanel](chart-panel.md) instead when the values change over time and need axes and a table. Use [Sparkline](sparkline.md) instead when only the shape of a recent trend matters.
- **SHOULD NOT** · Progress toward a goal. Use [Progress](progress.md) instead when one value moves toward a goal or a limit.

## Import

```tsx
import { MeterAxis, MeterBar, MeterRow } from 'src/components/molecules/meter-row/MeterRow'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `ReactNode` |  | Required. The row’s name. |
| `value` | `number` |  | Required. The raw value the bar is drawn from. |
| `max` | `number` |  | Required. The value of a full bar: the largest in the list, or a fixed cap. |
| `display` | `ReactNode` | `String(value)` | The value as shown: "12.4K", "€1,200". |
| `color` | `CategoryColor` | `'gray'` | The bar colour. Use about five categories at most in one view; never as an accent. |
| `scale` | `'linear' \| 'log'` | `'linear'` | log for values that span orders of magnitude; pair it with a MeterAxis. |
| `scale (MeterAxis)` | `'linear' \| 'log'` | `'log'` | The axis scale. Give it the same scale as the rows above it. |
| `state` | `'active' \| 'rest' \| 'pending'` | `'rest'` | Text brightness: active for the live row, pending for one not started. |
| `href` | `string` |  | Makes the row one link, named by the label. |
| `renderLink` | `(props: LinkRenderProps) => ReactNode` |  | Renders the link, for a router. Defaults to a plain a element. |
| `onActivate` | `() => void` |  | Makes the row one button, named by the label. Ignored when href is set. |
| `className` | `string` |  | Merged with the component's classes (on MeterRow, MeterBar or MeterAxis). |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the row div. |
| `ticks (MeterAxis)` | `number[]` | `powers of ten from 1K to max` | The tick values under the rows. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `scale` on `MeterRow`, `MeterBar`

How a value maps to a bar length.

| Value | Meaning | Use when |
|---|---|---|
| `linear` (default) | Length grows in proportion to the value: twice the value, twice the bar. | The values are within one order of magnitude, so the small ones stay visible. |
| `log` | Length grows with the logarithm: each tenfold step adds the same length. | The values span several orders of magnitude, such as 12 against 40,000 requests. Pair the rows with a MeterAxis. |

### `scale` on `MeterAxis`

How the ticks are spaced along the axis. It defaults to log, unlike the rows: give it the scale of the rows above it.

| Value | Meaning | Use when |
|---|---|---|
| `log` (default) | Puts each tick where a log-scale bar of that value would end, so powers of ten sit evenly apart. | The rows above use scale="log", which is when an axis helps most. |
| `linear` | Puts each tick where a linear-scale bar of that value would end, in proportion to the value. | The rows above use the linear scale. |

### `color` on `MeterRow`, `MeterBar`

The bar’s colour, from the category colours: it says which group the row belongs to, never good or bad. Use about five at most in one view, and never as an accent.

| Value | Meaning | Use when |
|---|---|---|
| `gray` (default) | A category hue with no status meaning, and the quietest of the ten. | A catch-all group such as Other or Unsorted, or the category got gray from CATEGORY_COLORS. |
| `brown` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `orange` | A category hue with no status meaning: orange here is not the brand signal. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `yellow` | A category hue with no status meaning: yellow here is not a warning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `green` | A category hue with no status meaning: green here is not a success. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `teal` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `blue` | A category hue with no status meaning: blue here is not information or progress. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `purple` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `pink` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `red` | A category hue with no status meaning: red here is not an error. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `state`: How bright the row’s text is, for where the row stands in a running process. The bar is not changed.
  - `rest` (default): The ordinary text colour of a row that is neither live nor waiting.
  - `active`: The active text colour, for the row that is live now.
  - `pending`: The pending text colour, for a row that has not started yet.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the row when it has href or onActivate: the label is the one stop, and its focus ring is drawn round the whole row. A row with neither is plain text and is skipped, and the value and the bar are never stops. |
| `Enter` | With href, follows the link. With onActivate, runs it as the key goes down, and focus stays on the row. |
| `Space` | With onActivate, runs it when the key is released, and focus stays on the row. With href, Space scrolls the page instead, as on any link. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type MeterScale = 'linear' | 'log'
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Parcels per site, linear

```tsx
const ROWS = [
  { label: 'North depot', value: 1240, display: '1,240' },
  { label: 'Harbour store', value: 860, display: '860' },
  { label: 'East yard', value: 410, display: '410' },
  { label: 'Hill annex', value: 95, display: '95' },
]

<div className="w-full max-w-sm">
  {ROWS.map((row, index) => (
    <MeterRow key={row.label} {...row} max={1240} color="blue" state={index === 0 ? 'active' : 'rest'} />
  ))}
</div>
```

### Spend per project, log scale with an axis

```tsx
const SPEND = [
  { label: 'Spring restock', value: 182000, display: '182K' },
  { label: 'Warehouse move', value: 24500, display: '24.5K' },
  { label: 'Label printer', value: 3100, display: '3.1K' },
]

<div className="w-full max-w-sm">
  {SPEND.map(row => (
    <MeterRow key={row.label} {...row} max={200000} scale="log" color="teal" href={`#${row.label}`} />
  ))}
  <MeterAxis max={200000} className="mt-1" />
</div>
```

### States: active, rest, pending

```tsx
<div className="w-full max-w-sm">
  <MeterRow label="Packing" value={8} max={10} state="active" />
  <MeterRow label="Picking" value={5} max={10} />
  <MeterRow label="Loading" value={0} max={10} state="pending" />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Sort the rows by value. (meter-row#sort-by-value)
- **SHOULD** · Use one colour for one list unless the colours mean groups. (meter-row#one-colour-per-list)
- **SHOULD** · Use the log scale with a `MeterAxis` when the top value dwarfs the rest. (meter-row#log-scale-for-outliers)
- **SHOULD NOT** · Use signal orange for the bars, because categories say "same group" and the accent says "act here". (meter-row#no-signal-orange-bars)
- **SHOULD NOT** · Change the row size to show state; change its brightness instead. (meter-row#no-size-for-state)

## Anatomy

- **Label**: Saira, 14px. Becomes a link or a button stretched over the row with href or onActivate.
- **Value**: The formatted value in the data font (mono, tabular figures).
- **Bar**: A 2px bar on the border.hairline track, in a category text colour (every one passes 3:1 in both themes). Hidden from screen readers: the value says it.
- **State**: Brightness, never size: text.active, text.rest or text.pending.
