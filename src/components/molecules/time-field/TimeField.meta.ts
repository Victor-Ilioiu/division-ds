import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'TimeField',
  title: 'Time field',
  aliases: ['Time picker', 'Time input'],
  tier: 'molecules',
  slug: 'time-field',
  summary:
    "A time of day, an add-on to the date pickers. Hours and minutes are segments you type into or step with the arrow keys, like DateField; the clock button opens a list of times every step minutes. With a 12-hour clock there is an AM/PM segment. The value is 'HH:MM' on a 24-hour clock whatever is shown. Put it next to a DatePicker for a date and a time.",
  anatomy: [
    { part: 'Field', description: 'A group named by the label: Hour, Minute and, on a 12-hour clock, AM or PM, each a spinbutton.' },
    { part: 'Clock button', description: 'A ghost IconButton. Its name includes the time: "Choose time, 14:30".' },
    { part: 'Time list', description: 'A listbox of times between min and max, every step minutes. It opens on the picked time, or the next slot after now.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Names the field. Leave it out inside a FormField, which sets it from its own label. Outside one it is required, and `division-ds check` flags a missing one.' },
    { name: 'value', type: "string ('HH:MM' | '')", description: 'Controlled value, 24-hour.' },
    { name: 'defaultValue', type: 'string', default: "''", description: 'Starting value when the field holds it itself.' },
    { name: 'onValueChange', type: '(value: string) => void', description: "Fires with a whole time, or '' when emptied." },
    { name: 'hourCycle', type: '12 | 24', description: "12 adds an AM/PM segment. The value stays 24-hour. Defaults to the locale's clock." },
    { name: 'step', type: 'number', default: '30', description: 'Minutes between the times in the list. It only spaces the list: a typed time between steps (09:07) is kept as typed. Check it yourself if it must fall on a step.' },
    { name: 'min', type: 'string', description: "Earliest time, 'HH:MM'. Earlier times are left out of the list; typing one marks the field invalid." },
    { name: 'max', type: 'string', description: "Latest time, 'HH:MM'." },
    { name: 'showSlots', type: 'boolean', default: 'true', description: 'Shows the clock button and its list.' },
    { name: 'locale', type: 'string', description: "Decides the default clock. Defaults to the browser's." },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the field and the button.' },
    { name: 'invalid', type: 'boolean', description: 'Marks the field invalid. FormField sets it.' },
    { name: 'required', type: 'boolean', description: 'Marks the field required. FormField sets it.' },
    { name: 'name', type: 'string', description: "Submits the 'HH:MM' value with a form." },
    { name: 'id', type: 'string', description: "The field's id. FormField sets it." },
    { name: 'aria-describedby', type: 'string', description: 'The ids of the help and error text. FormField sets it.' },
    { name: 'className', type: 'string', description: "Combined with the field's classes." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: "The field's group element." },
    { name: 'hourCycleFor()', type: '(locale?: string) => 12 | 24', description: "The locale's own clock." },
  ],
  traits: [
    {
      id: 'hourCycle',
      traitType: 'variant',
      kind: 'enum',
      description:
        "Which clock the segments show. The value is 'HH:MM' on a 24-hour clock either way. Left out, it follows the locale's own clock.",
      values: [
        {
          id: '24',
          description: 'Hour and Minute segments only, hours from 00 to 23.',
          useWhen: 'The people using it read time on a 24-hour clock, as across most of Europe.',
        },
        {
          id: '12',
          description: 'Hours from 1 to 12, with a third AM or PM segment that A or P sets.',
          useWhen: 'The people using it read time on a 12-hour clock, as in the United States.',
        },
      ],
    },
    {
      id: 'showSlots',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Shows the clock button, which opens a list of times every step minutes between min and max. On by default.',
      useWhen: 'Times fall on a regular grid, like 30-minute appointments, so picking is quicker than typing. Turn it off when any minute is as likely as the next.',
    },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      description: 'Turned off: the segments and the clock button can not be used, and the list does not open. Say why in text nearby.',
    },
    {
      id: 'invalid',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'invalid',
      description:
        'The value has a problem: sets aria-invalid and shows the invalid border. FormField sets it from its error, and a typed time outside min and max turns it on by itself.',
    },
    { id: 'required', traitType: 'state', kind: 'boolean', vocabulary: 'required' },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves through the hour, the minute and, on a 12-hour clock, the AM/PM segment, each its own stop, then the Choose time button (when showSlots is on). A disabled field is skipped. In the open list, the times are one stop: the arrow keys move between them.' },
    { key: '0–9', does: 'On the hour or minute, types a digit. Focus moves to the next segment once the segment is full: after two digits, or after one that cannot start a valid two-digit value (3 or more for a 24-hour hour, 2 or more for a 12-hour one, 6 or more for minutes). The value is kept inside the segment’s range.' },
    { key: 'A', does: 'On the AM/PM segment, sets AM. Focus stays on the segment.' },
    { key: 'P', does: 'On the AM/PM segment, sets PM. Focus stays on the segment.' },
    { key: 'ArrowUp', does: 'On the hour or minute, adds one, wrapping from the top of the range to the bottom (23 to 00, 59 to 00); an empty hour starts at the current hour, an empty minute at 00. On AM/PM, swaps AM and PM. Focus stays on the segment. In the open list, moves focus to the time before, stopping at the first.' },
    { key: 'ArrowDown', does: 'On the hour or minute, takes one off, wrapping from the bottom of the range to the top (00 to 23, 00 to 59). On AM/PM, swaps AM and PM. Focus stays on the segment. In the open list, moves focus to the time after, stopping at the last.' },
    { key: 'ArrowLeft', does: 'Moves focus to the segment before (minute to hour). On the hour, focus stays put.' },
    { key: 'ArrowRight', does: 'Moves focus to the segment after (hour to minute, minute to AM/PM). On the last segment, focus stays put.' },
    { key: '.', does: 'On a segment, moves focus to the next one, as typing a colon does, so 9.30 or 9:30 can be typed straight through.' },
    { key: ':', does: 'On a segment, moves focus to the next one, so 9:30 can be typed straight through.' },
    { key: 'Backspace', does: 'On a segment with a value, empties it and keeps focus there. On an empty segment, moves focus to the segment before.' },
    { key: 'Delete', does: 'On a segment with a value, empties it and keeps focus there. On an empty segment, nothing happens.' },
    { key: 'Home', does: 'In the open list, moves focus to the first time.' },
    { key: 'End', does: 'In the open list, moves focus to the last time.' },
    { key: 'PageUp', does: 'In the open list, moves focus six times earlier, stopping at the first.' },
    { key: 'PageDown', does: 'In the open list, moves focus six times later, stopping at the last.' },
    { key: 'Enter', does: 'On the Choose time button, opens the list with focus on the chosen time, or on the first time after it (with no time chosen, the first time from the current hour on). In the list, picks the time that has focus, closes the list and returns focus to the Choose time button.' },
    { key: 'Space', does: 'On a segment, moves focus to the next segment, as the colon does. On the Choose time button, opens the list when the key is released, as Enter does. In the list, picks the time that has focus, closes the list and returns focus to the Choose time button.' },
    { key: 'Escape', does: 'In the open list, closes it with the time unchanged and returns focus to the Choose time button.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'A time of day, such as a pickup slot, a meeting start or a shift.' },
    {
      level: 'should-not',
      statement: 'A duration.',
      alternatives: [
        { to: 'Input', note: 'the value is a length of time with a unit, such as 45 min.' },
      ],
    },
  ],
  alternatives: [
    { to: 'DatePicker', note: 'the value is a day, not a time.' },
  ],
  rules: [
    {
      id: 'date-and-zone-separately',
      level: 'must',
      statement: 'Store the value with its date and the time zone it means, separately.',
    },
    {
      id: 'step-to-grid',
      level: 'should',
      statement: 'Set `step` to the real booking grid, such as 15 for 15-minute slots.',
    },
    {
      id: 'no-new-date-parse',
      level: 'must-not',
      statement:
        "Parse `'HH:MM'` with `new Date()`; keep it a string until you combine it with a date and a zone.",
    },
  ],
}
