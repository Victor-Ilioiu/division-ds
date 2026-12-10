import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Breadcrumbs',
  title: 'Breadcrumbs',
  aliases: ['Breadcrumb', 'Breadcrumb trail'],
  tier: 'molecules',
  slug: 'breadcrumbs',
  summary:
    "Shows where this page sits among the pages above it. The last level is the current page, shown as text. Every level above it is a link.",
  anatomy: [
    { part: 'nav', description: "A navigation landmark (a region screen readers can jump to) named 'Breadcrumb'." },
    { part: 'ol', description: 'An ordered list, because the order is the information.' },
    { part: 'Level', description: 'A quiet Link.' },
    {
      part: 'Current page',
      description: "Text with aria-current=page, which tells screen readers it's the page you're on. Never a link to itself.",
    },
    { part: 'Separator', description: 'A slash in monospaced type, marked aria-hidden so screen readers skip it.' },
    {
      part: 'Gap',
      description:
        "An ellipsis (…) when the middle levels are collapsed, read out as 'more levels' by screen readers. It isn't a button.",
    },
  ],
  props: [
    {
      name: 'items',
      type: 'Crumb[]',
      description: '{ label, href? }. A level with no href shows as plain text.',
    },
    { name: 'maxItems', type: 'number', description: 'Collapse the trail when it has more levels than this. It never goes below 3.' },
    { name: 'label', type: 'string', default: "'Breadcrumb'", description: 'The name of the nav landmark.' },
    { name: 'className', type: 'string', description: 'Merged onto the nav.' },
    {
      name: 'renderLink',
      type: '(props: LinkRenderProps) => ReactNode',
      default: 'a plain anchor',
      description: "How each linked level is drawn. Pass your router's link component to move between pages inside the app.",
    },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'Passed through to the nav DOM element.' },
  ],
  traits: [],
  keyboard: [
    { key: 'Tab', does: 'Moves focus through the linked levels, first to last. The current page, a level without an href and the collapsed gap are not stops.' },
    { key: 'Enter', does: 'On a level: follows its link, through renderLink when you pass one. Focus then goes wherever the new page puts it.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'Showing where a page sits in a hierarchy more than one level deep.' },
    {
      level: 'should-not',
      statement: 'Steps in a sequence.',
      alternatives: [
        { to: 'Stepper', note: 'the trail is the steps of a flow, not the levels of a hierarchy.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A site with only one level of pages, where the trail would repeat the page title.',
    },
  ],
  rules: [
    {
      id: 'start-at-root',
      level: 'should',
      statement:
        'Start from the top of the hierarchy, not from the home page, when the site has one obvious root.',
    },
    {
      id: 'crumb-is-heading',
      level: 'should',
      statement: "Use the page's own heading text as its crumb.",
    },
    {
      id: 'collapse-with-max-items',
      level: 'should',
      statement: 'Collapse long trails on narrow layouts with `maxItems`.',
    },
    {
      id: 'no-breadcrumbs-for-steps',
      level: 'should-not',
      statement: 'Use breadcrumbs for a sequence of steps, because that is a `Stepper`.',
    },
    {
      id: 'no-trail-one-level-deep',
      level: 'should-not',
      statement: 'Put a breadcrumb trail on a page that is only one level deep.',
    },
    {
      id: 'no-link-current-page',
      level: 'must-not',
      statement: 'Make the current page a link.',
    },
  ],
}
