import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Sparkline',
  title: 'Sparkline',
  aliases: ['Mini chart', 'Trend line'],
  tier: 'atoms',
  slug: 'sparkline',
  summary:
    "A small trend line with no axes. It sits beside a Stat or in a table cell. It's plain SVG (Scalable Vector Graphics, the web's format for drawn shapes): one image named by a sentence, with an optional safe band behind it and a square on the last value.",
  whenToUse: [
    {
      level: 'should',
      statement: 'The shape of a recent series matters more than its values, such as a reading over the last hour.',
    },
    {
      level: 'should-not',
      statement: 'Values people need to read, compare or hover over.',
      alternatives: [
        { to: 'ChartPanel', note: 'people need the values, the axes or the table, not only the shape.' },
      ],
    },
  ],
  alternatives: [
    { to: 'StatusTracker', note: 'each day is up, degraded or down rather than a measured value.' },
    { to: 'MeterRow', note: 'the values are ranked against one max, not shown over time.' },
  ],
  anatomy: [
    { part: 'Frame', description: "An inline box. It's 96 x 24 by default, or the container's width with className=\"w-full\"." },
    { part: 'Image', description: "An svg with role=\"img\", named by label. Screen readers (software that reads the page aloud) don't get the points one by one." },
    { part: 'Band', description: "Optional. A hairline-filled range behind the line, such as a safe range." },
    { part: 'Line', description: "1.5px (pixels) in the tone colour. The stroke doesn't get thicker when the frame stretches." },
    { part: 'Last value', description: "An optional 6px square on the newest point. It's aria-hidden, a setting that hides it from screen readers." },
  ],
  props: [
    { name: 'values', type: 'readonly number[]', description: "Required. Oldest first. Non-finite values (such as NaN or Infinity) are dropped." },
    {
      name: 'label',
      type: 'string',
      description: 'Required. The chart as one sentence: "Temperature, last hour: 3.1 to 4.2 °C, rising".',
    },
    {
      name: 'tone',
      type: "'neutral' | 'signal' | 'ok' | 'warning' | 'hostile' | 'info'",
      default: "'neutral'",
      description: "The line's colour. Each tone means what it means on Badge.",
    },
    { name: 'min', type: 'number', description: "A fixed bottom for the scale. Without it, the scale follows the data (and the band)." },
    { name: 'max', type: 'number', description: "A fixed top for the scale. Without it, the scale follows the data (and the band)." },
    { name: 'band', type: '{ from: number; to: number }', description: 'A range drawn behind the line.' },
    { name: 'showLast', type: 'boolean', default: 'false', description: 'Puts a square on the last value.' },
    { name: 'width', type: 'number', default: '96', description: 'In CSS px, the pixel unit of Cascading Style Sheets. className="w-full" overrides it.' },
    { name: 'height', type: 'number', default: '24', description: 'In CSS px.' },
    { name: 'className', type: 'string', description: 'Goes on the frame.' },
    { name: 'ref', type: 'Ref<HTMLSpanElement>', description: 'Forwarded to the frame.' },
  ],
  traits: [
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'status-tone',
      description:
        "The line's colour, meaning what it means on Badge. Neutral draws it in secondary text grey. Say what the trend means in text too.",
      values: ['neutral', 'signal', 'ok', 'warning', 'hostile', 'info'],
    },
    {
      id: 'showLast',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Puts a 6px square in the line colour on the newest point, hidden from screen readers.',
      useWhen: 'The latest reading matters more than the rest of the series, as in a live value over the last hour.',
    },
  ],
  keyboard: { none: 'Not focusable: one image named by a sentence, read in place with the value beside it.' },
  rules: [
    {
      id: 'label-is-reading',
      level: 'must',
      statement:
        'Write the `label` as the reading a person takes from the shape (the range and the direction), not a title like "Temperature", because it is the only thing a screen reader hears.',
    },
    { sameAs: 'status-with-word', level: 'must' },
    {
      id: 'shared-scale',
      level: 'should',
      statement: 'Fix `min` and `max` when several sparklines sit side by side and have to share a scale.',
    },
    {
      id: 'value-beside',
      level: 'should',
      statement: 'Put the current value beside it in text, because the line shows the trend, not the number.',
    },
    {
      id: 'tone-for-trend',
      level: 'should',
      statement: 'Use a `tone` for what the trend means, such as `hostile` for out of range.',
    },
    {
      id: 'no-reading-values',
      level: 'should-not',
      statement:
        'Use a sparkline where someone has to read values off it, because that is a job for `ChartPanel`.',
    },
    {
      id: 'no-tone-on-every-sparkline',
      level: 'should-not',
      statement: 'Give every sparkline on a page a tone, because neutral is the default for a reason.',
    },
  ],
}
