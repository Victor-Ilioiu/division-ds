# ChartPanel

> One chart in a card. A sentence says what it shows, and the same numbers sit in a table. The data below is sample data.

- **Other names:** Chart, Graph
- Organism. Source: `src/components/organisms/chart-panel/ChartPanel.tsx`
- Rendered docs page: `/components/chart-panel`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · One chart, such as a line over time, bars by category, a donut of one whole or a radar of several measures, with a summary sentence and the numbers as a table.
- **SHOULD NOT** · One number and its change. Use [Stat](stat.md) instead when one number and how it has moved is the whole message.
- **SHOULD NOT** · One score from 0 to 100. Use [ScoreRing](score-ring.md) instead when the value is a single score read against good and bad bands.
- **SHOULD NOT** · Two measures on two scales, which need two panels.

### Similar components

- Use [Sparkline](sparkline.md) instead when only the shape of a recent series matters, in a small space.
- Use [MeterRow](meter-row.md) instead when values are ranked against one max, as a list.
- Use [KnowledgeGraph](knowledge-graph.md) instead when the data is notes and the links between them, not values.

## Import

```tsx
import { ChartPanel } from 'src/components/organisms/chart-panel/ChartPanel'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` |  | Required. The panel's heading and its name. |
| `summary` | `string` |  | Required. One sentence, the chart's caption. |
| `kind` | `'line' \| 'bar' \| 'donut' \| 'radar'` |  | Required. Line for change over time. Bar to compare categories. Donut for parts of one whole (one series, a slice per row). Radar for several measures of one or two things (an axis per row). |
| `data` | `Row[]` |  | Required. One object per category. |
| `xKey` | `keyof Row` |  | Required. The category. Its values must be unique. |
| `xLabel` | `string` |  | Required. The header of the table's first column. |
| `series` | `[ChartSeries] \| [ChartSeries, ChartSeries]` |  | Required. One or two series, coloured chart.series-1 then chart.series-2. Passing a third is a type error, and so is a ChartSeries.key that isn't one of Row's own numeric columns. |
| `area` | `boolean` | `false` | Line only. Fills under each line with a gradient of its colour that fades to nothing. |
| `curve` | `'linear' \| 'smooth'` | `'linear'` | Line only. smooth draws a monotone curve, so it never overshoots a data point. |
| `grid` | `boolean` | `true` | The dashed horizontal grid (on a radar, its web). false also drops the axis lines but keeps the tick labels. |
| `size` | `'md' \| 'sm'` | `'md'` | sm is the stat-card size: a short sparkline with no axes or grid, and the caption under it. Pair it with headline. |
| `headline` | `string` |  | A formatted figure printed large under the title. |
| `centerLabel` | `string` |  | Donut only. The caption under the total in the centre of the ring. |
| `formatValue` | `(value: number) => string` | `Intl.NumberFormat('en-IE')` | Formats numbers in the tooltip and the table. It formats the y-axis too, unless you give formatAxisValue. |
| `formatAxisValue` | `(value: number) => string` | `formatValue` | Formats only the y-axis tick labels. Use a shorter, compact formatter when formatValue's output is too wide for the axis. SpendChart's compact euro formatter is one example. |
| `axisWidth` | `number` | `automatic` | An override for the width the y-axis reserves, in px (pixels). By default the axis sizes itself to its widest formatted tick label, never narrower than 48, so a currency symbol is never cut off. Set it only to line up the axes of several panels. |
| `bands` | `{ from: string \| number; to: string \| number; label?: string }[]` | `[]` | Line and bar only. Shades stretches of the x-axis, such as night hours on a 24-hour chart. from and to are x-axis values (values of xKey), both included. When from comes after to in the data, the band wraps past the end: 22:00 to 06:00 shades 22:00 to the last point and the first point to 06:00. A band naming a value that isn't in the data is skipped. Every band is listed under the chart with its label, so screen readers hear it too. |
| `limits` | `{ value: number; label?: string }[]` | `[]` | Line and bar only, not at size sm. Draws a dashed horizontal line at a y value, such as an alert limit of 35 µg/m³. The y-axis grows to include it, so a limit above every data point stays in view. Every limit is listed under the chart with its label and its value formatted by formatValue, so screen readers hear it too. |
| `headingLevel` | `2 \| 3 \| 4` | `3` | Pick the level that fits the page's heading outline. |
| `className` | `string` |  | Merged with the Card classes. Later Tailwind utilities win. |
| `ref` | `Ref<HTMLElement>` |  | Points at the section element. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `kind`

