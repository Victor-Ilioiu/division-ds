# DatePicker

> One date, typed or picked. The field has a segment for the day, the month and the year, in the order your language writes them: type the digits and it moves on by itself, or use the arrow keys. The button inside it opens a calendar. The value is a plain 'YYYY-MM-DD' string with no time zone, so it means the same day for everyone. Calendar and DateField are exported too, for building your own.

- **Other names:** Date input
- **Also on this page:** `Calendar`, `DateField`
- Molecule. Source: `src/components/molecules/date-picker/DatePicker.tsx`
- Rendered docs page: `/components/date-picker`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · One date, such as a delivery day, a deadline or a birthday, inside a FormField.
- **SHOULD NOT** · A range of dates. Use [DateRangePicker](date-range-picker.md) instead when the person picks a start date and an end date.
- **SHOULD NOT** · A time of day. Use [TimeField](time-field.md) instead when the value is a time, such as a pickup slot.

## Import

```tsx
import { Calendar } from 'src/components/molecules/date-picker/Calendar'
import { DateField } from 'src/components/molecules/date-picker/DateField'
import { DatePicker } from 'src/components/molecules/date-picker/DatePicker'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Names the field. Leave it out inside a FormField, which sets it from its own label. Outside one it is required, and `division-ds check` flags a missing one. |
| `value` | `string ('YYYY-MM-DD' \| '')` |  | Controlled value (your page holds it). |
| `defaultValue` | `string` | `''` | Starting value when the picker holds the value itself. |
| `onValueChange` | `(value: string) => void` |  | Fires with a whole, real date, or '' when the field is emptied. A half-typed date does not fire. |
| `min` | `string` |  | Earliest date, 'YYYY-MM-DD'. Earlier days are struck through; typing one marks the field invalid. |
| `max` | `string` |  | Latest date, 'YYYY-MM-DD'. |
| `isDateDisabled` | `(date: string) => boolean` |  | Days that cannot be picked, such as weekends or holidays. |
| `locale` | `string` |  | A language tag such as 'en-GB' or 'de'. Sets the segment order, the separator, the month and day names and the first day of the week; `fieldFormat` overrides the order and the separator. Defaults to the browser's. |
| `fieldFormat` | `{ order: 'dmy' \| 'mdy' \| 'ymd'; separator: string }` |  | Overrides only the segment order and the separator, for example { order: 'dmy', separator: '.' } for 06.12.2026. Month and day names still come from the locale. Defaults to what the locale writes. |
| `weekStartsOn` | `number` |  | 0 Sunday to 6 Saturday. Defaults to the locale's. |
| `showToday` | `boolean` | `true` | Shows the Today button under the calendar when today can be picked. |
| `disabled` | `boolean` | `false` | Disables the field and the calendar button. |
| `name` | `string` |  | Submits the 'YYYY-MM-DD' value with a form, through a hidden input. |
| `invalid` | `boolean` |  | Marks the field invalid. FormField sets it when there is an error. |
| `required` | `boolean` |  | Marks the field required. FormField sets it. |
| `id` | `string` |  | The field's id, so a FormField's error text can point at it. FormField sets it. |
| `aria-describedby` | `string` |  | The ids of the help and error text. FormField sets it. |
| `className` | `string` |  | Combined with the field's classes. |
| `ref` | `Ref<HTMLDivElement>` |  | The field's group element. |
| `trailing (DateField)` | `ReactNode` |  | Something inside the field after the segments. DatePicker puts its calendar button here. |
| `bare (DateField)` | `boolean` | `false` | No border, fill or ring of its own, for two dates inside one border (DateRangePicker draws them). |
| `onSelect (Calendar)` | `(date: string) => void` |  | A day was picked with a click, Enter or Space. |
| `value (Calendar)` | `string \| null` |  | The picked day. Ignored when dayState is given. |
| `month (Calendar)` | `string` |  | Any day in the first month shown. Controlled with onMonthChange. |
| `defaultMonth (Calendar)` | `string` |  | The first month shown when the calendar holds it itself. Defaults to the value's month, or today's. |
| `onMonthChange (Calendar)` | `(month: string) => void` |  | Fires with the new first month's 1st day. |
| `dayState (Calendar)` | `(date: string) => 'single' \| 'start' \| 'end' \| 'start-end' \| 'middle' \| undefined` |  | Draws each day yourself, for a range or any other selection. |
| `onDayEnter (Calendar)` | `(date: string) => void` |  | The keyboard or the pointer moved onto a day. A range uses it to preview the band. |
| `numberOfMonths (Calendar)` | `1 \| 2` | `1` | Months side by side, stacked on narrow screens. |
| `autoFocus (Calendar)` | `boolean` | `false` | Moves focus to the picked day, or today, when the calendar appears. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `numberOfMonths` on `Calendar`

How many months the calendar shows side by side. They stack on narrow screens.

| Value | Meaning | Use when |
|---|---|---|
| `1` (default) | A single month grid, named by the month in the header. | Picking a single date, as in DatePicker. |
| `2` | Two consecutive months next to each other, each with its own visible month name. | Picking a range, which often crosses the end of a month. DateRangePicker shows two. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `showToday` | A Today button under the calendar, shown only when today can be picked. On by default. | Keep it on for most dates. Turn it off when today is never the answer, such as a date of birth. |
| `bare` on `DateField` | Drops the field’s own border, fill, padding and focus ring, so a container can draw one around several fields. | Two or more dates share one border, as in DateRangePicker. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `disabled` on `DatePicker`, `DateField` (boolean): Turned off: the segments can not be typed into and the calendar button can not open, and assistive tech says it is unavailable. Say why in text nearby.
- `invalid` on `DatePicker`, `DateField` (boolean): The date has a problem: sets aria-invalid and shows the invalid border. FormField sets it from its error. A typed date outside min and max, or one isDateDisabled rejects, does the same on its own.
- `required` on `DatePicker`, `DateField` (boolean): The form can not be sent without a value: sets aria-required, so a screen reader says so.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus through the day, month and year segments, in the order the locale writes them, then to the calendar button. In the open calendar the order is Previous month, Next month, the grid (one stop, on the focused day), then Today. Tabbing out of the calendar closes it and leaves focus where Tab put it. A disabled picker has no stops. |
| `0–9` | In a segment: types the digit. Focus moves to the next segment by itself once this one is full, or once no second digit could fit (a 4 in the day is the 4th). A whole, real date fires onValueChange. |
| `ArrowUp` | In a segment: adds one, wrapping from the highest day or month back to 1; an empty segment takes today's value. In the calendar: moves focus to the same weekday a week earlier, never before min. |
| `ArrowDown` | In a segment: takes one away, wrapping from 1 to the highest day or month; an empty segment takes today's value. In the calendar: moves focus to the same weekday a week later, never after max. |
| `ArrowLeft` | In a segment: moves focus to the previous segment, and does nothing on the first. In the calendar: moves focus to the day before, turning the month when needed. |
| `ArrowRight` | In a segment: moves focus to the next segment, and does nothing on the last. In the calendar: moves focus to the day after, turning the month when needed. |
| `Backspace` | In a segment: clears it, and focus stays there. On a segment that is already empty, moves focus to the previous segment instead. |
| `Delete` | In a segment: clears it, and focus stays there, even when it is already empty. |
| `/` | In a segment: moves focus to the next segment, so a date can be typed with its separators (6/12/2026). |
| `.` | In a segment: moves focus to the next segment, so a date can be typed as 06.12.2026. |
| `-` | In a segment: moves focus to the next segment, so a date can be typed as 2026-12-06. |
| `Space` | In a segment: moves focus to the next segment, like a separator. On the calendar button: opens the calendar when the key is released, like Enter. On a day or on Today: picks it when the key is released, closing the calendar and returning focus to the calendar button. |
| `Enter` | On the calendar button: opens the calendar with focus on the picked day, or on today (kept within min and max) when the field is empty. On a day: picks it, fills the field, closes the calendar and returns focus to the calendar button; an unavailable day does nothing. On Today: picks today the same way. On Previous month or Next month: shows that month, and focus stays on the button. |
| `PageUp` | In the calendar: moves focus to the same day a month earlier, and the months shown follow. |
| `PageDown` | In the calendar: moves focus to the same day a month later, and the months shown follow. |
| `Shift+PageUp` | In the calendar: moves focus to the same day a year earlier, and the months shown follow. |
| `Shift+PageDown` | In the calendar: moves focus to the same day a year later, and the months shown follow. |
| `Home` | In the calendar: moves focus to the first day of the focused day's week (the week starts on the locale's first day, or weekStartsOn). |
| `End` | In the calendar: moves focus to the last day of the focused day's week. |
| `Escape` | With the calendar open: closes it without changing the date, and returns focus to the calendar button. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
/** How a day is drawn. `single` is one picked day; the rest belong to a range. */
export type DayState = 'single' | 'start' | 'end' | 'start-end' | 'middle'
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Default

```tsx
<div className="w-full max-w-xs">
  <DatePicker label="Delivery date" />
