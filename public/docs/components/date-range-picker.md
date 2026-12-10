# DateRangePicker

> A start and an end date in one field, an add-on to DatePicker. Type both, or open two months side by side: the first day you pick is the start, the band follows you to the second, which sets the end and closes the calendar. Put DatePresets in `aside` for one-click periods like Last 7 days. Installs DatePicker with it.

- **Other names:** Date range
- Molecule. Source: `src/components/molecules/date-range-picker/DateRangePicker.tsx`
- Rendered docs page: `/components/date-range-picker`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A start date and an end date, such as a booking, a report window or a leave request.
- **SHOULD NOT** · One day. Use [DatePicker](date-picker.md) instead when the person picks a single date.

### Similar components

- Use [DatePresets](date-presets.md) instead when people mostly want the usual periods, such as the last 30 days, offered beside the exact range.

## Import

```tsx
import { DateRangePicker, EMPTY_RANGE, useDateRangePicker } from 'src/components/molecules/date-range-picker/DateRangePicker'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Names the field. Leave it out inside a FormField, which sets it from its own label. Outside one it is required, and `division-ds check` flags a missing one. |
| `value` | `{ start: string; end: string }` |  | Controlled range. Each end is 'YYYY-MM-DD' or ''. |
| `defaultValue` | `{ start: string; end: string }` | `{ start: '', end: '' }` | Starting range when the picker holds it itself. |
| `onValueChange` | `(range: DateRange) => void` |  | Fires when either end changes. Days picked in the calendar always arrive in order. |
| `min` | `string` |  | Earliest date, 'YYYY-MM-DD'. |
| `max` | `string` |  | Latest date, 'YYYY-MM-DD'. |
| `isDateDisabled` | `(date: string) => boolean` |  | Days that cannot be picked. |
| `locale` | `string` |  | Segment order, names and first day of the week; `fieldFormat` overrides the order and the separator. Defaults to the browser's. |
| `fieldFormat` | `{ order: 'dmy' \| 'mdy' \| 'ymd'; separator: string }` |  | Overrides only the segment order and the separator of both ends, for example { order: 'dmy', separator: '.' }. Month and day names still come from the locale. Defaults to what the locale writes. |
| `weekStartsOn` | `number` |  | 0 Sunday to 6 Saturday. Defaults to the locale's. |
| `aside` | `ReactNode` |  | Beside the months, in the popover. DatePresets reads and sets the range by itself here. |
| `partLabels` | `[string, string]` | `['Start date', 'End date']` | The names of the two dates. |
| `disabled` | `boolean` | `false` | Disables both dates and the button. |
| `invalid` | `boolean` |  | Marks the field invalid. FormField sets it. |
| `required` | `boolean` |  | Marks both dates required. FormField sets it. |
| `name` | `string` |  | Submits name-start and name-end with a form. |
| `id` | `string` |  | The field's id. FormField sets it. |
| `aria-describedby` | `string` |  | The ids of the help and error text. FormField sets it. |
| `className` | `string` |  | Combined with the field's classes. |
| `ref` | `Ref<HTMLDivElement>` |  | The field's group element. |
| `useDateRangePicker()` | `() => { value: DateRange; select: (range: DateRange) => void } \| null` |  | Inside the popover: the range, and a way to set it and close. For your own aside content. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `disabled` (boolean): Turned off: both dates and the calendar button can not be used, the calendar can not open, and assistive tech says it is unavailable. Say why in text nearby.
- `invalid` (boolean): The range has a problem: sets aria-invalid on the group and shows the invalid border. FormField sets it from its error. An end date typed before the start does the same on its own.
- `required` (boolean): The form can not be sent without both dates: each date is marked required, so a screen reader says so.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus through the start date's segments, then the end date's, then the calendar button. In the open calendar the order is the aside (presets), if any, then Previous month, Next month and the two-month grid as one stop. Tabbing out of the calendar closes it and leaves focus where Tab put it. A disabled picker has no stops. |
| `0–9` | In a segment of either date: types the digit, and focus moves to the next segment of that date once this one is full. Typing never carries on from the start date into the end date; Tab does that. |
| `ArrowUp` | In a segment: adds one, wrapping from the highest day or month back to 1; an empty segment takes today's value. In the calendar: moves focus to the same weekday a week earlier; after the first pick, the band follows focus. |
| `ArrowDown` | In a segment: takes one away, wrapping from 1 to the highest day or month; an empty segment takes today's value. In the calendar: moves focus to the same weekday a week later; after the first pick, the band follows focus. |
| `ArrowLeft` | In a segment: moves focus to the previous segment of the same date, and does nothing on that date's first segment. In the calendar: moves focus to the day before; after the first pick, the band follows focus. |
| `ArrowRight` | In a segment: moves focus to the next segment of the same date, and does nothing on that date's last segment (it never crosses to the other date). In the calendar: moves focus to the day after; after the first pick, the band follows focus. |
| `Backspace` | In a segment: clears it, and focus stays there. On a segment that is already empty, moves focus to the previous segment instead. |
| `Delete` | In a segment: clears it, and focus stays there, even when it is already empty. |
| `/` | In a segment: moves focus to the next segment, so a date can be typed with its separators (6/12/2026). |
| `.` | In a segment: moves focus to the next segment, so a date can be typed as 06.12.2026. |
| `-` | In a segment: moves focus to the next segment, so a date can be typed as 2026-12-06. |
| `Space` | In a segment: moves focus to the next segment of the same date, like a separator. On the calendar button, a day or a preset: does what Enter does, when the key is released, with focus ending in the same place. |
| `Enter` | On the calendar button: opens two months with focus on the start date, or on today when there is none. On a day: the first pick sets the start, empties the end and keeps the calendar open; the second sets the end (two days picked backwards are put in order), closes the calendar and returns focus to the calendar button. An unavailable day does nothing. On a preset in the aside: sets that range, closes the calendar and returns focus to the calendar button. |
| `PageUp` | In the calendar: moves focus to the same day a month earlier, and the months shown follow. |
| `PageDown` | In the calendar: moves focus to the same day a month later, and the months shown follow. |
| `Shift+PageUp` | In the calendar: moves focus to the same day a year earlier, and the months shown follow. |
| `Shift+PageDown` | In the calendar: moves focus to the same day a year later, and the months shown follow. |
| `Home` | In the calendar: moves focus to the first day of the focused day's week (the week starts on the locale's first day, or weekStartsOn). |
| `End` | In the calendar: moves focus to the last day of the focused day's week. |
| `Escape` | With the calendar open: closes it and returns focus to the calendar button. A start picked without an end stays as the start, with the end empty. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
/** A start and an end, each 'YYYY-MM-DD' or '' while not chosen. */
export type DateRange = { start: IsoDate | ''; end: IsoDate | '' }
```

