import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'LogFeed',
  title: 'Log feed',
  aliases: ['Event log', 'Log viewer'],
  tier: 'molecules',
  slug: 'log-feed',
  summary:
    'A short, read-only list of recent events in the data font: "01 name → detail", the newest line bright and the older ones at rest, with an optional prompt line on top.',
  anatomy: [
    { part: 'Log region', description: 'A div with role="log", named by label, so new lines are announced politely.' },
    { part: 'Prompt', description: 'Optional. A ">" then the prompt text and a block caret, which pulses only without reduced motion.' },
    { part: 'Entries', description: 'A numbered ordered list. The newest line is text.active; older lines text.rest; numbers text.muted.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. Names the log region.' },
    { name: 'entries', type: '{ name: ReactNode; detail?: ReactNode }[]', description: 'Required. Oldest first; the last one is the newest.' },
    { name: 'prompt', type: 'ReactNode', description: 'A line above the entries, followed by a caret.' },
    { name: 'start', type: 'number', default: '1', description: 'The number of the first entry.' },
    { name: 'className', type: 'string', description: "Merged with the component's classes." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the log div.' },
  ],
  traits: [],
  keyboard: { none: 'Not focusable: a short read-only list with nothing to operate, read in place.' },
  whenToUse: [
    {
      level: 'should',
      statement: 'The last few things that happened, such as recent sync events beside a dashboard panel.',
    },
    {
      level: 'should-not',
      statement: 'A live shell session.',
      alternatives: [
        { to: 'Terminal', note: 'the process is live and the person can type into it.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Notifications people act on.',
      alternatives: [
        { to: 'ListItem', note: 'each entry carries an action, such as Open or Dismiss.' },
      ],
    },
  ],
  alternatives: [
    { to: 'Timeline', note: 'the events belong to one thing, such as a shipment, and its whole history matters.' },
  ],
  rules: [
    {
      id: 'last-entries',
      level: 'should',
      statement: 'Keep it to the last 5 to 10 entries.',
    },
    {
      id: 'name-and-detail',
      level: 'should',
      statement: 'Write the name as the thing that acted and the detail as what it did.',
    },
    {
      id: 'no-actions',
      level: 'should-not',
      statement: 'Put actions in it, because it is read-only.',
    },
    {
      id: 'no-prose',
      level: 'should-not',
      statement: 'Use it for prose, because long text belongs in the body font.',
    },
  ],
}