Which chart draws the rows. The title, summary and "Show as table" disclosure stay the same for every kind.

| Value | Meaning | Use when |
|---|---|---|
| `line` | One or two lines across the categories, with an optional area fill and a smooth curve. | Showing change over time, such as requests per hour or spend per month. |
| `bar` | A bar per category for each series, side by side when there are two. | Comparing separate categories, such as spend per team. |
| `donut` | A ring with a slice per row, from the first series only, and the total in the centre. The table adds a Share column. | Showing the parts of one whole, such as how a budget splits across a few groups. |
| `radar` | A web with an axis per row, one filled shape per series. | Comparing several measures of one or two things, such as scores across five qualities. |

### `size`

How much chart the panel draws.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | The full chart, with axes, the grid and any limit lines. | The chart is the content: a dashboard panel someone reads in detail. |
| `sm` | The stat-card size: a short sparkline with no axes or grid, and the caption under it. Limits are not drawn. | A card about one figure, set in headline, where the chart only shows the trend behind it. |

### `curve`

How a line chart joins its points. Line only.

| Value | Meaning | Use when |
|---|---|---|
| `linear` (default) | Straight segments from point to point, so every change reads exactly as measured. | Most line charts, and any where the exact turn at each point matters. |
| `smooth` | A monotone curve through the points, which never overshoots a data point. | A softer trend line, such as a sparkline or a series with many points, where the overall shape matters more than each step. |

### `headingLevel`

Which heading element the panel title renders. The look stays the same at every level; pick the one that fits the page outline.

| Value | Meaning | Use when |
|---|---|---|
| `3` (default) | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `2` | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `area` | Fills under each line with a gradient of its colour that fades to nothing. Line only; the line on top still carries the value. | A line chart that should read as volume, such as traffic over a day, or a sparkline in a stat card. |
| `grid` | Draws the dashed horizontal grid and the axis lines (on a radar, its web). false drops both and keeps the tick labels. Line and bar charts at size sm leave it out anyway. | On by default. Turn it off when the panel sits among other cards and the shape of the data matters more than reading off exact values. |

## Combinations

Props that must not be passed together, or that only work together. Under MUST NOT and SHOULD NOT, the first prop with any prop after "with" is wrong; under MUST and SHOULD, the first prop needs one of them beside it. The same list is `combos` in `manifest/components.json`, and in a project that uses the components `npx division-ds check` reports every one held by the types or by the check.

### MUST · `curve` with `kind="line"`

Only a line chart joins points, so `curve` on a bar, donut or radar chart changes nothing. Not held by the types: `npx division-ds check` and the MCP tool `validate_code` report it.

Wrong:

```tsx
<ChartPanel
  title="Returns by category"
  summary="Parts have the most returns (26), then replicas (18)."
  kind="bar"
  curve="smooth"
  data={[
    { category: 'Parts', returns: 26 },
    { category: 'Replicas', returns: 18 },
  ]}
  xKey="category"
  xLabel="Category"
  series={[{ key: 'returns', label: 'Returns' }]}
/>
```

Right:

```tsx
<ChartPanel
  title="Returns by category"
  summary="Parts have the most returns (26), then replicas (18)."
  kind="bar"
  data={[
    { category: 'Parts', returns: 26 },
    { category: 'Replicas', returns: 18 },
  ]}
  xKey="category"
  xLabel="Category"
  series={[{ key: 'returns', label: 'Returns' }]}
/>
```

### MUST · `area` with `kind="line"`

Only a line chart has an area under it to fill, so `area` on a bar, donut or radar chart changes nothing. Not held by the types: `npx division-ds check` and the MCP tool `validate_code` report it.

Wrong:

```tsx
<ChartPanel
  title="Visits this week"
  summary="Visits peaked on Saturday at 3,890."
  kind="bar"
  area
  data={[
    { day: 'Fri', visits: 2410 },
    { day: 'Sat', visits: 3890 },
    { day: 'Sun', visits: 3120 },
  ]}
  xKey="day"
  xLabel="Day"
  series={[{ key: 'visits', label: 'Visits' }]}
/>
```

