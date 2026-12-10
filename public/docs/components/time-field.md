# TimeField

> A time of day, an add-on to the date pickers. Hours and minutes are segments you type into or step with the arrow keys, like DateField; the clock button opens a list of times every step minutes. With a 12-hour clock there is an AM/PM segment. The value is 'HH:MM' on a 24-hour clock whatever is shown. Put it next to a DatePicker for a date and a time.

- **Other names:** Time picker, Time input
- Molecule. Source: `src/components/molecules/time-field/TimeField.tsx`
- Rendered docs page: `/components/time-field`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A time of day, such as a pickup slot, a meeting start or a shift.
- **SHOULD NOT** · A duration. Use [Input](input.md) instead when the value is a length of time with a unit, such as 45 min.

### Similar components

- Use [DatePicker](date-picker.md) instead when the value is a day, not a time.

## Import

```tsx
import { TimeField, hourCycleFor } from 'src/components/molecules/time-field/TimeField'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Names the field. Leave it out inside a FormField, which sets it from its own label. Outside one it is required, and `division-ds check` flags a missing one. |
| `value` | `string ('HH:MM' \| '')` |  | Controlled value, 24-hour. |
| `defaultValue` | `string` | `''` | Starting value when the field holds it itself. |
| `onValueChange` | `(value: string) => void` |  | Fires with a whole time, or '' when emptied. |
| `hourCycle` | `12 \| 24` |  | 12 adds an AM/PM segment. The value stays 24-hour. Defaults to the locale's clock. |
| `step` | `number` | `30` | Minutes between the times in the list. It only spaces the list: a typed time between steps (09:07) is kept as typed. Check it yourself if it must fall on a step. |
| `min` | `string` |  | Earliest time, 'HH:MM'. Earlier times are left out of the list; typing one marks the field invalid. |
| `max` | `string` |  | Latest time, 'HH:MM'. |
| `showSlots` | `boolean` | `true` | Shows the clock button and its list. |
| `locale` | `string` |  | Decides the default clock. Defaults to the browser's. |
| `disabled` | `boolean` | `false` | Disables the field and the button. |
| `invalid` | `boolean` |  | Marks the field invalid. FormField sets it. |
| `required` | `boolean` |  | Marks the field required. FormField sets it. |
| `name` | `string` |  | Submits the 'HH:MM' value with a form. |
| `id` | `string` |  | The field's id. FormField sets it. |
| `aria-describedby` | `string` |  | The ids of the help and error text. FormField sets it. |
| `className` | `string` |  | Combined with the field's classes. |
| `ref` | `Ref<HTMLDivElement>` |  | The field's group element. |
| `hourCycleFor()` | `(locale?: string) => 12 \| 24` |  | The locale's own clock. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `hourCycle`

Which clock the segments show. The value is 'HH:MM' on a 24-hour clock either way. Left out, it follows the locale's own clock.

| Value | Meaning | Use when |
|---|---|---|
| `24` | Hour and Minute segments only, hours from 00 to 23. | The people using it read time on a 24-hour clock, as across most of Europe. |
| `12` | Hours from 1 to 12, with a third AM or PM segment that A or P sets. | The people using it read time on a 12-hour clock, as in the United States. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `showSlots` | Shows the clock button, which opens a list of times every step minutes between min and max. On by default. | Times fall on a regular grid, like 30-minute appointments, so picking is quicker than typing. Turn it off when any minute is as likely as the next. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `disabled` (boolean): Turned off: the segments and the clock button can not be used, and the list does not open. Say why in text nearby.
- `invalid` (boolean): The value has a problem: sets aria-invalid and shows the invalid border. FormField sets it from its error, and a typed time outside min and max turns it on by itself.
- `required` (boolean): The form can not be sent without a value: sets aria-required, so a screen reader says so.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through the hour, the minute and, on a 12-hour clock, the AM/PM segment, each its own stop, then the Choose time button (when showSlots is on). A disabled field is skipped. In the open list, the times are one stop: the arrow keys move between them. |
| `0–9` | On the hour or minute, types a digit. Focus moves to the next segment once the segment is full: after two digits, or after one that cannot start a valid two-digit value (3 or more for a 24-hour hour, 2 or more for a 12-hour one, 6 or more for minutes). The value is kept inside the segment’s range. |
| `A` | On the AM/PM segment, sets AM. Focus stays on the segment. |
| `P` | On the AM/PM segment, sets PM. Focus stays on the segment. |
| `ArrowUp` | On the hour or minute, adds one, wrapping from the top of the range to the bottom (23 to 00, 59 to 00); an empty hour starts at the current hour, an empty minute at 00. On AM/PM, swaps AM and PM. Focus stays on the segment. In the open list, moves focus to the time before, stopping at the first. |
| `ArrowDown` | On the hour or minute, takes one off, wrapping from the bottom of the range to the top (00 to 23, 00 to 59). On AM/PM, swaps AM and PM. Focus stays on the segment. In the open list, moves focus to the time after, stopping at the last. |
| `ArrowLeft` | Moves focus to the segment before (minute to hour). On the hour, focus stays put. |
| `ArrowRight` | Moves focus to the segment after (hour to minute, minute to AM/PM). On the last segment, focus stays put. |
| `.` | On a segment, moves focus to the next one, as typing a colon does, so 9.30 or 9:30 can be typed straight through. |
| `:` | On a segment, moves focus to the next one, so 9:30 can be typed straight through. |
| `Backspace` | On a segment with a value, empties it and keeps focus there. On an empty segment, moves focus to the segment before. |
| `Delete` | On a segment with a value, empties it and keeps focus there. On an empty segment, nothing happens. |
| `Home` | In the open list, moves focus to the first time. |
| `End` | In the open list, moves focus to the last time. |
| `PageUp` | In the open list, moves focus six times earlier, stopping at the first. |
| `PageDown` | In the open list, moves focus six times later, stopping at the last. |
| `Enter` | On the Choose time button, opens the list with focus on the chosen time, or on the first time after it (with no time chosen, the first time from the current hour on). In the list, picks the time that has focus, closes the list and returns focus to the Choose time button. |
| `Space` | On a segment, moves focus to the next segment, as the colon does. On the Choose time button, opens the list when the key is released, as Enter does. In the list, picks the time that has focus, closes the list and returns focus to the Choose time button. |
| `Escape` | In the open list, closes it with the time unchanged and returns focus to the Choose time button. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
/** 'HH:MM', 24-hour, or '' for no time. */
export type TimeValue = string
```

