import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'ChartPanel',
  title: 'Chart panel',
  aliases: ['Chart', 'Graph'],
  tier: 'organisms',
  slug: 'chart-panel',
  summary:
    'One chart in a card. A sentence says what it shows, and the same numbers sit in a table. The data below is sample data.',
  anatomy: [
    { part: 'Title', description: "The panel's heading. It's also the accessible name, the name a screen reader announces for the panel." },
    { part: 'Summary', description: "One sentence that works as the chart's caption: what a reader should take away." },
    { part: 'Legend', description: "Names both series when there are two. With one series, the title names it. A donut lists every slice with its value and share." },
    { part: 'Headline', description: 'Optional. The figure the chart is about, printed large under the title.' },
    { part: 'Chart', description: "A line, bar, donut or radar chart, with a tooltip that follows the pointer. It's hidden from assistive tech (screen readers and similar tools), which get the table instead." },
    { part: 'Centre total', description: 'Donut only. The sum of the slices, with centerLabel under it.' },
    { part: 'Shaded ranges', description: 'Optional, line and bar only. A quiet wash behind the chart for each band, listed under it with its label and range.' },
    { part: 'Show as table', description: "A button that opens and closes a DataTable with the same rows. It uses aria-expanded, an ARIA (Accessible Rich Internet Applications) attribute that tells screen readers whether it's open." },
  ],
  props: [
    { name: 'title', type: 'string', description: "Required. The panel's heading and its name." },
    { name: 'summary', type: 'string', description: "Required. One sentence, the chart's caption." },
    {
      name: 'kind',
      type: "'line' | 'bar' | 'donut' | 'radar'",
      description:
        'Required. Line for change over time. Bar to compare categories. Donut for parts of one whole (one series, a slice per row). Radar for several measures of one or two things (an axis per row).',
    },
    { name: 'data', type: 'Row[]', description: 'Required. One object per category.' },
    { name: 'xKey', type: 'keyof Row', description: "Required. The category. Its values must be unique." },
    { name: 'xLabel', type: 'string', description: "Required. The header of the table's first column." },
    {
      name: 'series',
      type: '[ChartSeries] | [ChartSeries, ChartSeries]',
      description:
        "Required. One or two series, coloured chart.series-1 then chart.series-2. Passing a third is a type error, and so is a ChartSeries.key that isn't one of Row's own numeric columns.",
    },
    { name: 'area', type: 'boolean', default: 'false', description: 'Line only. Fills under each line with a gradient of its colour that fades to nothing.' },
    { name: 'curve', type: "'linear' | 'smooth'", default: "'linear'", description: "Line only. smooth draws a monotone curve, so it never overshoots a data point." },
    { name: 'grid', type: 'boolean', default: 'true', description: "The dashed horizontal grid (on a radar, its web). false also drops the axis lines but keeps the tick labels." },
    { name: 'size', type: "'md' | 'sm'", default: "'md'", description: "sm is the stat-card size: a short sparkline with no axes or grid, and the caption under it. Pair it with headline." },
    { name: 'headline', type: 'string', description: 'A formatted figure printed large under the title.' },
    { name: 'centerLabel', type: 'string', description: 'Donut only. The caption under the total in the centre of the ring.' },
    { name: 'formatValue', type: '(value: number) => string', default: "Intl.NumberFormat('en-IE')", description: "Formats numbers in the tooltip and the table. It formats the y-axis too, unless you give formatAxisValue." },
    {
      name: 'formatAxisValue',
      type: '(value: number) => string',
      default: 'formatValue',
      description: "Formats only the y-axis tick labels. Use a shorter, compact formatter when formatValue's output is too wide for the axis. SpendChart's compact euro formatter is one example.",
    },
    {
      name: 'axisWidth',
      type: 'number',
      default: 'automatic',
      description: 'An override for the width the y-axis reserves, in px (pixels). By default the axis sizes itself to its widest formatted tick label, never narrower than 48, so a currency symbol is never cut off. Set it only to line up the axes of several panels.',
    },
    {
      name: 'bands',
      type: '{ from: string | number; to: string | number; label?: string }[]',
      default: '[]',
      description:
        "Line and bar only. Shades stretches of the x-axis, such as night hours on a 24-hour chart. from and to are x-axis values (values of xKey), both included. When from comes after to in the data, the band wraps past the end: 22:00 to 06:00 shades 22:00 to the last point and the first point to 06:00. A band naming a value that isn't in the data is skipped. Every band is listed under the chart with its label, so screen readers hear it too.",
    },
    {
      name: 'limits',
      type: '{ value: number; label?: string }[]',
      default: '[]',
      description:
        "Line and bar only, not at size sm. Draws a dashed horizontal line at a y value, such as an alert limit of 35 µg/m³. The y-axis grows to include it, so a limit above every data point stays in view. Every limit is listed under the chart with its label and its value formatted by formatValue, so screen readers hear it too.",
    },
    { name: 'headingLevel', type: '2 | 3 | 4', default: '3', description: "Pick the level that fits the page's heading outline." },
    { name: 'className', type: 'string', description: "Merged with the Card classes. Later Tailwind utilities win." },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'Points at the section element.' },
  ],
  traits: [
    {
      id: 'kind',
      traitType: 'variant',
      kind: 'enum',
      description: 'Which chart draws the rows. The title, summary and "Show as table" disclosure stay the same for every kind.',
      values: [
        {
          id: 'line',
          description: 'One or two lines across the categories, with an optional area fill and a smooth curve.',
          useWhen: 'Showing change over time, such as requests per hour or spend per month.',
        },
        {
          id: 'bar',
          description: 'A bar per category for each series, side by side when there are two.',
          useWhen: 'Comparing separate categories, such as spend per team.',
        },
        {
          id: 'donut',
          description: 'A ring with a slice per row, from the first series only, and the total in the centre. The table adds a Share column.',
          useWhen: 'Showing the parts of one whole, such as how a budget splits across a few groups.',
        },
        {
          id: 'radar',
          description: 'A web with an axis per row, one filled shape per series.',
          useWhen: 'Comparing several measures of one or two things, such as scores across five qualities.',
        },
      ],
    },
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description: 'How much chart the panel draws.',
      values: [
        {
          id: 'md',
          description: 'The full chart, with axes, the grid and any limit lines.',
          useWhen: 'The chart is the content: a dashboard panel someone reads in detail.',
        },
        {
          id: 'sm',
          description: 'The stat-card size: a short sparkline with no axes or grid, and the caption under it. Limits are not drawn.',
          useWhen: 'A card about one figure, set in headline, where the chart only shows the trend behind it.',
        },
      ],
    },
    {
      id: 'curve',
      traitType: 'variant',
      kind: 'enum',
      description: 'How a line chart joins its points. Line only.',
      values: [
        {
          id: 'linear',
          description: 'Straight segments from point to point, so every change reads exactly as measured.',
          useWhen: 'Most line charts, and any where the exact turn at each point matters.',
        },
        {
          id: 'smooth',
          description: 'A monotone curve through the points, which never overshoots a data point.',
          useWhen: 'A softer trend line, such as a sparkline or a series with many points, where the overall shape matters more than each step.',
        },
      ],
    },
    {
      id: 'area',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Fills under each line with a gradient of its colour that fades to nothing. Line only; the line on top still carries the value.',
      useWhen: 'A line chart that should read as volume, such as traffic over a day, or a sparkline in a stat card.',
    },
    {
      id: 'grid',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Draws the dashed horizontal grid and the axis lines (on a radar, its web). false drops both and keeps the tick labels. Line and bar charts at size sm leave it out anyway.',
      useWhen: 'On by default. Turn it off when the panel sits among other cards and the shape of the data matters more than reading off exact values.',
    },
    {
      id: 'headingLevel',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description: 'Which heading element the panel title renders. The look stays the same at every level; pick the one that fits the page outline.',
      values: ['3', '2', '4'],
    },
  ],
  combos: [
    {
      subject: 'curve',
      level: 'must',
      items: ['kind.line'],
      note: 'Only a line chart joins points, so `curve` on a bar, donut or radar chart changes nothing.',
      enforcedBy: 'check',
      example: {
        wrong: `<ChartPanel
  title="Returns by category"
  summary="Parts have the most returns (26), then replicas (18)."
  kind="bar"
  curve="smooth"
  data={[
    { category: 'Parts', returns: 26 },
    { category: 'Replicas', returns: 18 },
  ]}
  xKey="category"
  xLabel="Category"
  series={[{ key: 'returns', label: 'Returns' }]}
/>`,
        right: `<ChartPanel
  title="Returns by category"
  summary="Parts have the most returns (26), then replicas (18)."
  kind="bar"
  data={[
    { category: 'Parts', returns: 26 },
    { category: 'Replicas', returns: 18 },
  ]}
  xKey="category"
  xLabel="Category"
  series={[{ key: 'returns', label: 'Returns' }]}
/>`,
      },
    },
    {
      subject: 'area',
      level: 'must',
      items: ['kind.line'],
      note: 'Only a line chart has an area under it to fill, so `area` on a bar, donut or radar chart changes nothing.',
      enforcedBy: 'check',
      example: {
        wrong: `<ChartPanel
  title="Visits this week"
  summary="Visits peaked on Saturday at 3,890."
  kind="bar"
  area
  data={[
    { day: 'Fri', visits: 2410 },
    { day: 'Sat', visits: 3890 },
    { day: 'Sun', visits: 3120 },
  ]}
  xKey="day"
  xLabel="Day"
  series={[{ key: 'visits', label: 'Visits' }]}
/>`,
        right: `<ChartPanel
  title="Visits this week"
  summary="Visits peaked on Saturday at 3,890."
  kind="line"
  area
  data={[
    { day: 'Fri', visits: 2410 },
    { day: 'Sat', visits: 3890 },
    { day: 'Sun', visits: 3120 },
  ]}
  xKey="day"
  xLabel="Day"
  series={[{ key: 'visits', label: 'Visits' }]}
/>`,
      },
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Skips the chart, which is hidden from assistive tech and never a stop, and moves focus to Show as table. With the table shown, Tab goes on to the table's scroll region, its only stop: it has no sort buttons or checkboxes." },
    { key: 'Enter', does: 'On Show as table, shows the table under the button, or hides it again. The button says which (expanded or collapsed), and focus stays on it either way.' },
    { key: 'Space', does: 'On Show as table, does what Enter does, when the key is released: the table shows or hides, and focus stays on the button.' },
    { key: 'ArrowLeft', does: 'With the table shown and its scroll region focused, scrolls the table left when it is wider than the panel. Focus stays on the region.' },
    { key: 'ArrowRight', does: 'With the table shown and its scroll region focused, scrolls the table right when it is wider than the panel. Focus stays on the region.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'One chart, such as a line over time, bars by category, a donut of one whole or a radar of several measures, with a summary sentence and the numbers as a table.',
    },
    {
      level: 'should-not',
      statement: 'One number and its change.',
      alternatives: [
        { to: 'Stat', note: 'one number and how it has moved is the whole message.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'One score from 0 to 100.',
      alternatives: [
        { to: 'ScoreRing', note: 'the value is a single score read against good and bad bands.' },
      ],
    },
    { level: 'should-not', statement: 'Two measures on two scales, which need two panels.' },
  ],
  alternatives: [
    { to: 'Sparkline', note: 'only the shape of a recent series matters, in a small space.' },
    { to: 'MeterRow', note: 'values are ranked against one max, as a list.' },
    { to: 'KnowledgeGraph', note: 'the data is notes and the links between them, not values.' },
  ],
  rules: [
    {
      id: 'summary-is-finding',
      level: 'should',
      statement: 'Write the summary as the finding, not just a description of the axes.',
    },
    {
      id: 'line-or-bars',
      level: 'should',
      statement: 'Use a line for change over time and bars to compare categories.',
    },
    {
      id: 'two-series-max',
      level: 'should',
      statement: 'Keep to two series, and give a third its own panel.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/organisms/chart-panel/ChartPanel.tsx',
          note: 'TypeScript rejects a third series: `series` is a tuple of one or two',
        },
      ],
    },
    {
      id: 'sm-for-stat-card',
      level: 'should',
      statement: 'Use `size="sm"` with a `headline` for a stat card; the caption and the table stay.',
    },
    {
      id: 'label-each-band',
      level: 'should',
      statement: 'Use `bands` for context such as night hours or a sale, and give each one a label.',
    },
    {
      id: 'fold-small-slices',
      level: 'should',
      statement: "Past six slices, fold a donut's smallest slices into one Other row.",
    },
    {
      id: 'rely-on-dashed-series',
      level: 'may',
      statement:
        "Rely on the second line series being dashed in print or greyscale, because it doesn't depend on colour alone.",
    },
    {
      id: 'no-two-y-axes',
      level: 'should-not',
      statement: 'Give a chart two y-axes, because two measures means two panels.',
    },
    {
      id: 'no-status-colour-series',
      level: 'should-not',
      statement: 'Colour a series with a status colour, because those colours mean state.',
    },
    {
      id: 'no-number-on-every-point',
      level: 'should-not',
      statement: 'Put a number on every point, because the table has them all.',
    },
    {
      id: 'no-donut-over-time',
      level: 'should-not',
      statement: "Use a donut to compare categories over time, because that's a job for a line or bars.",
    },
  ],
}
