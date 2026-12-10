# Stat

> One number that matters, and how it has moved. The number is the star of the show. The label is small, set in a monospaced font and kept quiet.

- **Other names:** KPI, Metric, Statistic
- Molecule. Source: `src/components/molecules/stat/Stat.tsx`
- Rendered docs page: `/components/stat`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · One headline number and how it has moved, up to four in a row or six as kpi tiles.
- **SHOULD NOT** · A value that only makes sense as a chart. Use [ChartPanel](chart-panel.md) instead when the shape of the data over time or across categories is the point.

### Similar components

- Use [ScoreRing](score-ring.md) instead when the number is a score from 0 to 100 read against good and bad bands.
- Use [DescriptionList](description-list.md) instead when the values are the fixed fields of one record, with no change to show.

## Import

```tsx
import { Stat } from 'src/components/molecules/stat/Stat'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | The stat's name, for example "Kits dispatched". |
| `value` | `number \| string` |  | Whole numbers get padded. Anything else (for example "4.2k") is shown exactly as given. |
| `unit` | `string` |  | Shown beside the value, for example "kg". |
| `padTo` | `number` |  | Pads a whole-number value to this many digits with dimmed zeros that screen readers skip (aria-hidden). |
| `formatNumber` | `(value: number) => string` |  | Formats a number value, for example (n) => n.toLocaleString('de-DE') gives '1.234,5'. Defaults to en-US grouping ('1,234.5'). Ignored when padTo is set or the value is a string. |
| `delta` | `{ value: string; direction: 'up' \| 'down'; sentiment: 'positive' \| 'negative' \| 'neutral'; period: string }` |  | value comes already formatted (for example "12%"). direction picks the arrow. sentiment picks the colour, and it doesn't depend on direction: fewer failed syncs is down, and that's positive. period is what the number is compared with, for example "last week". It's both shown and spoken. |
| `variant` | `'default' \| 'kpi'` | `'default'` | default is the display-size hero numeral. kpi is a compact tile: a small uppercase label over a 24px value in the data font, for a row of four to six figures. |
| `accent` | `boolean` | `false` | kpi only: a solid signal-fill tile with its text in accent.signal.ink, for the one figure to act on. At most one per row. |
| `className` | `string` |  | Merged with the root classes. If two Tailwind utilities clash, the later one wins. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the root div. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` |  | Any standard div attribute, applied to the root div. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `variant`

How large the figure is drawn, and in which typeface.

| Value | Meaning | Use when |
|---|---|---|
| `default` (default) | The hero numeral: a 36px bold value in the display font, under a small mono label. | One to four headline numbers that lead a page or a panel. |
| `kpi` | A compact tile with its own padding: a small uppercase label over a 24px value in the data font. | A dense row of up to six figures on a dashboard, where hero numerals would take too much room. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `accent` | kpi only: fills the tile with the signal colour and sets the label, value, unit and delta in accent.signal.ink. The delta arrow loses its sentiment colour. | One figure in a row is the one to act on. At most one per row. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `direction` on `StatDelta`: Which way the figure moved since the period it is compared with, shown as the arrow’s shape. Whether that is good is sentiment, not direction.
  - `up`: The figure rose: an arrow pointing up and to the right.
  - `down`: The figure fell: an arrow pointing down and to the right.
- `sentiment` on `StatDelta`: Whether the movement is good, independent of direction: fewer failed syncs is down and positive. It colours the arrow and is spoken.
  - `positive`: An improvement: the arrow in the ok colour, read out as an improvement.
  - `negative`: A decline: the arrow in the hostile colour, read out as a decline.
  - `neutral`: Neither better nor worse, such as a count that only moves with traffic: the arrow in the secondary text colour.

## Combinations

Props that must not be passed together, or that only work together. Under MUST NOT and SHOULD NOT, the first prop with any prop after "with" is wrong; under MUST and SHOULD, the first prop needs one of them beside it. The same list is `combos` in `manifest/components.json`, and in a project that uses the components `npx division-ds check` reports every one held by the types or by the check.

### MUST · `accent` with `variant="kpi"`

