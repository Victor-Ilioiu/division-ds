# StatusTracker

> Health over time, drawn as a row of thin bars with one bar per period. The oldest is on the left. Each bar says its status in words and shows them in a tooltip when you hover over it or reach it with the keyboard. The whole row is a single Tab stop, and the arrow keys move along it.

- **Other names:** Uptime bar, Status history
- Molecule. Source: `src/components/molecules/status-tracker/StatusTracker.tsx`
- Rendered docs page: `/components/status-tracker`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · The health history of one service or device, such as uptime over 30 or 90 days.
- **SHOULD NOT** · A current status. Use [Badge](badge.md) instead when only the status right now matters.
- **SHOULD NOT** · A measured value over time. Use [Sparkline](sparkline.md) instead when the values are measured, such as response time, rather than up or down.

## Import

```tsx
import { StatusTracker, statusTrackerText } from 'src/components/molecules/status-tracker/StatusTracker'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- The root TooltipProvider (AppShell and DemoLayout mount it).

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. Names the row, for example "Uptime, last 30 days". |
| `items` | `readonly StatusTrackerItem[]` |  | Required. Oldest first. |
| `summary` | `ReactNode` |  | Shown on the right of the label row, for example "99.2% up". |
| `statusLabels` | `Partial<Record<StatusTrackerStatus, string>>` |  | Replaces the status words: Operational, Degraded, Down, No data. |
| `className` | `string` |  | Added to the root. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the root. |
| `id (StatusTrackerItem)` | `string` |  | Required. A key that never changes for that item. |
| `status (StatusTrackerItem)` | `'ok' \| 'warning' \| 'hostile' \| 'neutral'` |  | Required. ok means up. warning means degraded. hostile means down or failed. neutral means no data. |
| `label (StatusTrackerItem)` | `string` |  | Required. The period and what happened, for example "12 Oct: 2 alerts, 14 min degraded". |
| `statusTrackerText()` | `(item, words?) => string` |  | Builds the text a bar uses for its name and tooltip, for example "Degraded. 12 Oct: 2 alerts". |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `status` on `StatusTrackerItem`: How one period went, as the bar’s colour and as the word said and shown before its label (Operational, Degraded, Down, No data, unless statusLabels renames them).
  - `ok`: Up or healthy for the whole period: an ok-coloured bar, Operational.
  - `warning`: Degraded for some of the period, while still working: a warning-coloured bar, Degraded.
  - `hostile`: Down or failed during the period: a hostile-coloured bar, Down.
  - `neutral`: Nothing recorded for the period: a quiet bar that is still visible, No data.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves into the row as one stop, landing on the last bar that had focus (the newest, at the right, the first time) and showing its tooltip; the next Tab leaves the row. |
| `ArrowLeft` | Moves focus one bar older, to the left, and shows its tooltip. On the oldest bar it stays put. |
| `ArrowRight` | Moves focus one bar newer, to the right, and shows its tooltip. On the newest bar it stays put. |
| `Home` | Moves focus to the oldest bar, at the left end, and shows its tooltip. |
| `End` | Moves focus to the newest bar, at the right end, and shows its tooltip. |
| `Escape` | Hides the tooltip. Focus stays on the bar. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type StatusTrackerStatus = 'ok' | 'warning' | 'hostile' | 'neutral'
```

```ts
export type StatusTrackerItem = {
  /** Stable key. */
  id: string
  /** ok up or healthy; warning degraded; hostile down or failed; neutral no data. */
  status: StatusTrackerStatus
  /** The period and what happened in it: "12 Oct: 2 alerts, 14 min degraded". */
  label: string
}
```

```ts
/** Text of one bar: the status word first, then the caller's label. Shared by the accessible name
 *  and the tooltip, so what is heard and what is seen are the same sentence. */
export function statusTrackerText(item: StatusTrackerItem, words: Record<StatusTrackerStatus, string> = STATUS_WORDS)
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Thirty days, with a summary

```tsx
const THIRTY: StatusTrackerItem[] = Array.from({ length: 30 }, (_, index) => {
  const day = new Date(Date.UTC(2026, 8, 16 + index))
  const date = day.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
  if (index === 8) return { id: `d${index}`, status: 'warning', label: `${date}: 2 alerts, 14 min degraded` }
  if (index === 19) return { id: `d${index}`, status: 'hostile', label: `${date}: 41 min down` }
  if (index === 23) return { id: `d${index}`, status: 'warning', label: `${date}: 1 alert, 6 min degraded` }
  if (index === 26) return { id: `d${index}`, status: 'neutral', label: `${date}: no readings` }
  return { id: `d${index}`, status: 'ok', label: `${date}: no alerts` }
})

<div className="w-full max-w-xl">
  <StatusTracker label="Uptime, last 30 days" summary="99.2% up" items={THIRTY} />
</div>
```

### Ninety days in the same width

```tsx
const NINETY: StatusTrackerItem[] = Array.from({ length: 90 }, (_, index) => ({
  id: `n${index}`,
  status: index % 37 === 12 ? 'hostile' : index % 23 === 5 ? 'warning' : 'ok',
  label: `Day ${index + 1} of 90`,
}))

<div className="w-full max-w-xl">
  <StatusTracker label="Uptime, last 90 days" summary="99.6% up" items={NINETY} />
</div>
```

### Other status words

```tsx
<div className="w-full max-w-xs">
  <StatusTracker
    label="Door sensor, last 8 hours"
    statusLabels={{ ok: 'Closed', warning: 'Left open', hostile: 'Forced', neutral: 'Offline' }}
    items={[
      { id: 'h1', status: 'ok', label: '02:00 to 03:00' },
      { id: 'h2', status: 'ok', label: '03:00 to 04:00' },
      { id: 'h3', status: 'warning', label: '04:00 to 05:00, open 9 min' },
      { id: 'h4', status: 'ok', label: '05:00 to 06:00' },
      { id: 'h5', status: 'neutral', label: '06:00 to 07:00' },
      { id: 'h6', status: 'ok', label: '07:00 to 08:00' },
      { id: 'h7', status: 'ok', label: '08:00 to 09:00' },
      { id: 'h8', status: 'ok', label: '09:00 to 10:00' },
    ]}
  />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Write each item label with its period and what happened, not just the status, because the status word is added for you. (status-tracker#label-period-and-event)
- **SHOULD** · Put the headline figure in `summary`, so the row has a number people can read before they explore it. (status-tracker#headline-in-summary)
- **SHOULD** · Use `neutral` for periods with no data, so a gap looks like a gap and not like a healthy day. (status-tracker#neutral-for-no-data)
- **SHOULD NOT** · Start an item label with the status word as well, because it's already said first. (status-tracker#no-status-word-in-label)
- **SHOULD NOT** · Use it for more than about 90 bars, because at a 320px-wide screen the bars get thinner than 2px. (status-tracker#no-more-than-90-bars)
- **SHOULD NOT** · Make a bar do anything when clicked, because it's a reading, not a control. (status-tracker#no-clickable-bars)

## Anatomy

- **Label row**: The label in a monospaced font on the left, and the optional summary on the right.
- **List**: A ul (bulleted list element) named by the label, with one li (list item) per bar, so a screen reader hears how many bars there are and where each one sits.
- **Bar**: A block 32px (pixels) tall in the status colour. It has role="img" and aria-roledescription="status bar", which tell screen readers what it is, and its name is the status word plus the label.
- **Tooltip**: The same text as the name, shown on hover and on keyboard focus.