```ts
export const EMPTY_RANGE: DateRange = { start: '', end: '' }
```

```ts
/** The open picker's range, and a way to set it and close. DatePresets reads it, so a preset in
 *  `aside` needs no wiring. null outside a DateRangePicker. */
export const useDateRangePicker = () => useContext(Context)
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Default

```tsx
<div className="w-full max-w-sm">
  <DateRangePicker label="Stay" />
</div>
```

### Your own order and separator: 06.12.2026, with English names

```tsx
<div className="w-full max-w-sm">
  <DateRangePicker label="Stay" locale="en-GB" fieldFormat={{ order: 'dmy', separator: '.' }} defaultValue={{ start: '2026-12-06', end: '2026-12-20' }} />
</div>
```

### With DatePresets beside the months

```tsx
<div className="w-full max-w-sm">
  <FormField label="Report period" help="Pick a preset, or two days.">
    <DateRangePicker aside={<DatePresets />} />
  </FormField>
</div>
```

### Controlled: the page holds the range

```tsx
function Controlled() {
  const [range, setRange] = useState<DateRange>({ start: '2026-11-09', end: '2026-11-13' })
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <DateRangePicker label="Leave" value={range} onValueChange={setRange} />
      <span className="font-mono text-xs text-[var(--color-text-secondary)]">
        start: {range.start || '—'}, end: {range.end || '—'}
      </span>
    </div>
  )
}

<Controlled />
```

### Limits: November and December only

```tsx
<div className="w-full max-w-sm">
  <DateRangePicker label="Rental" min="2026-11-01" max="2026-12-30" defaultValue={{ start: '2026-11-20', end: '2026-11-23' }} />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Validate the length yourself if a range has a limit (a 30-day report), and say so in help text. (date-range-picker#validate-range-length)
- **SHOULD** · Add `DatePresets` in `aside` when people mostly want the usual periods. (date-range-picker#presets-in-aside)
- **SHOULD NOT** · Use two separate `DatePicker` fields for a start and an end, because nobody sees the band. (date-range-picker#no-two-date-pickers)
- **SHOULD NOT** · Reorder a typed range for the user, because the field marks it invalid so they can see what they typed. (date-range-picker#no-reorder-typed-range)

## Anatomy

- **Field**: A group named by the label, holding two segmented dates (Start date, End date) and the calendar button. A typed end before the start marks it invalid.
- **Calendar**: Two months, stacked on narrow screens. The ends are solid neutral squares (border.selection, a step stronger than the band in both themes) with a 2px underline in the page colour, the days between a neutral selected band.
- **Hint**: "Pick the first day." or "Pick the last day.", under the months, announced when it changes.
- **Aside**: An optional column beside the months, for DatePresets.
