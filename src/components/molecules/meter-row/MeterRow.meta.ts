import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'MeterRow',
  title: 'Meter row',
  aliases: ['Bar list', 'Ranked list'],
  tier: 'molecules',
  slug: 'meter-row',
  summary:
    'A ranked-list row: a label at the left, its value at the right in the data font, and a 2px bar under both showing the value against the list’s max. MeterBar is the bar on its own; MeterAxis puts tick labels under a list of rows.',
  anatomy: [
    { part: 'Label', description: 'Saira, 14px. Becomes a link or a button stretched over the row with href or onActivate.' },
    { part: 'Value', description: 'The formatted value in the data font (mono, tabular figures).' },
    { part: 'Bar', description: 'A 2px bar on the border.hairline track, in a category text colour (every one passes 3:1 in both themes). Hidden from screen readers: the value says it.' },
    { part: 'State', description: 'Brightness, never size: text.active, text.rest or text.pending.' },
  ],
  props: [
    { name: 'label', type: 'ReactNode', description: 'Required. The row’s name.' },
    { name: 'value', type: 'number', description: 'Required. The raw value the bar is drawn from.' },
    { name: 'max', type: 'number', description: 'Required. The value of a full bar: the largest in the list, or a fixed cap.' },
    { name: 'display', type: 'ReactNode', default: 'String(value)', description: 'The value as shown: "12.4K", "€1,200".' },
    { name: 'color', type: 'CategoryColor', default: "'gray'", description: 'The bar colour. Use about five categories at most in one view; never as an accent.' },
    { name: 'scale', type: "'linear' | 'log'", default: "'linear'", description: 'log for values that span orders of magnitude; pair it with a MeterAxis.' },
    { name: 'scale (MeterAxis)', type: "'linear' | 'log'", default: "'log'", description: 'The axis scale. Give it the same scale as the rows above it.' },
    { name: 'state', type: "'active' | 'rest' | 'pending'", default: "'rest'", description: 'Text brightness: active for the live row, pending for one not started.' },
    { name: 'href', type: 'string', description: 'Makes the row one link, named by the label.' },
    { name: 'renderLink', type: '(props: LinkRenderProps) => ReactNode', description: 'Renders the link, for a router. Defaults to a plain a element.' },
    { name: 'onActivate', type: '() => void', description: 'Makes the row one button, named by the label. Ignored when href is set.' },
    { name: 'className', type: 'string', description: "Merged with the component's classes (on MeterRow, MeterBar or MeterAxis)." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the row div.' },
    { name: 'ticks (MeterAxis)', type: 'number[]', default: 'powers of ten from 1K to max', description: 'The tick values under the rows.' },
  ],
  traits: [
    {
      id: 'scale',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'meter-scale',
      appliesTo: ['MeterRow', 'MeterBar'],
      description: 'How a value maps to a bar length.',
      values: [
        'linear',
        {
          id: 'log',
          description: 'Length grows with the logarithm: each tenfold step adds the same length.',
          useWhen: 'The values span several orders of magnitude, such as 12 against 40,000 requests. Pair the rows with a MeterAxis.',
        },
      ],
    },
    {
      id: 'scale',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'meter-scale',
      appliesTo: ['MeterAxis'],
      description: 'How the ticks are spaced along the axis. It defaults to log, unlike the rows: give it the scale of the rows above it.',
      values: [
        { id: 'log', description: 'Puts each tick where a log-scale bar of that value would end, so powers of ten sit evenly apart.', useWhen: 'The rows above use scale="log", which is when an axis helps most.' },
        { id: 'linear', description: 'Puts each tick where a linear-scale bar of that value would end, in proportion to the value.', useWhen: 'The rows above use the linear scale.' },
      ],
    },
    {
      id: 'color',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'category-color',
      appliesTo: ['MeterRow', 'MeterBar'],
      description:
        'The bar’s colour, from the category colours: it says which group the row belongs to, never good or bad. Use about five at most in one view, and never as an accent.',
      values: ['gray', 'brown', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink', 'red'],
    },
    {
      id: 'state',
      traitType: 'state',
      kind: 'enum',
      description: 'How bright the row’s text is, for where the row stands in a running process. The bar is not changed.',
      values: [
        { id: 'rest', description: 'The ordinary text colour of a row that is neither live nor waiting.' },
        { id: 'active', description: 'The active text colour, for the row that is live now.' },
        { id: 'pending', description: 'The pending text colour, for a row that has not started yet.' },
      ],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the row when it has href or onActivate: the label is the one stop, and its focus ring is drawn round the whole row. A row with neither is plain text and is skipped, and the value and the bar are never stops.' },
    { key: 'Enter', does: 'With href, follows the link. With onActivate, runs it as the key goes down, and focus stays on the row.' },
    { key: 'Space', does: 'With onActivate, runs it when the key is released, and focus stays on the row. With href, Space scrolls the page instead, as on any link.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'A ranked list of values against one max, such as the busiest warehouses or the spend per project.',
    },
    {
      level: 'should-not',
      statement: 'A trend over time.',
      alternatives: [
        { to: 'ChartPanel', note: 'the values change over time and need axes and a table.' },
        { to: 'Sparkline', note: 'only the shape of a recent trend matters.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Progress toward a goal.',
      alternatives: [
        { to: 'Progress', note: 'one value moves toward a goal or a limit.' },
      ],
    },
  ],
  rules: [
    {
      id: 'sort-by-value',
      level: 'should',
      statement: 'Sort the rows by value.',
    },
    {
      id: 'one-colour-per-list',
      level: 'should',
      statement: 'Use one colour for one list unless the colours mean groups.',
    },
    {
      id: 'log-scale-for-outliers',
      level: 'should',
      statement: 'Use the log scale with a `MeterAxis` when the top value dwarfs the rest.',
    },
    {
      id: 'no-signal-orange-bars',
      level: 'should-not',
      statement:
        'Use signal orange for the bars, because categories say "same group" and the accent says "act here".',
    },
    {
      id: 'no-size-for-state',
      level: 'should-not',
      statement: 'Change the row size to show state; change its brightness instead.',
    },
  ],
}
