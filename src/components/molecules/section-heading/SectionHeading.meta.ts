import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'SectionHeading',
  title: 'Section heading',
  aliases: ['Section title'],
  tier: 'molecules',
  slug: 'section-heading',
  summary:
    "The heading that opens a section of a page: a title under a hairline, with an optional description and an optional action. The page tells it which heading level to use, because only the page knows its own outline.",
  anatomy: [
    {
      part: 'Rule',
      description: 'A hairline along the top, in border.hairline-strong. It marks where the section starts.',
    },
    {
      part: 'Index',
      description:
        "Optional. A two-digit number in monospace type, on its own line above the title, and aria-hidden so screen readers skip it. The leading zero is in numeral.pad and the digit in accent.signal.text. It sits above the title, not in front, so the title keeps the same left edge as its description and its section.",
    },
    {
      part: 'Title',
      description:
        'The heading element, h2 to h4 (heading levels 2 to 4). Oxanium, uppercase, 20px (pixels), going up to 24px when the heading has 42rem or more of width.',
    },
    { part: 'Description', description: 'Optional. Body text in text.secondary, at most 60 characters a line.' },
    {
      part: 'Action',
      description: "Optional. One control at the far end of the row. It drops under the text when there isn't room.",
    },
  ],
  props: [
    { name: 'title', type: 'string', description: 'Required. The heading text.' },
    {
      name: 'level',
      type: '2 | 3 | 4',
      description:
        "Required, with no default. The heading level the page outline needs at this point. Leave it out and the code won't compile.",
    },
    { name: 'description', type: 'ReactNode', description: 'One or two sentences under the title.' },
    {
      name: 'action',
      type: 'ReactNode',
      description: 'A single control at the end of the row, usually a link to the full list.',
    },
    {
      name: 'index',
      type: 'number',
      description: "The section's position in a numbered run of sections, drawn above the title. It's decoration and never part of the heading's name.",
    },
    {
      name: 'id',
      type: 'string',
      description:
        'Goes on the heading element, not the wrapper, so a section can point aria-labelledby at it (that\'s how the section gets its name for screen readers).',
    },
    { name: 'className', type: 'string', description: 'Added to the root. Where Tailwind utility classes clash, the later one wins.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the root element.' },
  ],
  traits: [
    {
      id: 'level',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description:
        'Which heading element the title renders. Required, with no default: only the page knows where the heading sits in its outline. The look is the same at every level.',
      values: ['2', '3', '4'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves to the action you pass, after anything focusable in the description. The heading, its number and the description text are never stops, so a heading with no action is passed over." },
  ],
  whenToUse: [
    { level: 'should', statement: 'Opening a section of a page, at the heading level that carries on the outline.' },
    {
      level: 'should-not',
      statement: 'The page title.',
      alternatives: [
        { to: 'PageHeader', note: 'the heading is the title of the page.' },
      ],
    },
  ],
  rules: [
    {
      id: 'level-continues-outline',
      level: 'must',
      statement:
        'Pass the `level` that carries on the page outline (`h2` under the page `h1`, `h3` inside an `h2` section), not one picked for its size, because the size is the same at every level.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line',
        },
      ],
    },
    {
      id: 'labelled-section',
      level: 'should',
      statement:
        'Give the heading an `id` and point the section at it with `aria-labelledby`, so the region has a name.',
    },
    {
      id: 'action-names-destination',
      level: 'should',
      statement: 'Name the action after where it goes: "All replicas", not "View all" four times on one page.',
    },
    { id: 'number-all-or-none', level: 'should', statement: 'Number every section in a run, or none of them.' },
    {
      id: 'no-page-title',
      level: 'should-not',
      statement: "Use it as the page title, because a page has one `h1`, and that isn't a section opener.",
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/molecules/section-heading/SectionHeading.tsx',
          note: 'TypeScript rejects `level={1}`: `level` is 2, 3 or 4; a SectionHeading at the top of a page that has no `h1` still compiles',
        },
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line: one PageHeader, so one `h1`',
        },
      ],
    },
    {
      id: 'no-second-action',
      level: 'should-not',
      statement: 'Put more than one control in the action slot, because a second one belongs in the section body.',
    },
    {
      id: 'no-stacked-headings',
      level: 'should-not',
      statement: 'Stack one straight under another, because a section heading opens content, not a second heading.',
    },
  ],
}
