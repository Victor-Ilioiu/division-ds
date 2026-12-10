import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'DatePicker',
  title: 'Date picker',
  aliases: ['Date input'],
  tier: 'molecules',
  slug: 'date-picker',
  summary:
    "One date, typed or picked. The field has a segment for the day, the month and the year, in the order your language writes them: type the digits and it moves on by itself, or use the arrow keys. The button inside it opens a calendar. The value is a plain 'YYYY-MM-DD' string with no time zone, so it means the same day for everyone. Calendar and DateField are exported too, for building your own.",
  anatomy: [
    {
      part: 'Field (DateField)',
      description:
        'A group named by the label, holding three spinbuttons (Day, Month, Year). Each says its value or "Empty". A date that does not exist (31 February) or falls outside min and max marks the field invalid.',
    },
    { part: 'Calendar button', description: 'A ghost IconButton inside the field. Its name includes the picked date: "Choose date, Saturday, 14 November 2026".' },
    {
      part: 'Calendar',
      description:
        "A grid with one tab stop. Each day is a button named with the full date. The picked day is the neutral selected square with a 2px orange underline (in a range, the two ends are a solid neutral square with a 2px underline in the page colour); today has aria-current and a short bar under its number. Days that can't be picked stay visible, struck through and announced as unavailable.",
    },
    { part: 'Today', description: 'A secondary Button under the calendar, shown only when today can be picked.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Names the field. Leave it out inside a FormField, which sets it from its own label. Outside one it is required, and `division-ds check` flags a missing one.' },
    { name: 'value', type: "string ('YYYY-MM-DD' | '')", description: 'Controlled value (your page holds it).' },
    { name: 'defaultValue', type: 'string', default: "''", description: 'Starting value when the picker holds the value itself.' },
    {
      name: 'onValueChange',
      type: "(value: string) => void",
      description: "Fires with a whole, real date, or '' when the field is emptied. A half-typed date does not fire.",
    },
    { name: 'min', type: 'string', description: "Earliest date, 'YYYY-MM-DD'. Earlier days are struck through; typing one marks the field invalid." },
    { name: 'max', type: 'string', description: "Latest date, 'YYYY-MM-DD'." },
    { name: 'isDateDisabled', type: '(date: string) => boolean', description: 'Days that cannot be picked, such as weekends or holidays.' },
    { name: 'locale', type: 'string', description: "A language tag such as 'en-GB' or 'de'. Sets the segment order, the separator, the month and day names and the first day of the week; `fieldFormat` overrides the order and the separator. Defaults to the browser's." },
    { name: 'fieldFormat', type: "{ order: 'dmy' | 'mdy' | 'ymd'; separator: string }", description: "Overrides only the segment order and the separator, for example { order: 'dmy', separator: '.' } for 06.12.2026. Month and day names still come from the locale. Defaults to what the locale writes." },
    { name: 'weekStartsOn', type: 'number', description: "0 Sunday to 6 Saturday. Defaults to the locale's." },
    { name: 'showToday', type: 'boolean', default: 'true', description: 'Shows the Today button under the calendar when today can be picked.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the field and the calendar button.' },
    { name: 'name', type: 'string', description: "Submits the 'YYYY-MM-DD' value with a form, through a hidden input." },
    { name: 'invalid', type: 'boolean', description: 'Marks the field invalid. FormField sets it when there is an error.' },
    { name: 'required', type: 'boolean', description: 'Marks the field required. FormField sets it.' },
    { name: 'id', type: 'string', description: "The field's id, so a FormField's error text can point at it. FormField sets it." },
    { name: 'aria-describedby', type: 'string', description: 'The ids of the help and error text. FormField sets it.' },
    { name: 'className', type: 'string', description: "Combined with the field's classes." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: "The field's group element." },
    { name: 'trailing (DateField)', type: 'ReactNode', description: 'Something inside the field after the segments. DatePicker puts its calendar button here.' },
    { name: 'bare (DateField)', type: 'boolean', default: 'false', description: 'No border, fill or ring of its own, for two dates inside one border (DateRangePicker draws them).' },
    { name: 'onSelect (Calendar)', type: '(date: string) => void', description: 'A day was picked with a click, Enter or Space.' },
    { name: 'value (Calendar)', type: 'string | null', description: 'The picked day. Ignored when dayState is given.' },
    { name: 'month (Calendar)', type: 'string', description: 'Any day in the first month shown. Controlled with onMonthChange.' },
    { name: 'defaultMonth (Calendar)', type: 'string', description: "The first month shown when the calendar holds it itself. Defaults to the value's month, or today's." },
    { name: 'onMonthChange (Calendar)', type: '(month: string) => void', description: "Fires with the new first month's 1st day." },
    { name: 'dayState (Calendar)', type: "(date: string) => 'single' | 'start' | 'end' | 'start-end' | 'middle' | undefined", description: 'Draws each day yourself, for a range or any other selection.' },
    { name: 'onDayEnter (Calendar)', type: '(date: string) => void', description: 'The keyboard or the pointer moved onto a day. A range uses it to preview the band.' },
    { name: 'numberOfMonths (Calendar)', type: '1 | 2', default: '1', description: 'Months side by side, stacked on narrow screens.' },
    { name: 'autoFocus (Calendar)', type: 'boolean', default: 'false', description: 'Moves focus to the picked day, or today, when the calendar appears.' },
  ],
  traits: [
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      appliesTo: ['DatePicker', 'DateField'],
      description:
        'Turned off: the segments can not be typed into and the calendar button can not open, and assistive tech says it is unavailable. Say why in text nearby.',
    },
    {
      id: 'invalid',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'invalid',
      appliesTo: ['DatePicker', 'DateField'],
      description:
        'The date has a problem: sets aria-invalid and shows the invalid border. FormField sets it from its error. A typed date outside min and max, or one isDateDisabled rejects, does the same on its own.',
    },
    {
      id: 'required',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'required',
      appliesTo: ['DatePicker', 'DateField'],
    },
    {
      id: 'showToday',
      traitType: 'variant',
      kind: 'boolean',
      description: 'A Today button under the calendar, shown only when today can be picked. On by default.',
      useWhen: 'Keep it on for most dates. Turn it off when today is never the answer, such as a date of birth.',
    },
    {
      id: 'bare',
      traitType: 'variant',
      kind: 'boolean',
      appliesTo: ['DateField'],
      description: 'Drops the field’s own border, fill, padding and focus ring, so a container can draw one around several fields.',
      useWhen: 'Two or more dates share one border, as in DateRangePicker.',
    },
    {
      id: 'numberOfMonths',
      traitType: 'variant',
      kind: 'enum',
      appliesTo: ['Calendar'],
      description: 'How many months the calendar shows side by side. They stack on narrow screens.',
      values: [
        { id: '1', description: 'A single month grid, named by the month in the header.', useWhen: 'Picking a single date, as in DatePicker.' },
        {
          id: '2',
          description: 'Two consecutive months next to each other, each with its own visible month name.',
          useWhen: 'Picking a range, which often crosses the end of a month. DateRangePicker shows two.',
        },
      ],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus through the day, month and year segments, in the order the locale writes them, then to the calendar button. In the open calendar the order is Previous month, Next month, the grid (one stop, on the focused day), then Today. Tabbing out of the calendar closes it and leaves focus where Tab put it. A disabled picker has no stops.' },
    { key: '0–9', does: 'In a segment: types the digit. Focus moves to the next segment by itself once this one is full, or once no second digit could fit (a 4 in the day is the 4th). A whole, real date fires onValueChange.' },
    { key: 'ArrowUp', does: "In a segment: adds one, wrapping from the highest day or month back to 1; an empty segment takes today's value. In the calendar: moves focus to the same weekday a week earlier, never before min." },
    { key: 'ArrowDown', does: "In a segment: takes one away, wrapping from 1 to the highest day or month; an empty segment takes today's value. In the calendar: moves focus to the same weekday a week later, never after max." },
    { key: 'ArrowLeft', does: 'In a segment: moves focus to the previous segment, and does nothing on the first. In the calendar: moves focus to the day before, turning the month when needed.' },
    { key: 'ArrowRight', does: 'In a segment: moves focus to the next segment, and does nothing on the last. In the calendar: moves focus to the day after, turning the month when needed.' },
    { key: 'Backspace', does: 'In a segment: clears it, and focus stays there. On a segment that is already empty, moves focus to the previous segment instead.' },
    { key: 'Delete', does: 'In a segment: clears it, and focus stays there, even when it is already empty.' },
    { key: '/', does: 'In a segment: moves focus to the next segment, so a date can be typed with its separators (6/12/2026).' },
    { key: '.', does: 'In a segment: moves focus to the next segment, so a date can be typed as 06.12.2026.' },
    { key: '-', does: 'In a segment: moves focus to the next segment, so a date can be typed as 2026-12-06.' },
    { key: 'Space', does: 'In a segment: moves focus to the next segment, like a separator. On the calendar button: opens the calendar when the key is released, like Enter. On a day or on Today: picks it when the key is released, closing the calendar and returning focus to the calendar button.' },
    { key: 'Enter', does: 'On the calendar button: opens the calendar with focus on the picked day, or on today (kept within min and max) when the field is empty. On a day: picks it, fills the field, closes the calendar and returns focus to the calendar button; an unavailable day does nothing. On Today: picks today the same way. On Previous month or Next month: shows that month, and focus stays on the button.' },
    { key: 'PageUp', does: 'In the calendar: moves focus to the same day a month earlier, and the months shown follow.' },
    { key: 'PageDown', does: 'In the calendar: moves focus to the same day a month later, and the months shown follow.' },
    { key: 'Shift+PageUp', does: 'In the calendar: moves focus to the same day a year earlier, and the months shown follow.' },
    { key: 'Shift+PageDown', does: 'In the calendar: moves focus to the same day a year later, and the months shown follow.' },
    { key: 'Home', does: "In the calendar: moves focus to the first day of the focused day's week (the week starts on the locale's first day, or weekStartsOn)." },
    { key: 'End', does: "In the calendar: moves focus to the last day of the focused day's week." },
    { key: 'Escape', does: 'With the calendar open: closes it without changing the date, and returns focus to the calendar button.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'One date, such as a delivery day, a deadline or a birthday, inside a FormField.' },
    {
      level: 'should-not',
      statement: 'A range of dates.',
      alternatives: [
        { to: 'DateRangePicker', note: 'the person picks a start date and an end date.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A time of day.',
      alternatives: [
        { to: 'TimeField', note: 'the value is a time, such as a pickup slot.' },
      ],
    },
  ],
  rules: [
    {
      id: 'keep-iso-value',
      level: 'must',
      statement:
        "Store and send the `'YYYY-MM-DD'` value as it is, because it has no time zone and so cannot shift by a day.",
    },
    {
      id: 'real-min-max',
      level: 'should',
      statement:
        'Set `min` and `max` to the real limits, so days nobody can book are struck through rather than refused after the fact.',
    },
    { sameAs: 'date-picker', level: 'should' },
    {
      id: 'birth-date-max',
      level: 'should',
      statement: 'Set `max` to today when the picker takes a date of birth.',
    },
    {
      id: 'no-hidden-days',
      level: 'should-not',
      statement: 'Hide unavailable days, because struck through and announced, they explain themselves.',
    },
    {
      id: 'no-new-date',
      level: 'must-not',
      statement:
        "Convert the value with `new Date('2026-11-14')`, because that reads it as midnight UTC and can show the day before in the Americas.",
    },
  ],
}