Right:

```tsx
<ChartPanel
  title="Visits this week"
  summary="Visits peaked on Saturday at 3,890."
  kind="line"
  area
  data={[
    { day: 'Fri', visits: 2410 },
    { day: 'Sat', visits: 3890 },
    { day: 'Sun', visits: 3120 },
  ]}
  xKey="day"
  xLabel="Day"
  series={[{ key: 'visits', label: 'Visits' }]}
/>
```

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Skips the chart, which is hidden from assistive tech and never a stop, and moves focus to Show as table. With the table shown, Tab goes on to the table's scroll region, its only stop: it has no sort buttons or checkboxes. |
| `Enter` | On Show as table, shows the table under the button, or hides it again. The button says which (expanded or collapsed), and focus stays on it either way. |
| `Space` | On Show as table, does what Enter does, when the key is released: the table shows or hides, and focus stays on the button. |
| `ArrowLeft` | With the table shown and its scroll region focused, scrolls the table left when it is wider than the panel. Focus stays on the region. |
| `ArrowRight` | With the table shown and its scroll region focused, scrolls the table right when it is wider than the panel. Focus stays on the region. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type ChartSeries<Row> = { key: NumericKey<Row>; label: string }
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Line, two series

```tsx
type Week = { week: string; online: number; store: number }

const WEEKS: Week[] = [
  { week: 'W1', online: 118, store: 150 },
  { week: 'W2', online: 149, store: 172 },
  { week: 'W3', online: 168, store: 158 },
  { week: 'W4', online: 141, store: 131 },
  { week: 'W5', online: 126, store: 128 },
  { week: 'W6', online: 174, store: 150 },
  { week: 'W7', online: 231, store: 141 },
  { week: 'W8', online: 183, store: 122 },
  { week: 'W9', online: 139, store: 149 },
  { week: 'W10', online: 162, store: 185 },
  { week: 'W11', online: 196, store: 163 },
  { week: 'W12', online: 170, store: 140 },
]

<ChartPanel<Week>
  title="Weekly orders"
  summary="Online orders peaked three times in twelve weeks, highest at 231 in week 7; in-store orders peaked highest at 185 in week 10."
  kind="line"
  area
  curve="smooth"
  data={WEEKS}
  xKey="week"
  xLabel="Week"
  series={[
    { key: 'online', label: 'Online' },
    { key: 'store', label: 'In store' },
  ]}
  headingLevel={4}
/>
```

### Bar, one series

```tsx
type Category = { category: string; returns: number }

const RETURNS: Category[] = [
  { category: 'Replicas', returns: 18 },
  { category: 'Optics', returns: 11 },
  { category: 'Parts', returns: 26 },
  { category: 'Ammo', returns: 7 },
  { category: 'Tactical', returns: 4 },
]

<ChartPanel<Category>
  title="Returns by category"
  summary="Parts have the most returns (26), then replicas (18); tactical equipment has the fewest (4)."
  kind="bar"
  data={RETURNS}
  xKey="category"
  xLabel="Category"
  series={[{ key: 'returns', label: 'Returns' }]}
  headingLevel={4}
/>
```

### Area under a smooth line

```tsx
type Day = { day: string; visits: number; orders: number }

const DAYS: Day[] = [
  { day: 'Mon', visits: 1840, orders: 61 },
  { day: 'Tue', visits: 2960, orders: 104 },
  { day: 'Wed', visits: 2210, orders: 74 },
  { day: 'Thu', visits: 1720, orders: 55 },
  { day: 'Fri', visits: 2650, orders: 92 },
  { day: 'Sat', visits: 3890, orders: 141 },
  { day: 'Sun', visits: 3120, orders: 118 },
]

<ChartPanel<Day>
  title="Visits this week"
  summary="Visits peaked on Tuesday at 2,960, fell to a Thursday low of 1,720, then peaked higher on Saturday at 3,890."
  kind="line"
  area
  curve="smooth"
  data={DAYS}
  xKey="day"
  xLabel="Day"
  series={[{ key: 'visits', label: 'Visits' }]}
  headline="18,390"
  headingLevel={4}
/>
```

### No grid lines: only the labels along the axes

