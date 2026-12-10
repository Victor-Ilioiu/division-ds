import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Stepper',
  title: 'Stepper',
  aliases: ['Steps', 'Step indicator'],
  tier: 'molecules',
  slug: 'stepper',
  summary:
    'Shows where someone is in a flow of several steps. Finished steps get a check mark on the neutral selected surface, with no orange; the current one takes the neutral selected look (a selected surface with a 2px signal underline), and the rest wait as outlines.',
  anatomy: [
    { part: 'List', description: 'An ol (numbered list element) named by label.' },
    {
      part: 'Marker',
      description:
        'A 28px (pixel) square. Done: the neutral selected surface with a check. Current: the neutral selected surface and a 2px signal underline, with its number, without leading zeros, because dimmed zeros can\'t keep enough contrast against the surface. Upcoming: an outline with the two-digit number, leading zero included.',
    },
    {
      part: 'Connector',
      description:
        'A 2px line that takes the selection border colour once the step before it is done. Horizontal: hidden when the steps stack, below the sm breakpoint (the small-screen width). Vertical: always shown, running down between the markers.',
    },
    { part: 'Label', description: 'In a monospaced font, with its status spelled out in words for screen readers.' },
    { part: 'Description', description: 'Optional, under the label. The vertical layout gives it the most room.' },
  ],
  props: [
    { name: 'steps', type: 'Step[]', description: 'Required. { label: string; description?: string }.' },
    {
      name: 'current',
      type: 'number',
      description: 'Counts from 0. steps.length means every step is complete.',
    },
    { name: 'label', type: 'string', default: "'Progress'", description: "The list's accessible name, the name screen readers announce." },
    {
      name: 'orientation',
      type: "'horizontal' | 'vertical'",
      default: "'horizontal'",
      description: 'Horizontal runs in a row from sm up and stacks below it. Vertical is a column at every width, with connectors.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Merged with the root classes. If two Tailwind utilities clash, the later one wins.',
    },
    { name: 'ref', type: 'Ref<HTMLOListElement>', description: 'Passed through to the root ol.' },
  ],
  traits: [
    {
      id: 'orientation',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'orientation',
      description: 'Which way the steps run. The markers, colours and spoken status are the same either way.',
      values: [
        {
          id: 'horizontal',
          description:
            'A row from the sm breakpoint up, with connectors spanning the width between markers. Below sm the steps stack.',
          useWhen: 'The steps lead a multi-step flow, like a checkout, across the top of the page.',
        },
        {
          id: 'vertical',
          description:
            'A column at every width: the markers form a rail with a 2px connector between them, and each step’s text sits to the right with room for a description.',
          useWhen: 'A sequence read top to bottom beside other content, like a shipment’s progress on an order page.',
        },
      ],
    },
  ],
  keyboard: { none: 'Not focusable: it only shows the steps, so the Back and Continue buttons in the flow take the focus.' },
  whenToUse: [
    { level: 'should', statement: 'Showing where someone is in a flow of two to five steps.' },
    {
      level: 'should-not',
      statement: 'Sections that are equally important.',
      alternatives: [
        { to: 'Tabs', note: 'the sections are equal and visited in any order.' },
      ],
    },
    { level: 'should-not', statement: 'A single step, which needs no stepper.' },
  ],
  alternatives: [
    { to: 'Accordion', note: 'people open sections by their heading, in any order, such as frequently asked questions.' },
    { to: 'Breadcrumbs', note: 'the trail shows the levels of a hierarchy, not the steps of a flow.' },
    { to: 'Pagination', note: 'the person moves through one long list a page at a time.' },
    { to: 'KanbanBoard', note: 'many items move through named stages at once.' },
    { to: 'Timeline', note: 'the steps already happened and are a record, not a flow someone is in.' },
  ],
  rules: [
    {
      id: 'five-steps-or-fewer',
      level: 'should',
      statement: 'Keep it to five steps or fewer.',
    },
    {
      id: 'name-steps',
      level: 'should',
      statement: 'Name steps for what happens in them, ‘Shipping’ rather than ‘Step 1’.',
    },
    {
      id: 'label-after-flow',
      level: 'should',
      statement: 'Label the list after the flow, such as ‘Checkout progress’.',
    },
    {
      id: 'vertical-beside-content',
      level: 'should',
      statement:
        'Use `orientation="vertical"` beside other content, or when steps have descriptions, like a shipment on an order page.',
    },
    {
      id: 'no-clickable-steps',
      level: 'should-not',
      statement: 'Make steps clickable so people can skip ahead.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/molecules/stepper/Stepper.tsx',
          note: 'TypeScript rejects it: a step takes only a string `label` and `description` (no `href`, no handler, no link inside), and `Stepper` takes no `onClick`',
        },
      ],
    },
    {
      id: 'no-stepper-for-sections',
      level: 'should-not',
      statement: 'Use a `Stepper` for equally important sections, because that is what `Tabs` is for.',
    },
    {
      id: 'no-single-step',
      level: 'should-not',
      statement: 'Show a `Stepper` for a single step.',
    },
  ],
}
