import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Accordion',
  title: 'Accordion',
  aliases: ['Collapsible', 'Disclosure', 'Expander'],
  tier: 'molecules',
  slug: 'accordion',
  summary:
    'Sections that open and close in place, each under its own heading. You can allow one open at a time or several, and draw them as plain rows split by thin lines or as a panel per section.',
  anatomy: [
    { part: 'Accordion', description: 'The root. It holds which sections are open and the variant, and every part below reads both.' },
    {
      part: 'AccordionItem',
      description:
        "One section. plain: a thin line under it. boxed: its own raised panel with the cut corner. The panel is drawn on a backing layer marked aria-hidden (hidden from screen readers), so the item itself is never clipped.",
    },
    {
      part: 'AccordionTrigger',
      description:
        'A button inside a heading of the level you choose. It uses the display typeface, has a chevron that turns half a revolution when the section is open, and is underlined on hover.',
    },
    {
      part: 'AccordionContent',
      description:
        "A region labelled by its trigger, in secondary text. It grows open over the base duration and shrinks shut faster (M7). When someone has asked their device for reduced motion, it snaps open and shut instead.",
    },
  ],
  props: [
    {
      name: 'type',
      type: "'single' | 'multiple'",
      description: 'Required on the root. single: opening one section closes the other. multiple: any number can be open.',
    },
    {
      name: 'collapsible',
      type: 'boolean',
      default: 'false',
      description: "single mode only. Lets the open section be closed again by its own trigger. You'll want it almost always.",
    },
    {
      name: 'variant',
      type: "'plain' | 'boxed'",
      default: "'plain'",
      description: 'plain: thin separator lines, for a long run of questions. boxed: a panel per section, for a few sections that each stand alone.',
    },
    {
      name: 'value (Root)',
      type: 'string | string[]',
      description: 'The open section when the page controls it: a string in single mode, an array in multiple mode.',
    },
    {
      name: 'defaultValue',
      type: 'string | string[]',
      description: 'The section or sections open at first, when the accordion keeps track itself (uncontrolled). Set on the root.',
    },
    {
      name: 'onValueChange',
      type: '(value: string | string[]) => void',
      description: 'Called when a section opens or closes (on the root). The argument has the same shape as type.',
    },
    { name: 'value (Item)', type: 'string', description: 'Required. The section’s own value.' },
    { name: 'disabled (Item)', type: 'boolean', default: 'false', description: "The section can't be opened or closed." },
    {
      name: 'level (Trigger)',
      type: '2 | 3 | 4 | 5 | 6',
      default: '3',
      description: 'The level of the heading the trigger sits in. Pick one below the heading the accordion appears under.',
    },
    {
      name: 'forceMount (Content)',
      type: 'true',
      description: "Keeps a closed panel in the page's code (the DOM, the browser's live model of the page), so the browser's find-in-page search can reach its content. It then skips the closing animation.",
    },
    {
      name: 'className',
      type: 'string',
      description: "Merged with each part’s classes. On AccordionContent it goes on the inner padded box, not the animated clipping box around it.",
    },
    { name: 'ref', type: 'Ref<HTMLElement>', description: "Passed through to the DOM element. Every part has one; the trigger’s is the button." },
  ],
  traits: [
    {
      id: 'variant',
      traitType: 'variant',
      kind: 'enum',
      description: 'How the sections are drawn. Set once on the root; the items, triggers and panels follow it.',
      values: [
        {
          id: 'plain',
          description: 'Hairlines between the sections and nothing else, with no surface of its own.',
          useWhen: 'A long run of questions on a page that already has its own surface, like an FAQ.',
        },
        {
          id: 'boxed',
          description: 'Every section on its own raised panel with a cut corner, with a gap between the panels.',
          useWhen: 'A few sections that each stand alone, such as settings groups.',
        },
      ],
    },
    {
      id: 'level',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      appliesTo: ['AccordionTrigger'],
      description:
        'Which heading element wraps the trigger button. The look stays the same; pick the level one below the heading the accordion sits under.',
      values: ['3', '2', '4', '5', '6'],
    },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      appliesTo: ['AccordionItem'],
      description: 'The section can not be opened or closed, and its trigger text turns to the disabled colour.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves focus to each section's trigger in page order. From a trigger whose section is open, Tab goes into that section's content first, then on to the next trigger. Disabled triggers and the content of closed sections are skipped." },
    { key: 'Enter', does: 'Opens the focused section, or closes it if it is open, as the key goes down; focus stays on the trigger. In single mode, opening one section closes the one that was open, and without collapsible the open section cannot be closed this way.' },
    { key: 'Space', does: 'Opens or closes the focused section the same way as Enter, but when the key is released. Focus stays on the trigger.' },
    { key: 'ArrowDown', does: 'With focus on a trigger, moves focus to the next trigger, skipping disabled ones. From the last trigger it wraps to the first. No section opens or changes.' },
    { key: 'ArrowUp', does: 'With focus on a trigger, moves focus to the previous trigger, skipping disabled ones. From the first trigger it wraps to the last.' },
    { key: 'Home', does: 'With focus on a trigger, moves focus to the first trigger that is not disabled.' },
    { key: 'End', does: 'With focus on a trigger, moves focus to the last trigger that is not disabled.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'Sections people scan by heading and open one or two of, such as frequently asked questions, grouped settings or long specifications.',
    },
    {
      level: 'should-not',
      statement: 'Steps in a sequence.',
      alternatives: [
        { to: 'Stepper', note: 'the sections are steps taken in order.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Equal views of the same thing.',
      alternatives: [
        { to: 'Tabs', note: 'one section shows at a time and each matters as much as the others.' },
      ],
    },
  ],
  rules: [
    {
      id: 'trigger-heading-level',
      level: 'must',
      statement:
        'Set `level` on `AccordionTrigger` so the triggers nest one level below the heading they appear under, because every trigger sits inside a heading, `h3` by default.',
      example: {
        wrong: '<AccordionTrigger>Shipping</AccordionTrigger> // under an h3 section title',
        right: '<AccordionTrigger level={4}>Shipping</AccordionTrigger>',
      },
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line, which reads the triggers as part of the outline',
        },
      ],
    },
    {
      id: 'collapsible-in-single',
      level: 'should',
      statement:
        'Set `collapsible` in single mode, because without it a single-mode accordion can never be fully closed again once a section is open, which surprises people.',
      example: {
        wrong: '<Accordion type="single">',
        right: '<Accordion type="single" collapsible>',
      },
    },
    {
      id: 'scan-by-heading',
      level: 'should',
      statement:
        'Use it for content people scan by its headings and open one or two of: an FAQ, a group of settings, long specifications.',
    },
    {
      id: 'trigger-reads-as-contents',
      level: 'should',
      statement:
        'Write each trigger as the question or the section name, so the closed list reads like a table of contents.',
    },
    {
      id: 'boxed-or-plain',
      level: 'should',
      statement: 'Use `boxed` for a few sections that each hold controls, and `plain` for a long list of text answers.',
    },
    {
      id: 'no-hiding-essentials',
      level: 'should-not',
      statement: 'Hide the one thing everyone needs inside a closed section; show it.',
    },
    { id: 'no-steps', level: 'should-not', statement: 'Use it for steps in a sequence, because that is `Stepper`.' },
    {
      id: 'no-equal-views',
      level: 'should-not',
      statement: 'Use it to switch between equal views of the same thing, because that is `Tabs`.',
    },
    {
      id: 'no-nested-accordion',
      level: 'should-not',
      statement: "Nest an accordion inside another accordion's content.",
    },
  ],
}
