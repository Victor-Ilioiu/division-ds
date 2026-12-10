import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'DateRangePicker',
  title: 'Date range picker',
  aliases: ['Date range'],
  tier: 'molecules',
  slug: 'date-range-picker',
  summary:
    "A start and an end date in one field, an add-on to DatePicker. Type both, or open two months side by side: the first day you pick is the start, the band follows you to the second, which sets the end and closes the calendar. Put DatePresets in `aside` for one-click periods like Last 7 days. Installs DatePicker with it.",
  anatomy: [
    { part: 'Field', description: 'A group named by the label, holding two segmented dates (Start date, End date) and the calendar button. A typed end before the start marks it invalid.' },
    { part: 'Calendar', description: 'Two months, stacked on narrow screens. The ends are solid neutral squares (border.selection, a step stronger than the band in both themes) with a 2px underline in the page colour, the days between a neutral selected band.' },
    { part: 'Hint', description: '"Pick the first day." or "Pick the last day.", under the months, announced when it changes.' },
    { part: 'Aside', description: 'An optional column beside the months, for DatePresets.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Names the field. Leave it out inside a FormField, which sets it from its own label. Outside one it is required, and `division-ds check` flags a missing one.' },
    { name: 'value', type: '{ start: string; end: string }', description: "Controlled range. Each end is 'YYYY-MM-DD' or ''." },
    { name: 'defaultValue', type: '{ start: string; end: string }', default: "{ start: '', end: '' }", description: 'Starting range when the picker holds it itself.' },
    { name: 'onValueChange', type: '(range: DateRange) => void', description: 'Fires when either end changes. Days picked in the calendar always arrive in order.' },
    { name: 'min', type: 'string', description: "Earliest date, 'YYYY-MM-DD'." },
    { name: 'max', type: 'string', description: "Latest date, 'YYYY-MM-DD'." },
    { name: 'isDateDisabled', type: '(date: string) => boolean', description: 'Days that cannot be picked.' },
    { name: 'locale', type: 'string', description: "Segment order, names and first day of the week; `fieldFormat` overrides the order and the separator. Defaults to the browser's." },
    { name: 'fieldFormat', type: "{ order: 'dmy' | 'mdy' | 'ymd'; separator: string }", description: "Overrides only the segment order and the separator of both ends, for example { order: 'dmy', separator: '.' }. Month and day names still come from the locale. Defaults to what the locale writes." },
    { name: 'weekStartsOn', type: 'number', description: "0 Sunday to 6 Saturday. Defaults to the locale's." },
    { name: 'aside', type: 'ReactNode', description: 'Beside the months, in the popover. DatePresets reads and sets the range by itself here.' },
    { name: 'partLabels', type: '[string, string]', default: "['Start date', 'End date']", description: 'The names of the two dates.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables both dates and the button.' },
    { name: 'invalid', type: 'boolean', description: 'Marks the field invalid. FormField sets it.' },
    { name: 'required', type: 'boolean', description: 'Marks both dates required. FormField sets it.' },
    { name: 'name', type: 'string', description: 'Submits name-start and name-end with a form.' },
    { name: 'id', type: 'string', description: "The field's id. FormField sets it." },
    { name: 'aria-describedby', type: 'string', description: 'The ids of the help and error text. FormField sets it.' },
    { name: 'className', type: 'string', description: "Combined with the field's classes." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: "The field's group element." },
    { name: 'useDateRangePicker()', type: '() => { value: DateRange; select: (range: DateRange) => void } | null', description: "Inside the popover: the range, and a way to set it and close. For your own aside content." },
  ],
  traits: [
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      description:
        'Turned off: both dates and the calendar button can not be used, the calendar can not open, and assistive tech says it is unavailable. Say why in text nearby.',
    },
    {
      id: 'invalid',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'invalid',
      description:
        'The range has a problem: sets aria-invalid on the group and shows the invalid border. FormField sets it from its error. An end date typed before the start does the same on its own.',
    },
    {
      id: 'required',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'required',
      description: 'The form can not be sent without both dates: each date is marked required, so a screen reader says so.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves focus through the start date's segments, then the end date's, then the calendar button. In the open calendar the order is the aside (presets), if any, then Previous month, Next month and the two-month grid as one stop. Tabbing out of the calendar closes it and leaves focus where Tab put it. A disabled picker has no stops." },
    { key: '0–9', does: 'In a segment of either date: types the digit, and focus moves to the next segment of that date once this one is full. Typing never carries on from the start date into the end date; Tab does that.' },
    { key: 'ArrowUp', does: "In a segment: adds one, wrapping from the highest day or month back to 1; an empty segment takes today's value. In the calendar: moves focus to the same weekday a week earlier; after the first pick, the band follows focus." },
    { key: 'ArrowDown', does: "In a segment: takes one away, wrapping from 1 to the highest day or month; an empty segment takes today's value. In the calendar: moves focus to the same weekday a week later; after the first pick, the band follows focus." },
    { key: 'ArrowLeft', does: "In a segment: moves focus to the previous segment of the same date, and does nothing on that date's first segment. In the calendar: moves focus to the day before; after the first pick, the band follows focus." },
    { key: 'ArrowRight', does: "In a segment: moves focus to the next segment of the same date, and does nothing on that date's last segment (it never crosses to the other date). In the calendar: moves focus to the day after; after the first pick, the band follows focus." },
    { key: 'Backspace', does: 'In a segment: clears it, and focus stays there. On a segment that is already empty, moves focus to the previous segment instead.' },
    { key: 'Delete', does: 'In a segment: clears it, and focus stays there, even when it is already empty.' },
    { key: '/', does: 'In a segment: moves focus to the next segment, so a date can be typed with its separators (6/12/2026).' },
    { key: '.', does: 'In a segment: moves focus to the next segment, so a date can be typed as 06.12.2026.' },
    { key: '-', does: 'In a segment: moves focus to the next segment, so a date can be typed as 2026-12-06.' },
    { key: 'Space', does: 'In a segment: moves focus to the next segment of the same date, like a separator. On the calendar button, a day or a preset: does what Enter does, when the key is released, with focus ending in the same place.' },
    { key: 'Enter', does: 'On the calendar button: opens two months with focus on the start date, or on today when there is none. On a day: the first pick sets the start, empties the end and keeps the calendar open; the second sets the end (two days picked backwards are put in order), closes the calendar and returns focus to the calendar button. An unavailable day does nothing. On a preset in the aside: sets that range, closes the calendar and returns focus to the calendar button.' },
    { key: 'PageUp', does: 'In the calendar: moves focus to the same day a month earlier, and the months shown follow.' },
    { key: 'PageDown', does: 'In the calendar: moves focus to the same day a month later, and the months shown follow.' },
    { key: 'Shift+PageUp', does: 'In the calendar: moves focus to the same day a year earlier, and the months shown follow.' },
    { key: 'Shift+PageDown', does: 'In the calendar: moves focus to the same day a year later, and the months shown follow.' },
    { key: 'Home', does: "In the calendar: moves focus to the first day of the focused day's week (the week starts on the locale's first day, or weekStartsOn)." },
    { key: 'End', does: "In the calendar: moves focus to the last day of the focused day's week." },
    { key: 'Escape', does: 'With the calendar open: closes it and returns focus to the calendar button. A start picked without an end stays as the start, with the end empty.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'A start date and an end date, such as a booking, a report window or a leave request.',
    },
    {
      level: 'should-not',
      statement: 'One day.',
      alternatives: [
        { to: 'DatePicker', note: 'the person picks a single date.' },
      ],
    },
  ],
  alternatives: [
    { to: 'DatePresets', note: 'people mostly want the usual periods, such as the last 30 days, offered beside the exact range.' },
  ],
  rules: [
    {
      id: 'validate-range-length',
      level: 'must',
      statement:
        'Validate the length yourself if a range has a limit (a 30-day report), and say so in help text.',
    },
    {
      id: 'presets-in-aside',
      level: 'should',
      statement: 'Add `DatePresets` in `aside` when people mostly want the usual periods.',
    },
    {
      id: 'no-two-date-pickers',
      level: 'should-not',
      statement: 'Use two separate `DatePicker` fields for a start and an end, because nobody sees the band.',
    },
    {
      id: 'no-reorder-typed-range',
      level: 'should-not',
      statement:
        'Reorder a typed range for the user, because the field marks it invalid so they can see what they typed.',
    },
  ],
}