</div>
```

### In a FormField, with help text

```tsx
<div className="w-full max-w-xs">
  <FormField label="Trip date" help="Type it, or open the calendar.">
    <DatePicker />
  </FormField>
</div>
```

### Controlled: the page holds the value

```tsx
function Controlled() {
  const [date, setDate] = useState('2026-11-14')
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <DatePicker label="Dispatch date" value={date} onValueChange={setDate} />
      <span className="font-mono text-xs text-[var(--color-text-secondary)]">value: {date ? `'${date}'` : "''"}</span>
    </div>
  )
}

<Controlled />
```

### Limits: weekdays only, within the next two months

```tsx
const weekend = (date: string) => [0, 6].includes(new Date(`${date}T12:00:00Z`).getUTCDay())

<div className="w-full max-w-xs">
  <DatePicker label="Collection day" min="2026-11-02" max="2026-12-31" defaultValue="2026-11-16" isDateDisabled={weekend} />
</div>
```

### US order and a Sunday start, from the locale

```tsx
<div className="w-full max-w-xs">
  <DatePicker label="Ship date" locale="en-US" defaultValue="2026-11-14" />
</div>
```

### Your own order and separator: 06.12.2026, with English names

```tsx
<div className="w-full max-w-xs">
  <DatePicker label="Due date" locale="en-GB" fieldFormat={{ order: 'dmy', separator: '.' }} defaultValue="2026-12-06" />
