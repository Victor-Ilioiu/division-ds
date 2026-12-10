import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Timeline',
  title: 'Timeline',
  aliases: ['Activity feed'],
  tier: 'molecules',
  slug: 'timeline',
  summary:
    'Events in time order down a vertical line. Each one has a square marker with an icon, a title line, a time and an optional body. You can group them by day, or not.',
  whenToUse: [
    {
      level: 'should',
      statement: 'A record of what happened to one thing, newest or oldest first, such as a shipment, a depot or an account.',
    },
    {
      level: 'should-not',
      statement: 'Steps of a flow someone is going through.',
      alternatives: [
        { to: 'Stepper', note: 'the person is in the middle of a flow of steps.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Rows people sort and compare.',
      alternatives: [
        { to: 'DataTable', note: 'people sort and compare the entries across columns.' },
      ],
    },
  ],
  alternatives: [
    { to: 'LogFeed', note: 'the events are a running stream from a system and only the last few matter.' },
    { to: 'CommentThread', note: 'people discuss the item, rather than recording what happened to it.' },
    { to: 'ChatThread', note: 'the record is a conversation with an assistant.' },
  ],
  anatomy: [
    { part: 'List', description: 'An ol (numbered list element) named by label. It holds items, groups, or both.' },
    { part: 'Group', description: 'A list item with a heading in a monospaced font, a thin line running to the edge, and its own ol.' },
    { part: 'Marker', description: 'A 28px (pixel) square holding the icon, outlined and coloured by tone.' },
    { part: 'Rail', description: 'A thin line from each marker to the next. There\'s none after the last event in a list.' },
    { part: 'Title line', description: 'The title, then meta, then the time on the right inside a <time dateTime> element, which gives machines the exact date.' },
    { part: 'Body', description: 'Optional text under the title.' },
    { part: 'Details', description: 'Optional, hidden behind a "Show details" button. The button has aria-expanded, which tells screen readers whether the details are open.' },
  ],
  props: [
    { name: 'label (Timeline)', type: 'string', description: 'Required. Names the list.' },
    { name: 'className (Timeline)', type: 'string', description: 'Added to the root ol.' },
    { name: 'title (TimelineGroup)', type: 'string', description: 'Required. A day or a period, for example "Today".' },
    { name: 'level (TimelineGroup)', type: '2 | 3 | 4', default: '3', description: "The heading level of the group title (2 means an h2, and so on)." },
    { name: 'icon (TimelineItem)', type: 'ReactNode', description: 'Required. A lucide icon, there for decoration only.' },
    {
      name: 'tone (TimelineItem)',
      type: "'neutral' | 'signal' | 'ok' | 'warning' | 'hostile' | 'info'",
      default: "'neutral'",
      description: "Colours the marker, with the same meanings as Badge. The title still says it in words.",
    },
    { name: 'title (TimelineItem)', type: 'ReactNode', description: 'Required. What happened, in one line.' },
    { name: 'meta (TimelineItem)', type: 'ReactNode', description: 'Beside the title: who did it, or a Badge with the outcome.' },
    { name: 'time (TimelineItem)', type: 'string', description: 'Required. An ISO datetime (a date and time written in the international standard format), used for <time dateTime>.' },
    { name: 'timeLabel (TimelineItem)', type: 'string', description: 'Required. What people see, for example "09:40" or "Mon 12 Oct".' },
    { name: 'details (TimelineItem)', type: 'ReactNode', description: 'Extra information, folded away behind a "Show details" button.' },
  ],
  traits: [
    {
      id: 'level',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      appliesTo: ['TimelineGroup'],
      description:
        'Which heading element the group title renders. The look stays the same at every level; pick the one below the heading the timeline sits under.',
      values: ['3', '2', '4'],
    },
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'status-tone',
      appliesTo: ['TimelineItem'],
      description:
        'The status of one event, as the colour of its marker’s icon and outline, with Badge’s meanings. The title still says it in words.',
      values: ['neutral', 'signal', 'ok', 'warning', 'hostile', 'info'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves through the events in time order, stopping on anything focusable you put in an event (a link in its title, meta or body) and on its "Show details" button when it has details. Hidden details are skipped until they are shown. The list, the markers and the times are never stops.' },
    { key: 'Enter', does: 'On "Show details", opens the details under the button, which then reads "Hide details"; on "Hide details", closes them. Focus stays on the button either way.' },
    { key: 'Space', does: 'On "Show details" or "Hide details", does the same as Enter when the key is released, and focus stays on the button.' },
  ],
  rules: [
    { sameAs: 'status-with-word', level: 'must' },
    {
      id: 'label-what-it-records',
      level: 'should',
      statement: 'Label the timeline for what it records, for example "Activity on Depot 4".',
    },
    { id: 'group-by-day', level: 'should', statement: 'Group by day once there are more than a handful of events.' },
    {
      id: 'one-line-title',
      level: 'should',
      statement: 'Keep the title to one line, and put the rest in the body or `details`.',
    },
    { sameAs: 'tone-by-meaning', level: 'should' },
    {
      id: 'no-flows',
      level: 'should-not',
      statement: 'Use a `Timeline` for a flow someone is going through, because that is what `Stepper` is for.',
    },
    {
      id: 'no-only-copy-in-details',
      level: 'should-not',
      statement: 'Put the only copy of something important in `details`.',
    },
    {
      id: 'no-colour-every-marker',
      level: 'should-not',
      statement: 'Colour every marker, because neutral is the default for a reason.',
    },
  ],
}