```tsx
type Week = { week: string; online: number; store: number }

const WEEKS: Week[] = [
  { week: 'W1', online: 118, store: 150 },
  { week: 'W2', online: 149, store: 172 },
  { week: 'W3', online: 168, store: 158 },
  { week: 'W4', online: 141, store: 131 },
  { week: 'W5', online: 126, store: 128 },
  { week: 'W6', online: 174, store: 150 },
  { week: 'W7', online: 231, store: 141 },
  { week: 'W8', online: 183, store: 122 },
  { week: 'W9', online: 139, store: 149 },
  { week: 'W10', online: 162, store: 185 },
  { week: 'W11', online: 196, store: 163 },
  { week: 'W12', online: 170, store: 140 },
]

<ChartPanel<Week>
  title="Weekly orders, gridless"
  summary="Online orders peaked three times in twelve weeks, highest at 231 in week 7; in-store orders peaked highest at 185 in week 10."
  kind="line"
  area
  curve="smooth"
  grid={false}
  data={WEEKS}
  xKey="week"
  xLabel="Week"
  series={[
    { key: 'online', label: 'Online' },
    { key: 'store', label: 'In store' },
  ]}
  headingLevel={4}
/>
```

### A shaded band: night hours on a 24-hour series (the band wraps past midnight)

```tsx
type Hour = { hour: string; pm25: number }

const PM25 = [9, 8, 7, 7, 8, 11, 17, 26, 31, 24, 18, 15, 14, 13, 14, 16, 21, 29, 34, 27, 19, 14, 11, 10]

const HOURS: Hour[] = PM25.map((pm25, hour) => ({ hour: `${String(hour).padStart(2, '0')}:00`, pm25 }))

<ChartPanel<Hour>
  title="Fine particles today"
  summary="PM2.5 peaked at the morning and evening rush hours, 31 and 34 µg/m³, and stayed lowest overnight."
  kind="line"
  area
  curve="smooth"
  data={HOURS}
  xKey="hour"
  xLabel="Hour"
  series={[{ key: 'pm25', label: 'PM2.5 (µg/m³)' }]}
  bands={[{ from: '22:00', to: '06:00', label: 'Night' }]}
  limits={[{ value: 35, label: 'Alert limit (µg/m³)' }]}
  headingLevel={4}
/>
```

### Small: stat cards, each with a sparkline (a tiny line chart with no axes)

```tsx
type Week = { week: string; online: number; store: number }

type Day = { day: string; visits: number; orders: number }

const WEEKS: Week[] = [
  { week: 'W1', online: 118, store: 150 },
  { week: 'W2', online: 149, store: 172 },
  { week: 'W3', online: 168, store: 158 },
  { week: 'W4', online: 141, store: 131 },
  { week: 'W5', online: 126, store: 128 },
  { week: 'W6', online: 174, store: 150 },
  { week: 'W7', online: 231, store: 141 },
  { week: 'W8', online: 183, store: 122 },
  { week: 'W9', online: 139, store: 149 },
  { week: 'W10', online: 162, store: 185 },
  { week: 'W11', online: 196, store: 163 },
  { week: 'W12', online: 170, store: 140 },
]

const DAYS: Day[] = [
  { day: 'Mon', visits: 1840, orders: 61 },
  { day: 'Tue', visits: 2960, orders: 104 },
  { day: 'Wed', visits: 2210, orders: 74 },
  { day: 'Thu', visits: 1720, orders: 55 },
  { day: 'Fri', visits: 2650, orders: 92 },
  { day: 'Sat', visits: 3890, orders: 141 },
  { day: 'Sun', visits: 3120, orders: 118 },
]

<ChartPanel<Day>
  title="Visits"
  headline="18,390"
  summary="Two peaks: Tuesday, then a higher Saturday."
  kind="line"
  area
  curve="smooth"
  size="sm"
  data={DAYS}
  xKey="day"
  xLabel="Day"
  series={[{ key: 'visits', label: 'Visits' }]}
  headingLevel={4}
/>
<ChartPanel<Day>
  title="Orders"
  headline="670"
  summary="Saturday took 141, the most of the week."
  kind="bar"
  size="sm"
  data={DAYS}
  xKey="day"
  xLabel="Day"
  series={[{ key: 'orders', label: 'Orders' }]}
  headingLevel={4}
/>
<ChartPanel<Week>
  title="Online orders"
  headline="170"
  summary="Three peaks in twelve weeks; the highest, 231, in week 7."
  kind="line"
  area
  curve="smooth"
  size="sm"
  data={WEEKS}
  xKey="week"
  xLabel="Week"
  series={[{ key: 'online', label: 'Online' }]}
  headingLevel={4}
/>
```