</div>
```

### The calendar on its own

```tsx
function InlineCalendar() {
  const [date, setDate] = useState<string | null>(null)
  return (
    <div className="flex flex-col gap-2">
      <Calendar value={date} onSelect={setDate} />
      <span className="font-mono text-xs text-[var(--color-text-secondary)]">{date ? formatLong(date) : 'No day picked'}</span>
    </div>
  )
}

<InlineCalendar />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Store and send the `'YYYY-MM-DD'` value as it is, because it has no time zone and so cannot shift by a day. (date-picker#keep-iso-value)
- **SHOULD** · Set `min` and `max` to the real limits, so days nobody can book are struck through rather than refused after the fact. (date-picker#real-min-max)
- **SHOULD** · Take a date with `DatePicker` in a `FormField`, whose value is 'YYYY-MM-DD'. (division-ds#date-picker)
- **SHOULD** · Set `max` to today when the picker takes a date of birth. (date-picker#birth-date-max)
- **SHOULD NOT** · Hide unavailable days, because struck through and announced, they explain themselves. (date-picker#no-hidden-days)
- **MUST NOT** · Convert the value with `new Date('2026-11-14')`, because that reads it as midnight UTC and can show the day before in the Americas. (date-picker#no-new-date)

## Anatomy

- **Field (DateField)**: A group named by the label, holding three spinbuttons (Day, Month, Year). Each says its value or "Empty". A date that does not exist (31 February) or falls outside min and max marks the field invalid.
- **Calendar button**: A ghost IconButton inside the field. Its name includes the picked date: "Choose date, Saturday, 14 November 2026".
- **Calendar**: A grid with one tab stop. Each day is a button named with the full date. The picked day is the neutral selected square with a 2px orange underline (in a range, the two ends are a solid neutral square with a 2px underline in the page colour); today has aria-current and a short bar under its number. Days that can't be picked stay visible, struck through and announced as unavailable.
- **Today**: A secondary Button under the calendar, shown only when today can be picked.