```ts
/** 12 or 24, from the locale's own clock. */
export function hourCycleFor(locale?: string): 12 | 24
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Default, 24-hour

```tsx
<div className="w-36">
  <TimeField label="Start time" hourCycle={24} />
</div>
```

### 12-hour, with AM and PM

```tsx
<div className="w-40">
  <TimeField label="Call time" hourCycle={12} defaultValue="14:30" />
</div>
```

### With a DatePicker: a date and a time

```tsx
function DateAndTime() {
  const [date, setDate] = useState('2026-11-14')
  const [time, setTime] = useState('09:30')
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-[1fr_9rem]">
        <FormField label="Pickup date">
          <DatePicker value={date} onValueChange={setDate} />
        </FormField>
        <FormField label="Pickup time">
          <TimeField value={time} onValueChange={setTime} step={15} min="08:00" max="18:00" />
        </FormField>
      </div>
      <span className="font-mono text-xs text-[var(--color-text-secondary)]">
        {date && time ? `${date}T${time}` : 'Pick a date and a time'}
      </span>
    </div>
  )
}

<DateAndTime />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Store the value with its date and the time zone it means, separately. (time-field#date-and-zone-separately)
- **SHOULD** · Set `step` to the real booking grid, such as 15 for 15-minute slots. (time-field#step-to-grid)
- **MUST NOT** · Parse `'HH:MM'` with `new Date()`; keep it a string until you combine it with a date and a zone. (time-field#no-new-date-parse)

## Anatomy

- **Field**: A group named by the label: Hour, Minute and, on a 12-hour clock, AM or PM, each a spinbutton.
- **Clock button**: A ghost IconButton. Its name includes the time: "Choose time, 14:30".
- **Time list**: A listbox of times between min and max, every step minutes. It opens on the picked time, or the next slot after now.