Only a kpi tile reads `accent`, so on the default hero numeral it changes nothing and the one figure to act on looks like the rest. Not held by the types: `npx division-ds check` and the MCP tool `validate_code` report it.

Wrong:

```tsx
<Stat label="Failed syncs" value={14} accent />
```

Right:

```tsx
<Stat variant="kpi" label="Failed syncs" value={14} accent />
```

## Keyboard

Takes no keyboard input. Not focusable: a number and its label, read in place, with no controls of its own.

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type StatDelta = {
  /** Already formatted, e.g. "12%". */
  value: string
  direction: 'up' | 'down'
  /** Whether this movement is good. Independent of direction: fewer failed syncs is down AND good. */
  sentiment: 'positive' | 'negative' | 'neutral'
  /** What it is compared with, e.g. "last week". Spoken and shown. */
  period: string
}
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### A row of stats

```tsx
<div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full">
  <Stat
    label="Kits dispatched"
    value={18}
    padTo={3}
    delta={{ value: '12%', direction: 'up', sentiment: 'positive', period: 'last week' }}
  />
  <Stat
    label="Failed syncs"
    value={3}
    delta={{ value: '40%', direction: 'down', sentiment: 'positive', period: 'last week' }}
  />
  <Stat
    label="Depots offline"
    value={2}
    delta={{ value: '1', direction: 'up', sentiment: 'negative', period: 'last week' }}
  />
  <Stat label="Payload" value={24} unit="kg" />
</div>
```

### Without a delta

```tsx
<div className="max-w-[10rem] w-full">
  <Stat label="Kits dispatched" value={18} padTo={3} />
</div>
```

### Your own number format: 1.234,5

```tsx
<div className="max-w-[10rem] w-full">
  <Stat label="Revenue" value={1234.5} formatNumber={n => n.toLocaleString('de-DE')} />
</div>
```

### A changed value switches in, in three opacity steps

```tsx
function ChangingStat() {
  const [count, setCount] = useState(18)
  return (
    <div className="flex flex-col items-start gap-3">
      <Stat label="Kits dispatched" value={count} />
      <Button variant="secondary" size="sm" onClick={() => setCount(n => n + 1)}>
        Dispatch one
      </Button>
    </div>
  )
}

<ChangingStat />
```

### KPI tiles: compact, with one accent tile for the figure to act on

```tsx
<div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
  <Stat variant="kpi" accent label="Open orders" value={42} />
  <Stat variant="kpi" label="Shipped today" value={128} />
  <Stat variant="kpi" label="Returns" value={3} />
  <Stat variant="kpi" label="Stock value" value="€18.4k" />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Lay several Stats out in a plain div grid, because each one renders its own `dl` (description list), so you don't need a list element around them. (stat#plain-div-grid)
- **SHOULD** · Set sentiment by what the change means, not by its direction: fewer failed syncs is down, and that's positive. (stat#sentiment-by-meaning)
- **SHOULD** · Say what the delta is compared with. (stat#say-delta-baseline)
- **SHOULD NOT** · Put more than four default stats, or more than six kpi tiles, in a row. (stat#no-more-than-four)
- **SHOULD NOT** · Use a `Stat` for a value that only makes sense as a chart. (stat#no-stat-for-chart)
- **MUST NOT** · Pad a value whose width isn't fixed, because the zeros would be made up; pad only when every value in a row has the same fixed width. (stat#no-pad-unfixed-width)

## Anatomy

- **Label**: A dt (the "term" element of an HTML description list), in text.secondary.
- **Value**: A dd (the matching "description" element) at 36px (pixels), set in Oxanium with tabular figures, so every digit is the same width. When the value changes, the new one switches in: its opacity steps up from 35% in three steps over 180ms. Not on the first render, and not when the same value comes again.
- **Pad**: Optional leading zeros in numeral.pad. They're aria-hidden, so screen readers skip them, and they only appear when the width is real.
- **Unit**: A short suffix beside the value, for example kg.
- **Delta**: The change. An arrow shows the direction, colour shows whether it's good or bad, and a spoken sentence says both for screen reader users.
