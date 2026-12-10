import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'DatePresets',
  title: 'Date presets',
  aliases: ['Quick ranges', 'Date shortcuts'],
  tier: 'molecules',
  slug: 'date-presets',
  summary:
    "Named periods such as Last 7 days, one click each. The defaults: Today, Yesterday, Last 7 days, Last 30 days, This month, Last month, This year, or your own. An add-on: put it in a DateRangePicker's aside and it reads and sets the picker's range by itself, then closes it. On its own it is a list you give a value and an onSelect. Installs DateRangePicker and DatePicker with it.",
  anatomy: [
    { part: 'List', description: 'A group named "Presets". Each period is a button; the one matching the current range is pressed (aria-pressed) and takes the neutral selected look: a selected surface and a 2px signal bar at its start.' },
  ],
  props: [
    { name: 'presets', type: 'DatePreset[]', default: 'defaultPresets()', description: "Each { label, range }. Make your own, or start from defaultPresets(today)." },
    { name: 'value', type: '{ start: string; end: string }', description: 'The current range. Inside a DateRangePicker it comes from the picker.' },
    { name: 'onSelect', type: '(range: DateRange) => void', description: 'A preset was chosen. Inside a DateRangePicker the picker also takes it and closes.' },
    { name: 'label', type: 'string', default: "'Presets'", description: "The list's accessible name." },
    { name: 'className', type: 'string', description: "Combined with the list's classes." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'The list element.' },
    { name: 'defaultPresets()', type: '(today?: string) => DatePreset[]', description: "The seven usual periods counted back from today ('YYYY-MM-DD'; defaults to the reader's today). Every one includes today." },
  ],
  traits: [],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to each preset in turn, top to bottom. Every preset is its own stop; there is no arrow-key movement between them.' },
    { key: 'Enter', does: "Chooses the focused preset as the key goes down: onSelect gets its range, and the preset shows as pressed once the value matches it. Inside a DateRangePicker's aside, it also sets the picker's range, closes the calendar and returns focus to the calendar button; on its own, focus stays on the preset." },
    { key: 'Space', does: 'Makes the same choice as Enter, when the key is released, with focus ending in the same place.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'Reports and logs, where people want the usual periods, such as the last 7 days.' },
    {
      level: 'should-not',
      statement: 'Exact dates only.',
      alternatives: [
        { to: 'DateRangePicker', note: 'every range is picked by hand and the usual periods do not help.' },
      ],
    },
  ],
  rules: [
    {
      id: 'short-list',
      level: 'should',
      statement: 'Keep the list short, seven or fewer.',
    },
    {
      id: 'name-periods-like-users',
      level: 'should',
      statement: 'Name periods the way your users say them: "This quarter" if they plan in quarters.',
    },
    {
      id: 'no-unpickable-preset',
      level: 'should-not',
      statement: 'Offer a preset nobody can pick, such as a future period when max is today.',
    },
  ],
}
