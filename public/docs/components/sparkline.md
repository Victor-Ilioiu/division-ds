# Sparkline

> A small trend line with no axes. It sits beside a Stat or in a table cell. It's plain SVG (Scalable Vector Graphics, the web's format for drawn shapes): one image named by a sentence, with an optional safe band behind it and a square on the last value.

- **Other names:** Mini chart, Trend line
- Atom. Source: `src/components/atoms/sparkline/Sparkline.tsx`
- Rendered docs page: `/components/sparkline`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · The shape of a recent series matters more than its values, such as a reading over the last hour.
- **SHOULD NOT** · Values people need to read, compare or hover over. Use [ChartPanel](chart-panel.md) instead when people need the values, the axes or the table, not only the shape.

### Similar components

- Use [StatusTracker](status-tracker.md) instead when each day is up, degraded or down rather than a measured value.
- Use [MeterRow](meter-row.md) instead when the values are ranked against one max, not shown over time.

## Import

```tsx
import { Sparkline } from 'src/components/atoms/sparkline/Sparkline'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `values` | `readonly number[]` |  | Required. Oldest first. Non-finite values (such as NaN or Infinity) are dropped. |
| `label` | `string` |  | Required. The chart as one sentence: "Temperature, last hour: 3.1 to 4.2 °C, rising". |
| `tone` | `'neutral' \| 'signal' \| 'ok' \| 'warning' \| 'hostile' \| 'info'` | `'neutral'` | The line's colour. Each tone means what it means on Badge. |
| `min` | `number` |  | A fixed bottom for the scale. Without it, the scale follows the data (and the band). |
| `max` | `number` |  | A fixed top for the scale. Without it, the scale follows the data (and the band). |
| `band` | `{ from: number; to: number }` |  | A range drawn behind the line. |
| `showLast` | `boolean` | `false` | Puts a square on the last value. |
| `width` | `number` | `96` | In CSS px, the pixel unit of Cascading Style Sheets. className="w-full" overrides it. |
| `height` | `number` | `24` | In CSS px. |
| `className` | `string` |  | Goes on the frame. |
| `ref` | `Ref<HTMLSpanElement>` |  | Forwarded to the frame. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `tone`

The line's colour, meaning what it means on Badge. Neutral draws it in secondary text grey. Say what the trend means in text too.

| Value | Meaning | Use when |
|---|---|---|
| `neutral` (default) | Inactive, or plain information with no status: a draft, an archived item, a count. | The thing has no state worth colouring, or is switched off. |
| `signal` | Brand emphasis in orange: a sale, a new feature, the selected thing. Not good or bad news. | The eye should land on it for a reason that is neither success nor failure. |
| `ok` | Done or healthy: paid, delivered, passing, connected. | A task finished, or a system is working as it should. |
| `warning` | Degraded or needs attention, while still working: payment due soon, slow sync, low stock. | Someone should look soon, and nothing has failed yet. |
| `hostile` | Failed or destructive: a declined payment, a failed deploy, a delete that cannot be undone. | Something broke or was refused, or the action destroys data. |
| `info` | In progress, or neutral news: syncing, scheduled, a tip. | Something is happening or worth knowing, and it is neither good nor bad. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `showLast` | Puts a 6px square in the line colour on the newest point, hidden from screen readers. | The latest reading matters more than the rest of the series, as in a live value over the last hour. |

## Keyboard

Takes no keyboard input. Not focusable: one image named by a sentence, read in place with the value beside it.

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type SparklineTone = 'neutral' | 'signal' | 'ok' | 'warning' | 'hostile' | 'info'
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Beside the value it trends

```tsx
<div className="flex items-center gap-3">
  <span className="font-mono text-sm tabular-nums">4.2 °C</span>
  <Sparkline
    values={[3.1, 3.2, 3.2, 3.4, 3.3, 3.6, 3.8, 3.7, 4.0, 4.2]}
    label="Cold room 2, last hour: 3.1 to 4.2 °C, rising"
    band={{ from: 2, to: 8 }}
    showLast
  />
</div>
<div className="flex items-center gap-3">
  <span className="font-mono text-sm tabular-nums">412</span>
  <Sparkline
    values={[380, 365, 402, 398, 371, 420, 412]}
    label="Orders, last 7 days: 365 to 420, steady"
    tone="signal"
    showLast
  />
</div>
```

### Tones

```tsx
<Sparkline values={[5, 6, 5, 7, 6, 8]} label="Neutral trend, rising" />
<Sparkline values={[5, 6, 5, 7, 6, 8]} label="Healthy trend, rising" tone="ok" />
<Sparkline values={[5, 6, 5, 7, 6, 8]} label="Degraded trend, rising" tone="warning" />
<Sparkline values={[5, 6, 5, 7, 6, 8]} label="Failing trend, rising" tone="hostile" />
<Sparkline values={[5, 6, 5, 7, 6, 8]} label="Informational trend, rising" tone="info" />
```

### Stretched to its container, with a safe band from 2 to 8 °C

```tsx
<div className="w-full max-w-md">
  <Sparkline
    values={[4.1, 4.3, 4.0, 5.2, 6.8, 8.4, 9.1, 8.7, 7.2, 5.9, 5.0, 4.6]}
    label="Cold room 3, last 12 hours: 4.0 to 9.1 °C, above the safe band for 3 hours, now back inside it"
    tone="warning"
    band={{ from: 2, to: 8 }}
    min={0}
    max={10}
    height={40}
    className="w-full"
    showLast
  />
</div>
```

### No values, one value, a flat run

```tsx
<Sparkline values={[]} label="No readings yet" />
<Sparkline values={[12]} label="One reading: 12" showLast />
<Sparkline values={[7, 7, 7, 7]} label="Flat at 7" showLast />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Write the `label` as the reading a person takes from the shape (the range and the direction), not a title like "Temperature", because it is the only thing a screen reader hears. (sparkline#label-is-reading)
- **MUST** · Pair every status colour with a word, because colour alone is not a status. (division-ds#status-with-word)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Status" line).
- **SHOULD** · Fix `min` and `max` when several sparklines sit side by side and have to share a scale. (sparkline#shared-scale)
- **SHOULD** · Put the current value beside it in text, because the line shows the trend, not the number. (sparkline#value-beside)
- **SHOULD** · Use a `tone` for what the trend means, such as `hostile` for out of range. (sparkline#tone-for-trend)
- **SHOULD NOT** · Use a sparkline where someone has to read values off it, because that is a job for `ChartPanel`. (sparkline#no-reading-values)
- **SHOULD NOT** · Give every sparkline on a page a tone, because neutral is the default for a reason. (sparkline#no-tone-on-every-sparkline)

## Anatomy

- **Frame**: An inline box. It's 96 x 24 by default, or the container's width with className="w-full".
- **Image**: An svg with role="img", named by label. Screen readers (software that reads the page aloud) don't get the points one by one.
- **Band**: Optional. A hairline-filled range behind the line, such as a safe range.
- **Line**: 1.5px (pixels) in the tone colour. The stroke doesn't get thicker when the frame stretches.
- **Last value**: An optional 6px square on the newest point. It's aria-hidden, a setting that hides it from screen readers.