### Donut with a centre total

```tsx
type Slice = { channel: string; orders: number }

const CHANNELS: Slice[] = [
  { channel: 'Web shop', orders: 412 },
  { channel: 'Field store', orders: 236 },
  { channel: 'Club orders', orders: 148 },
  { channel: 'Marketplace', orders: 87 },
  { channel: 'Phone', orders: 41 },
]

<ChartPanel<Slice>
  title="Orders by channel"
  summary="The web shop took 412 of 924 orders this month, nearly half; phone orders are 4%."
  kind="donut"
  data={CHANNELS}
  xKey="channel"
  xLabel="Channel"
  series={[{ key: 'orders', label: 'Orders' }]}
  centerLabel="Orders"
  headingLevel={4}
/>
```

### Radar, two series

```tsx
type Profile = { measure: string; m4: number; ak: number }

const PROFILES: Profile[] = [
  { measure: 'Range', m4: 78, ak: 64 },
  { measure: 'Accuracy', m4: 82, ak: 70 },
  { measure: 'Rate of fire', m4: 74, ak: 86 },
  { measure: 'Weight', m4: 58, ak: 44 },
  { measure: 'Reliability', m4: 70, ak: 90 },
  { measure: 'Upgrades', m4: 92, ak: 62 },
]

<ChartPanel<Profile>
  title="Replica profiles"
  summary="The M4 replica leads on range, accuracy and upgrades; the AK replica on rate of fire and reliability."
  kind="radar"
  data={PROFILES}
  xKey="measure"
  xLabel="Measure"
  series={[
    { key: 'm4', label: 'M4 replica' },
    { key: 'ak', label: 'AK replica' },
  ]}
  headingLevel={4}
/>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Write the summary as the finding, not just a description of the axes. (chart-panel#summary-is-finding)
- **SHOULD** · Use a line for change over time and bars to compare categories. (chart-panel#line-or-bars)
- **SHOULD** · Keep to two series, and give a third its own panel. (chart-panel#two-series-max)
  - Checked by: the type checker, on `src/components/organisms/chart-panel/ChartPanel.tsx` (TypeScript rejects a third series: `series` is a tuple of one or two).
- **SHOULD** · Use `size="sm"` with a `headline` for a stat card; the caption and the table stay. (chart-panel#sm-for-stat-card)
- **SHOULD** · Use `bands` for context such as night hours or a sale, and give each one a label. (chart-panel#label-each-band)
- **SHOULD** · Past six slices, fold a donut's smallest slices into one Other row. (chart-panel#fold-small-slices)
- **MAY** · Rely on the second line series being dashed in print or greyscale, because it doesn't depend on colour alone. (chart-panel#rely-on-dashed-series)
- **SHOULD NOT** · Give a chart two y-axes, because two measures means two panels. (chart-panel#no-two-y-axes)
- **SHOULD NOT** · Colour a series with a status colour, because those colours mean state. (chart-panel#no-status-colour-series)
- **SHOULD NOT** · Put a number on every point, because the table has them all. (chart-panel#no-number-on-every-point)
- **SHOULD NOT** · Use a donut to compare categories over time, because that's a job for a line or bars. (chart-panel#no-donut-over-time)

## Anatomy

- **Title**: The panel's heading. It's also the accessible name, the name a screen reader announces for the panel.
- **Summary**: One sentence that works as the chart's caption: what a reader should take away.
- **Legend**: Names both series when there are two. With one series, the title names it. A donut lists every slice with its value and share.
- **Headline**: Optional. The figure the chart is about, printed large under the title.
- **Chart**: A line, bar, donut or radar chart, with a tooltip that follows the pointer. It's hidden from assistive tech (screen readers and similar tools), which get the table instead.
- **Centre total**: Donut only. The sum of the slices, with centerLabel under it.
- **Shaded ranges**: Optional, line and bar only. A quiet wash behind the chart for each band, listed under it with its label and range.
- **Show as table**: A button that opens and closes a DataTable with the same rows. It uses aria-expanded, an ARIA (Accessible Rich Internet Applications) attribute that tells screen readers whether it's open.
