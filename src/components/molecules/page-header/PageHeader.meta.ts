import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'PageHeader',
  title: 'Page header',
  aliases: ['Page title'],
  tier: 'molecules',
  slug: 'page-header',
  summary:
    'The top of a screen. It holds the page’s one h1 (the main, level-1 heading), and can add an eyebrow, a description, a breadcrumb trail and the page’s own actions at the far edge.',
  anatomy: [
    {
      part: 'Breadcrumbs',
      description: 'Optional. A Breadcrumbs trail above everything else, first in reading order.',
    },
    {
      part: 'Eyebrow',
      description:
        'Optional. A small label: JetBrains Mono, 12px (pixels), semibold, uppercase, in text.muted. It\'s a paragraph above the h1 and isn\'t part of the heading\'s name.',
    },
    {
      part: 'Title',
      description:
        'The page’s h1. Oxanium, semibold, 24px, growing to 30px when the header gets 48rem or more of width (a rem is the base text size, usually 16px).',
    },
    { part: 'Description', description: 'Optional. 16px body text in text.secondary, with lines no longer than 64 characters.' },
    {
      part: 'Actions',
      description:
        'Optional. The page’s own controls at the far edge, in a row with a 12px gap. The row drops under the title when it runs out of room.',
    },
  ],
  props: [
    { name: 'title', type: 'string', description: 'Required. The page’s name, shown as its h1.' },
    {
      name: 'eyebrow',
      type: 'ReactNode',
      description: 'A short label above the title: the area the page belongs to.',
    },
    { name: 'description', type: 'ReactNode', description: 'One or two sentences under the title.' },
    {
      name: 'actions',
      type: 'ReactNode',
      description: 'The page’s own actions, usually one or two Buttons. The component lays out the row and its gap.',
    },
    { name: 'breadcrumbs', type: 'ReactNode', description: 'A Breadcrumbs element, drawn above the eyebrow.' },
    {
      name: 'id',
      type: 'string',
      description: 'Goes on the h1, not the wrapper, so main can point aria-labelledby at it. That ARIA (Accessible Rich Internet Applications) attribute lets the main area take its name from the heading.',
    },
    {
      name: 'level',
      type: '1 | 2',
      default: '1',
      description: 'Use 2 only for a page-style header inside a page that already has its h1 (a pane, a tab panel). It looks the same either way.',
    },
    { name: 'className', type: 'string', description: 'Extra CSS classes, merged onto the outer element. When two Tailwind classes clash, the later one wins.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the outer element.' },
  ],
  traits: [
    {
      id: 'level',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description: 'Which heading element the title renders. The look is the same at both levels; a screen’s own header is its h1.',
      values: [
        { id: '1', useWhen: 'It is the screen’s own header, at the top of the page. Almost always.' },
        {
          id: '2',
          useWhen: 'A page-style header sits inside a page that already has its h1: a pane, a tab panel, a docs example.',
        },
      ],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves through the links in the breadcrumbs you pass, then through the actions you pass, in that order: the trail comes first in the page. The header, its title, eyebrow and description are never stops, so a header with neither slot filled is passed over.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'The top of every screen, with its one h1, an eyebrow, a description, breadcrumbs and page actions.',
    },
    {
      level: 'should-not',
      statement: 'A section inside a page.',
      alternatives: [
        { to: 'SectionHeading', note: 'the heading opens a part of the page, not the page itself.' },
      ],
    },
  ],
  alternatives: [
    { to: 'PanelHeader', note: 'the heading names one panel among several on a dense screen.' },
  ],
  rules: [
    {
      id: 'one-per-screen',
      level: 'must',
      statement: 'Use one `PageHeader` per screen, at the top, inside `main`.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line ("One `PageHeader`, so one `h1`"); where it sits is not on the line',
        },
      ],
    },
    {
      id: 'name-main-with-h1',
      level: 'must',
      statement:
        'Give the h1 an `id` and use it to name `main` when the page has more than one landmark (a named region screen readers can jump to).',
    },
    {
      id: 'eyebrow-names-area',
      level: 'should',
      statement:
        'Keep the eyebrow to the area’s name (“Operations”) and the title to the page’s, so the eyebrow names where the page sits and never repeats the title.',
    },
    {
      id: 'primary-action-last',
      level: 'should',
      statement: 'Put the page’s primary action last in the actions row, so it lands at the far edge.',
    },
    {
      id: 'no-filters-in-actions',
      level: 'should-not',
      statement:
        'Put the page’s filters or tabs in the `actions` slot, because they belong to the content under it.',
    },
    {
      id: 'no-level-on-screen-header',
      level: 'must-not',
      statement:
        "Pass `level={2}` to a screen's own `PageHeader`, because it is the screen's h1 (the examples on the docs page pass it only because that page has its own h1).",
      example: {
        wrong: '<PageHeader level={2} title="Orders" />',
        right: '<PageHeader title="Orders" />',
      },
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line: with `level={2}` the screen has no `h1`',
        },
      ],
    },
    {
      id: 'no-page-header-for-sections',
      level: 'must-not',
      statement:
        'Use a `PageHeader` for a section inside a page, because a page has one h1 and every heading under it is a `SectionHeading` at the level the outline of headings needs.',
      example: {
        wrong: `<PageHeader title="Inventory" />
<PageHeader title="Low stock" />`,
        right: `<PageHeader title="Inventory" />
<SectionHeading level={2} title="Low stock" />`,
      },
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line: one `PageHeader`, and section headings are `SectionHeading` at the level the outline needs',
        },
      ],
    },
    {
      id: 'no-breadcrumbs-array',
      level: 'must-not',
      statement:
        'Pass an array to `breadcrumbs`, because it is a slot that takes a `Breadcrumbs` element, which keeps its own `renderLink` and `maxItems`.',
      example: {
        wrong: '<PageHeader title="Inventory" breadcrumbs={[{ label: "Operations" }]} />',
        right:
          '<PageHeader title="Inventory" breadcrumbs={<Breadcrumbs items={[{ label: "Operations", href: "/ops" }, { label: "Inventory" }]} />} />',
      },
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/molecules/page-header/PageHeader.tsx',
          note: 'TypeScript rejects an array of crumb objects: `breadcrumbs` is a `ReactNode`; an array of elements still compiles',
        },
      ],
    },
    {
      id: 'no-second-h1',
      level: 'must-not',
      statement: 'Add a second h1 inside the description or the actions.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line ("One `PageHeader`, so one `h1`")',
        },
      ],
    },
  ],
}
