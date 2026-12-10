import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'StatusChip',
  title: 'Status chip',
  tier: 'atoms',
  slug: 'status-chip',
  summary:
    'A small filled tag with one short uppercase word in the data font, beside a row or a value: NEW, CAP, TREND. It is a solid Badge with a fixed size and type, so it adds no colour of its own.',
  anatomy: [
    { part: 'Badge', description: 'A solid Badge at size sm, 18px tall. Every fill and ink pair is the Badge’s gated one.' },
    { part: 'Word', description: 'JetBrains Mono, 11px, uppercase, semibold.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. One short word.' },
    { name: 'tone', type: "'neutral' | 'signal' | 'ok' | 'warning' | 'hostile' | 'info'", default: "'neutral'", description: 'A Badge status tone. neutral by default; signal only for the one thing to act on.' },
    { name: 'className', type: 'string', description: "Merged with the component's classes." },
    { name: 'ref', type: 'Ref<HTMLSpanElement>', description: 'Passed through to the Badge.' },
    { name: '...rest', type: 'HTMLAttributes<HTMLSpanElement>', description: 'Every native attribute, except the Badge props it fixes (size, emphasis, dot, icon, color, severity).' },
  ],
  traits: [
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'status-tone',
      description: "The status the chip shows, as the solid Badge's fill and ink for that tone. Signal only for the one thing on screen to act on.",
      values: ['neutral', 'signal', 'ok', 'warning', 'hostile', 'info'],
    },
  ],
  keyboard: { none: 'Not focusable: a status word, read in place with the row or value it sits beside.' },
  whenToUse: [
    {
      level: 'should',
      statement: 'One short state word beside a row or a value in a dense panel, such as NEW beside a list row.',
    },
    {
      level: 'should-not',
      statement: 'A status that needs a sentence, an icon or a colour someone chose.',
      alternatives: [
        { to: 'Badge', note: 'the status needs more than one short word, an icon or a custom colour.' },
      ],
    },
  ],
  alternatives: [
    { to: 'Tag', note: 'the chip can be removed, such as an active filter.' },
  ],
  rules: [
    {
      id: 'one-short-word',
      level: 'should',
      statement: 'Keep it to one word of up to about six letters.',
    },
    { sameAs: 'tone-by-meaning', level: 'should' },
    {
      id: 'no-second-signal-chip',
      level: 'should-not',
      statement: 'Put more than one `signal` chip on a screen.',
    },
    {
      id: 'no-only-status-in-sorted-column',
      level: 'should-not',
      statement: 'Make it the only place a status lives in a column people sort or filter by.',
    },
  ],
}
