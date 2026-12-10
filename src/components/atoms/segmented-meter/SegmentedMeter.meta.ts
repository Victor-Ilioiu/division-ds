import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'SegmentedMeter',
  title: 'Segmented meter',
  tier: 'atoms',
  slug: 'segmented-meter',
  summary:
    'A row of small squares for a count out of a small total: filled, empty, or struck through for a step that does not apply. It reads at a glance where a bar would need a number beside it.',
  anatomy: [
    { part: 'Meter', description: 'A div with role="meter", named by label, with its value spoken as valueText.' },
    { part: 'Filled squares', description: 'Painted in the tone: accent.signal.fill, or a category fill.' },
    { part: 'Empty squares', description: 'A one-pixel text.muted outline, which passes the 3:1 graphic floor on every surface.' },
    { part: 'Struck squares', description: 'An empty square with a diagonal line: a step that does not apply.' },
  ],
  props: [
    { name: 'value', type: 'number', description: 'Required. How many squares are filled. Clamped to 0 to max.' },
    { name: 'max', type: 'number', description: 'Required. How many squares there are. Keep it to about 12; past that, use Progress.' },
    { name: 'none', type: 'number', default: '0', description: 'Squares after the filled ones that are struck through, for steps that do not apply.' },
    { name: 'tone', type: "'signal' | CategoryColor", default: "'signal'", description: 'The fill. signal is the accent; the rest are the category fills.' },
    { name: 'label', type: 'string', description: 'Required. The accessible name, for example "Checks passed".' },
    { name: 'valueText', type: 'string', description: 'What a screen reader says for the value. Defaults to "{value} of {max}".' },
    { name: 'className', type: 'string', description: "Merged with the component's classes." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the meter div.' },
    { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', description: 'Every native attribute, passed onto the meter div.' },
  ],
  traits: [
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'category-color',
      description:
        'The fill of the filled squares: the signal accent, or one of the ten category fills. Empty and struck squares stay a muted outline whatever the tone.',
      values: [
        {
          id: 'signal',
          description: 'The orange signal fill, the accent.',
          useWhen: 'The one meter on a screen that asks for action.',
        },
        { id: 'gray', useWhen: 'The meter belongs to a catch-all group, or to a group that is gray elsewhere on the screen.' },
        { id: 'brown', useWhen: 'The meter belongs to a group, like a project or a topic, that is brown elsewhere on the screen.' },
        { id: 'orange', useWhen: 'The meter belongs to a group, like a project or a topic, that is orange elsewhere on the screen.' },
        { id: 'yellow', useWhen: 'The meter belongs to a group, like a project or a topic, that is yellow elsewhere on the screen.' },
        { id: 'green', useWhen: 'The meter belongs to a group, like a project or a topic, that is green elsewhere on the screen.' },
        { id: 'teal', useWhen: 'The meter belongs to a group, like a project or a topic, that is teal elsewhere on the screen.' },
        { id: 'blue', useWhen: 'The meter belongs to a group, like a project or a topic, that is blue elsewhere on the screen.' },
        { id: 'purple', useWhen: 'The meter belongs to a group, like a project or a topic, that is purple elsewhere on the screen.' },
        { id: 'pink', useWhen: 'The meter belongs to a group, like a project or a topic, that is pink elsewhere on the screen.' },
        { id: 'red', useWhen: 'The meter belongs to a group, like a project or a topic, that is red elsewhere on the screen.' },
      ],
    },
  ],
  keyboard: { none: 'Not focusable: a read-only count, read in place with the label beside it.' },
  whenToUse: [
    {
      level: 'should',
      statement: 'A small count out of a small total where each unit matters, such as 3 of 5 checks passed.',
    },
    {
      level: 'should-not',
      statement: 'A percentage or a large total.',
      alternatives: [
        { to: 'Progress', note: 'the total is large or the value is a percentage.' },
      ],
    },
  ],
  rules: [
    {
      id: 'value-in-words',
      level: 'must',
      statement:
        'Put the number in words nearby, or in `valueText`, so the meter is never the only place the value lives.',
    },
    {
      id: 'signal-for-action',
      level: 'should',
      statement:
        'Use `tone="signal"` for the one meter on a screen that asks for action, and a category fill otherwise.',
    },
    {
      id: 'no-more-than-12-squares',
      level: 'should-not',
      statement: 'Use more than about 12 squares, because they stop being countable.',
    },
    {
      id: 'no-struck-for-failed',
      level: 'should-not',
      statement:
        'Use struck squares for failed steps, because they mean "does not apply" and a failure is a status with a word.',
    },
  ],
}
