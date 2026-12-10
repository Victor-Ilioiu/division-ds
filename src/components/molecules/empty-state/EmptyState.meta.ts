import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'EmptyState',
  title: 'Empty state',
  aliases: ['Zero state', 'Blank slate', 'No results'],
  tier: 'molecules',
  slug: 'empty-state',
  summary:
    'What a list, a table or a page region shows when it has nothing in it: an icon, a title that names what is empty, a sentence on why, and the action that fills it.',
  anatomy: [
    {
      part: 'Frame',
      description:
        'A dashed edge in border.hairline-strong. It\'s the one border in the system that reads as an empty slot instead of a surface. Optional, through framed.',
    },
    {
      part: 'Icon tile',
      description:
        'Optional. A square on surface.sunken with a thin edge, holding a lucide icon in text.secondary. Screen readers skip it (aria-hidden), because the title already says what the icon would.',
    },
    {
      part: 'Title',
      description: 'A heading element, h2 to h4. Oxanium, semibold, 18px (pixels) at md size and 16px at sm (small), in text.primary.',
    },
    { part: 'Description', description: 'Optional. 14px body text in text.secondary, with lines no longer than 48 characters.' },
    {
      part: 'Actions',
      description: 'Optional. One or two Buttons, centred, in a row that wraps onto a new line with a 12px gap.',
    },
  ],
  props: [
    { name: 'title', type: 'string', description: 'Required. What is empty, said plainly: “No orders yet”.' },
    {
      name: 'level',
      type: '2 | 3 | 4',
      description: 'Required, with no default. The heading level the page\'s outline of headings needs at this point.',
    },
    { name: 'description', type: 'ReactNode', description: 'One or two sentences: why it\'s empty, or what fills it.' },
    {
      name: 'icon',
      type: 'ReactNode',
      description: 'A lucide icon element. The component sizes it and wraps it in a tile that screen readers skip (aria-hidden).',
    },
    { name: 'actions', type: 'ReactNode', description: 'One or two Buttons. The component lays out the row and its gap.' },
    {
      name: 'size',
      type: "'sm' | 'md'",
      default: "'md'",
      description: 'md for a page region. sm inside a table, a card or a panel.',
    },
    {
      name: 'framed',
      type: 'boolean',
      default: 'true',
      description: 'The dashed frame. Turn it off where the container already draws an edge.',
    },
    { name: 'className', type: 'string', description: 'Extra CSS classes, merged onto the outer element. When two Tailwind classes clash, the later one wins.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the outer element.' },
    {
      name: '...rest',
      type: "Omit<HTMLAttributes<HTMLDivElement>, 'title'>",
      description:
        'Any other div attribute, put on the outer element. role="status" goes here when nothing else on the page tells screen readers that the list has emptied.',
    },
  ],
  traits: [
    {
      id: 'level',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description:
        'Which heading element the title renders. Required, with no default: the page knows which level continues its outline here. The look stays the same.',
      values: ['2', '3', '4'],
    },
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description: 'How much room it takes: the padding, the icon tile and the title step.',
      values: [
        {
          id: 'md',
          description: 'Generous padding, the larger icon tile and a larger title.',
          useWhen: 'A page region, or a whole list or table that is empty.',
        },
        {
          id: 'sm',
          description: 'Tighter padding, a smaller icon tile and the base-size title.',
          useWhen: 'Inside a table, a card or a panel, where the md version would crowd the container.',
        },
      ],
    },
    {
      id: 'framed',
      traitType: 'variant',
      kind: 'boolean',
      description: 'A dashed hairline border around the whole block, which marks the area as an empty slot. On by default.',
      useWhen: 'Keep it on in open page space. Turn it off where the container already draws an edge, such as a card or a table.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus through the buttons you pass in actions, in order. The empty state, its icon and its text never take focus, so without actions it has no stops.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'A list, a table or a region with nothing in it, with the action that fills it.' },
    {
      level: 'should-not',
      statement: 'A list that is still loading.',
      alternatives: [
        { to: 'Skeleton', note: 'the content is on its way and its layout is known.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A failed load.',
      alternatives: [
        { to: 'Alert', note: 'the load failed and the person needs to know why and to retry.' },
      ],
    },
  ],
  rules: [
    {
      id: 'set-heading-level',
      level: 'must',
      statement:
        'Pass `level`, because only the page knows what the empty region is: a whole page (an `h2`, under the `h1`), a section (`h3`) or a card (`h4`).',
      example: {
        wrong: '<EmptyState title="No orders yet" />',
        right: '<EmptyState level={2} title="No orders yet" />',
      },
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/molecules/empty-state/EmptyState.tsx',
          note: 'TypeScript rejects an EmptyState without `level`, or with `level={1}`, and the `@ts-expect-error` lines in `EmptyState.test.tsx` fail the build if that stops; a level that compiles but skips one in the outline is not caught',
        },
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line, for a level that does not continue the outline',
        },
      ],
    },
    { sameAs: 'failed-load-alert', level: 'must' },
    {
      id: 'small-unframed-in-containers',
      level: 'should',
      statement:
        'Use `size="sm"` and `framed={false}` inside a table, a card or a panel, because the container already draws an edge and the `md` padding is sized for a page region.',
      example: {
        wrong: '<Card><EmptyState level={3} title="No notes" /></Card>',
        right: '<Card><EmptyState level={3} size="sm" framed={false} title="No notes" /></Card>',
      },
    },
    {
      id: 'title-names-what-is-empty',
      level: 'should',
      statement: 'Name what is empty in the title (“No orders yet”), not the state (“Empty”).',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "States" line: an empty list says what is empty',
        },
      ],
    },
    {
      id: 'description-says-what-fills-it',
      level: 'should',
      statement: 'Say in the description what fills it, or why a filter emptied it.',
    },
    {
      id: 'offer-the-fix',
      level: 'should',
      statement: 'Offer the action that fixes it: “Clear filters” after a filter, “Browse replicas” on an empty wishlist.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "States" line: an empty list offers the action that fills it',
        },
      ],
    },
    {
      id: 'no-empty-state-while-loading',
      level: 'should-not',
      statement:
        "Use it for a list that's still loading, because nothing has been found yet; show a spinner or a skeleton.",
    },
    {
      id: 'no-more-than-two-actions',
      level: 'should-not',
      statement: 'Put more than two actions in it, because a third belongs on the page, not in the empty region.',
    },
    {
      id: 'no-double-status',
      level: 'should-not',
      statement:
        'Add `role="status"` when a count on the page already announces the change, because a screen reader user would hear it twice.',
    },
  ],
}
