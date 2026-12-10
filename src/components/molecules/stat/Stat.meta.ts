import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Stat',
  title: 'Stat',
  aliases: ['KPI', 'Metric', 'Statistic'],
  tier: 'molecules',
  slug: 'stat',
  summary:
    'One number that matters, and how it has moved. The number is the star of the show. The label is small, set in a monospaced font and kept quiet.',
  anatomy: [
    { part: 'Label', description: 'A dt (the "term" element of an HTML description list), in text.secondary.' },
    { part: 'Value', description: 'A dd (the matching "description" element) at 36px (pixels), set in Oxanium with tabular figures, so every digit is the same width. When the value changes, the new one switches in: its opacity steps up from 35% in three steps over 180ms. Not on the first render, and not when the same value comes again.' },
    {
      part: 'Pad',
      description:
        'Optional leading zeros in numeral.pad. They\'re aria-hidden, so screen readers skip them, and they only appear when the width is real.',
    },
    { part: 'Unit', description: 'A short suffix beside the value, for example kg.' },
    {
      part: 'Delta',
      description:
        'The change. An arrow shows the direction, colour shows whether it\'s good or bad, and a spoken sentence says both for screen reader users.',
    },
  ],
  props: [
    { name: 'label', type: 'string', description: "The stat's name, for example \"Kits dispatched\"." },
    {
      name: 'value',
      type: 'number | string',
      description: 'Whole numbers get padded. Anything else (for example "4.2k") is shown exactly as given.',
    },
    { name: 'unit', type: 'string', description: 'Shown beside the value, for example "kg".' },
    {
      name: 'padTo',
      type: 'number',
      description: 'Pads a whole-number value to this many digits with dimmed zeros that screen readers skip (aria-hidden).',
    },
    {
      name: 'formatNumber',
      type: '(value: number) => string',
      description: "Formats a number value, for example (n) => n.toLocaleString('de-DE') gives '1.234,5'. Defaults to en-US grouping ('1,234.5'). Ignored when padTo is set or the value is a string.",
    },
    {
      name: 'delta',
      type: '{ value: string; direction: \'up\' | \'down\'; sentiment: \'positive\' | \'negative\' | \'neutral\'; period: string }',
      description:
        'value comes already formatted (for example "12%"). direction picks the arrow. sentiment picks the colour, and it doesn\'t depend on direction: fewer failed syncs is down, and that\'s positive. period is what the number is compared with, for example "last week". It\'s both shown and spoken.',
    },
    {
      name: 'variant',
      type: "'default' | 'kpi'",
      default: "'default'",
      description: 'default is the display-size hero numeral. kpi is a compact tile: a small uppercase label over a 24px value in the data font, for a row of four to six figures.',
    },
    {
      name: 'accent',
      type: 'boolean',
      default: 'false',
      description: 'kpi only: a solid signal-fill tile with its text in accent.signal.ink, for the one figure to act on. At most one per row.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Merged with the root classes. If two Tailwind utilities clash, the later one wins.',
    },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the root div.' },
    { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', description: 'Any standard div attribute, applied to the root div.' },
  ],
  traits: [
    {
      id: 'direction',
      traitType: 'state',
      kind: 'enum',
      appliesTo: ['StatDelta'],
      description: 'Which way the figure moved since the period it is compared with, shown as the arrow’s shape. Whether that is good is sentiment, not direction.',
      values: [
        { id: 'up', description: 'The figure rose: an arrow pointing up and to the right.' },
        { id: 'down', description: 'The figure fell: an arrow pointing down and to the right.' },
      ],
    },
    {
      id: 'sentiment',
      traitType: 'state',
      kind: 'enum',
      appliesTo: ['StatDelta'],
      description: 'Whether the movement is good, independent of direction: fewer failed syncs is down and positive. It colours the arrow and is spoken.',
      values: [
        { id: 'positive', description: 'An improvement: the arrow in the ok colour, read out as an improvement.' },
        { id: 'negative', description: 'A decline: the arrow in the hostile colour, read out as a decline.' },
        { id: 'neutral', description: 'Neither better nor worse, such as a count that only moves with traffic: the arrow in the secondary text colour.' },
      ],
    },
    {
      id: 'variant',
      traitType: 'variant',
      kind: 'enum',
      description: 'How large the figure is drawn, and in which typeface.',
      values: [
        {
          id: 'default',
          description: 'The hero numeral: a 36px bold value in the display font, under a small mono label.',
          useWhen: 'One to four headline numbers that lead a page or a panel.',
        },
        {
          id: 'kpi',
          description: 'A compact tile with its own padding: a small uppercase label over a 24px value in the data font.',
          useWhen: 'A dense row of up to six figures on a dashboard, where hero numerals would take too much room.',
        },
      ],
    },
    {
      id: 'accent',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'kpi only: fills the tile with the signal colour and sets the label, value, unit and delta in accent.signal.ink. The delta arrow loses its sentiment colour.',
      useWhen: 'One figure in a row is the one to act on. At most one per row.',
    },
  ],
  combos: [
    {
      subject: 'accent',
      level: 'must',
      items: ['variant.kpi'],
      note: 'Only a kpi tile reads `accent`, so on the default hero numeral it changes nothing and the one figure to act on looks like the rest.',
      enforcedBy: 'check',
      example: {
        wrong: `<Stat label="Failed syncs" value={14} accent />`,
        right: `<Stat variant="kpi" label="Failed syncs" value={14} accent />`,
      },
    },
  ],
  keyboard: { none: 'Not focusable: a number and its label, read in place, with no controls of its own.' },
  whenToUse: [
    {
      level: 'should',
      statement: 'One headline number and how it has moved, up to four in a row or six as kpi tiles.',
    },
    {
      level: 'should-not',
      statement: 'A value that only makes sense as a chart.',
      alternatives: [
        { to: 'ChartPanel', note: 'the shape of the data over time or across categories is the point.' },
      ],
    },
  ],
  alternatives: [
    { to: 'ScoreRing', note: 'the number is a score from 0 to 100 read against good and bad bands.' },
    { to: 'DescriptionList', note: 'the values are the fixed fields of one record, with no change to show.' },
  ],
  rules: [
    {
      id: 'plain-div-grid',
      level: 'should',
      statement:
        "Lay several Stats out in a plain div grid, because each one renders its own `dl` (description list), so you don't need a list element around them.",
    },
    {
      id: 'sentiment-by-meaning',
      level: 'should',
      statement:
        "Set sentiment by what the change means, not by its direction: fewer failed syncs is down, and that's positive.",
    },
    {
      id: 'say-delta-baseline',
      level: 'should',
      statement: 'Say what the delta is compared with.',
    },
    {
      id: 'no-more-than-four',
      level: 'should-not',
      statement: 'Put more than four default stats, or more than six kpi tiles, in a row.',
    },
    {
      id: 'no-stat-for-chart',
      level: 'should-not',
      statement: 'Use a `Stat` for a value that only makes sense as a chart.',
    },
    {
      id: 'no-pad-unfixed-width',
      level: 'must-not',
      statement:
        "Pad a value whose width isn't fixed, because the zeros would be made up; pad only when every value in a row has the same fixed width.",
    },
  ],
}
