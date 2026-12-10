import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'StatusTracker',
  title: 'Status tracker',
  aliases: ['Uptime bar', 'Status history'],
  tier: 'molecules',
  slug: 'status-tracker',
  summary:
    'Health over time, drawn as a row of thin bars with one bar per period. The oldest is on the left. Each bar says its status in words and shows them in a tooltip when you hover over it or reach it with the keyboard. The whole row is a single Tab stop, and the arrow keys move along it.',
  whenToUse: [
    { level: 'should', statement: 'The health history of one service or device, such as uptime over 30 or 90 days.' },
    {
      level: 'should-not',
      statement: 'A current status.',
      alternatives: [
        { to: 'Badge', note: 'only the status right now matters.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A measured value over time.',
      alternatives: [
        { to: 'Sparkline', note: 'the values are measured, such as response time, rather than up or down.' },
      ],
    },
  ],
  requires: ['The root TooltipProvider (AppShell and DemoLayout mount it).'],
  anatomy: [
    { part: 'Label row', description: 'The label in a monospaced font on the left, and the optional summary on the right.' },
    { part: 'List', description: 'A ul (bulleted list element) named by the label, with one li (list item) per bar, so a screen reader hears how many bars there are and where each one sits.' },
    {
      part: 'Bar',
      description:
        'A block 32px (pixels) tall in the status colour. It has role="img" and aria-roledescription="status bar", which tell screen readers what it is, and its name is the status word plus the label.',
    },
    { part: 'Tooltip', description: 'The same text as the name, shown on hover and on keyboard focus.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. Names the row, for example "Uptime, last 30 days".' },
    { name: 'items', type: 'readonly StatusTrackerItem[]', description: 'Required. Oldest first.' },
    { name: 'summary', type: 'ReactNode', description: 'Shown on the right of the label row, for example "99.2% up".' },
    {
      name: 'statusLabels',
      type: 'Partial<Record<StatusTrackerStatus, string>>',
      description: 'Replaces the status words: Operational, Degraded, Down, No data.',
    },
    { name: 'className', type: 'string', description: 'Added to the root.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the root.' },
    { name: 'id (StatusTrackerItem)', type: 'string', description: 'Required. A key that never changes for that item.' },
    {
      name: 'status (StatusTrackerItem)',
      type: "'ok' | 'warning' | 'hostile' | 'neutral'",
      description: 'Required. ok means up. warning means degraded. hostile means down or failed. neutral means no data.',
    },
    {
      name: 'label (StatusTrackerItem)',
      type: 'string',
      description: 'Required. The period and what happened, for example "12 Oct: 2 alerts, 14 min degraded".',
    },
    {
      name: 'statusTrackerText()',
      type: '(item, words?) => string',
      description: 'Builds the text a bar uses for its name and tooltip, for example "Degraded. 12 Oct: 2 alerts".',
    },
  ],
  traits: [
    {
      id: 'status',
      traitType: 'state',
      kind: 'enum',
      appliesTo: ['StatusTrackerItem'],
      vocabulary: 'status-tone',
      description: 'How one period went, as the bar’s colour and as the word said and shown before its label (Operational, Degraded, Down, No data, unless statusLabels renames them).',
      values: [
        { id: 'ok', description: 'Up or healthy for the whole period: an ok-coloured bar, Operational.' },
        { id: 'warning', description: 'Degraded for some of the period, while still working: a warning-coloured bar, Degraded.' },
        { id: 'hostile', description: 'Down or failed during the period: a hostile-coloured bar, Down.' },
        { id: 'neutral', description: 'Nothing recorded for the period: a quiet bar that is still visible, No data.' },
      ],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves into the row as one stop, landing on the last bar that had focus (the newest, at the right, the first time) and showing its tooltip; the next Tab leaves the row.' },
    { key: 'ArrowLeft', does: 'Moves focus one bar older, to the left, and shows its tooltip. On the oldest bar it stays put.' },
    { key: 'ArrowRight', does: 'Moves focus one bar newer, to the right, and shows its tooltip. On the newest bar it stays put.' },
    { key: 'Home', does: 'Moves focus to the oldest bar, at the left end, and shows its tooltip.' },
    { key: 'End', does: 'Moves focus to the newest bar, at the right end, and shows its tooltip.' },
    { key: 'Escape', does: 'Hides the tooltip. Focus stays on the bar.' },
  ],
  rules: [
    {
      id: 'label-period-and-event',
      level: 'should',
      statement:
        'Write each item label with its period and what happened, not just the status, because the status word is added for you.',
    },
    {
      id: 'headline-in-summary',
      level: 'should',
      statement:
        'Put the headline figure in `summary`, so the row has a number people can read before they explore it.',
    },
    {
      id: 'neutral-for-no-data',
      level: 'should',
      statement: 'Use `neutral` for periods with no data, so a gap looks like a gap and not like a healthy day.',
    },
    {
      id: 'no-status-word-in-label',
      level: 'should-not',
      statement: "Start an item label with the status word as well, because it's already said first.",
    },
    {
      id: 'no-more-than-90-bars',
      level: 'should-not',
      statement: 'Use it for more than about 90 bars, because at a 320px-wide screen the bars get thinner than 2px.',
    },
    {
      id: 'no-clickable-bars',
      level: 'should-not',
      statement: "Make a bar do anything when clicked, because it's a reading, not a control.",
    },
  ],
}
