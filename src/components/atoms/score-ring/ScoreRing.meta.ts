import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'ScoreRing',
  title: 'Score ring',
  aliases: ['Gauge', 'Score gauge'],
  tier: 'atoms',
  slug: 'score-ring',
  summary:
    'One 0 to 100 score shown as a ring with the number in its centre, split into bands the way Lighthouse (Google’s website audit tool) bands its scores. It’s a meter, so a screen reader, the software that reads the page aloud, hears both the score and its band.',
  anatomy: [
    { part: 'Ring', description: 'A hairline track plus an arc as long as the score, with square (butt) ends.' },
    { part: 'Arc colour', description: 'Set by band: hostile below 50, warning from 50 to 89, ok from 90. Colour is never the only signal, because the number is always printed.' },
    { part: 'Ticks', description: 'Three marks outside the ring at 0, 50 and 90. They mark the start and the two band boundaries.' },
    { part: 'Number', description: 'The score in display figures, centred in the ring.' },
    { part: 'Label', description: 'Mono (a monospaced font), uppercase, under the ring. It’s also the meter’s accessible name, the name assistive tech announces for it.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. What’s being scored. It’s both the accessible name and the caption.' },
    { name: 'value', type: 'number', description: 'Required. 0 to 100, clamped and rounded to a whole number.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The ring is 56, 96 or 128px (pixels) wide.' },
    { name: 'className', type: 'string', description: 'Merged with the meter’s classes. Later Tailwind utilities (Tailwind is the CSS framework the system uses) win.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Points to the meter.' },
    {
      name: '...rest',
      type: "Omit<HTMLAttributes<HTMLDivElement>, 'children'>",
      description: 'Every native div prop except children, spread onto the meter. The ring draws its own content.',
    },
    { name: 'scoreBand()', type: "(value: number) => 'hostile' | 'warning' | 'ok'", description: 'The banding the ring uses. It’s exported so a table or a sentence beside the ring agrees with it.' },
  ],
  traits: [
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description: 'The width of the ring and the size of the number in its centre.',
      values: [
        { id: 'md', description: 'A 96px ring with a 30px number: the everyday size.', useWhen: 'A row of scores that make up one report, on a page or in a panel.' },
        { id: 'sm', description: 'A 56px ring with an 18px number and a thicker stroke, so the arc still reads.', useWhen: 'A score in a table row, a card or a dense summary.' },
        { id: 'lg', description: 'A 128px ring with a 36px number.', useWhen: 'The one headline score a page is about, like an overall audit result.' },
      ],
    },
  ],
  keyboard: { none: 'Not focusable: a read-only meter whose score and band screen readers reach by reading, not by Tab.' },
  whenToUse: [
    {
      level: 'should',
      statement: 'A score from 0 to 100 with good and bad bands, such as an audit, a health check or a quality score.',
    },
    { level: 'should', statement: 'Several scores side by side that read as one report.' },
    {
      level: 'should-not',
      statement: 'Progress through a task.',
      alternatives: [
        { to: 'Progress', note: 'the number says how far a task has got, not how good something is.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A number with its change over time.',
      alternatives: [
        { to: 'Stat', note: 'the number matters together with how it has moved, not against bands.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Parts of a whole.',
      alternatives: [
        { to: 'ChartPanel', note: 'the parts of a whole need a donut chart with its numbers as a table.' },
      ],
    },
  ],
  rules: [
    {
      id: 'rings-in-a-row',
      level: 'should',
      statement: 'Put several rings in a row for one report, like Lighthouse’s four scores.',
    },
    { id: 'name-the-score', level: 'should', statement: 'Name what’s being scored in a word or two.' },
    { id: 'state-weakest-score', level: 'should', statement: 'State the weakest score in the sentence beside the rings.' },
    {
      id: 'no-coloured-number',
      level: 'should-not',
      statement: 'Colour the number, because the arc carries the band and the number stays `text.primary`.',
    },
    {
      id: 'no-value-not-out-of-100',
      level: 'must-not',
      statement: 'Use it for a value that is not out of 100; rescale it first, or use `Stat`.',
    },
  ],
}
