# DatePresets

> Named periods such as Last 7 days, one click each. The defaults: Today, Yesterday, Last 7 days, Last 30 days, This month, Last month, This year, or your own. An add-on: put it in a DateRangePicker's aside and it reads and sets the picker's range by itself, then closes it. On its own it is a list you give a value and an onSelect. Installs DateRangePicker and DatePicker with it.

- **Other names:** Quick ranges, Date shortcuts
- Molecule. Source: `src/components/molecules/date-presets/DatePresets.tsx`
- Rendered docs page: `/components/date-presets`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Reports and logs, where people want the usual periods, such as the last 7 days.
- **SHOULD NOT** · Exact dates only. Use [DateRangePicker](date-range-picker.md) instead when every range is picked by hand and the usual periods do not help.

## Import

```tsx
import { DatePresets, defaultPresets } from 'src/components/molecules/date-presets/DatePresets'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `presets` | `DatePreset[]` | `defaultPresets()` | Each { label, range }. Make your own, or start from defaultPresets(today). |
| `value` | `{ start: string; end: string }` |  | The current range. Inside a DateRangePicker it comes from the picker. |
| `onSelect` | `(range: DateRange) => void` |  | A preset was chosen. Inside a DateRangePicker the picker also takes it and closes. |
| `label` | `string` | `'Presets'` | The list's accessible name. |
| `className` | `string` |  | Combined with the list's classes. |
| `ref` | `Ref<HTMLDivElement>` |  | The list element. |
| `defaultPresets()` | `(today?: string) => DatePreset[]` |  | The seven usual periods counted back from today ('YYYY-MM-DD'; defaults to the reader's today). Every one includes today. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to each preset in turn, top to bottom. Every preset is its own stop; there is no arrow-key movement between them. |
| `Enter` | Chooses the focused preset as the key goes down: onSelect gets its range, and the preset shows as pressed once the value matches it. Inside a DateRangePicker's aside, it also sets the picker's range, closes the calendar and returns focus to the calendar button; on its own, focus stays on the preset. |
| `Space` | Makes the same choice as Enter, when the key is released, with focus ending in the same place. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type DatePreset = { label: string; range: DateRange }
```

```ts
/** The usual periods, counted back from `today` (default: the reader's today). Each includes today. */
export function defaultPresets(today: IsoDate = todayIso()): DatePreset[]
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Inside a DateRangePicker: no wiring

```tsx
<div className="w-full max-w-sm">
  <DateRangePicker label="Activity" aside={<DatePresets />} />
</div>
```

### On its own

```tsx
function OnItsOwn() {
  const [range, setRange] = useState<DateRange>(defaultPresets()[2].range)
  return (
    <div className="flex flex-col gap-3">
      <DatePresets value={range} onSelect={setRange} />
      <span className="font-mono text-xs text-[var(--color-text-secondary)]">
        {range.start} to {range.end}
      </span>
    </div>
  )
}

<OnItsOwn />
```

### Your own periods

```tsx
<div className="w-full max-w-sm">
  <DateRangePicker
    label="Season"
    aside={
      <DatePresets
        label="Seasons"
        presets={[
          { label: 'Winter 2026', range: { start: '2026-01-01', end: '2026-03-31' } },
          { label: 'Spring 2026', range: { start: '2026-04-01', end: '2026-06-30' } },
          { label: 'Summer 2026', range: { start: '2026-07-01', end: '2026-09-30' } },
        ]}
      />
    }
  />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Keep the list short, seven or fewer. (date-presets#short-list)
- **SHOULD** · Name periods the way your users say them: "This quarter" if they plan in quarters. (date-presets#name-periods-like-users)
- **SHOULD NOT** · Offer a preset nobody can pick, such as a future period when max is today. (date-presets#no-unpickable-preset)

## Anatomy

- **List**: A group named "Presets". Each period is a button; the one matching the current range is pressed (aria-pressed) and takes the neutral selected look: a selected surface and a 2px signal bar at its start.
