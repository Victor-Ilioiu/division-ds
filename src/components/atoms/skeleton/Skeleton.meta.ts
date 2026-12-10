import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Skeleton',
  title: 'Skeleton',
  aliases: ['Shimmer', 'Loading placeholder'],
  tier: 'atoms',
  slug: 'skeleton',
  summary:
    'A loading placeholder shaped like the content it stands in for: lines of text, a cut-corner block, or an Avatar’s footprint. The shapes themselves are silent. SkeletonGroup is what tells people the region is loading.',
  anatomy: [
    {
      part: 'Shape',
      description:
        'A border.hairline fill with a border.hairline-strong band sweeping across it every 1.6s. It’s see-through, so it reads on the page, a Card or an overlay. aria-hidden.',
    },
    { part: 'Text lines', description: '12px (pixel) bars, 8px apart, full width. When there are several, the last one is three fifths wide.' },
    { part: 'Block', description: 'Any rectangle, sized with className, with the 8px cut corner.' },
    { part: 'Avatar', description: 'An Avatar’s exact footprint: 24, 36 or 48px, with the corner cut at md and lg only.' },
    {
      part: 'SkeletonGroup',
      description: 'The container. It has aria-busy="true", which tells assistive tech the region is busy, and a visually hidden label that reads Loading… unless you name what’s loading.',
    },
  ],
  props: [
    { name: 'shape', type: "'text' | 'block' | 'avatar'", default: "'text'", description: 'What the placeholder stands in for.' },
    { name: 'lines', type: 'number', default: '1', description: 'Text only. The number of lines. Anything below 1 counts as 1.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Avatar only. Matches Avatar’s size prop.' },
    { name: 'className', type: 'string', description: 'Merged with the component classes. A block takes its width and height from here.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the root element.' },
    {
      name: '...rest',
      type: "Omit<HTMLAttributes<HTMLDivElement>, 'children'>",
      description: 'Every native div prop except children, because a skeleton draws its own shapes.',
    },
    {
      name: 'label (SkeletonGroup)',
      type: 'string',
      default: "'Loading…'",
      description: 'The hidden words a screen reader hears instead of the shapes.',
    },
    { name: 'className (SkeletonGroup)', type: 'string', description: 'Lay the placeholders out here, the way the real content will be laid out.' },
    { name: 'ref (SkeletonGroup)', type: 'Ref<HTMLDivElement>', description: 'Passed through to the container.' },
    {
      name: '...rest (SkeletonGroup)',
      type: 'HTMLAttributes<HTMLDivElement>',
      description: 'Every native div prop.',
    },
  ],
  traits: [
    {
      id: 'shape',
      traitType: 'variant',
      kind: 'enum',
      description: 'Which kind of content the placeholder stands in for.',
      values: [
        {
          id: 'text',
          description: '12px bars, 8px apart and full width, one per line; with several, the last is three fifths wide.',
          useWhen: 'A heading, a sentence or a paragraph is loading. Set lines to match.',
        },
        {
          id: 'block',
          description: 'A rectangle with the 8px cut corner, sized by className, at least 24px tall.',
          useWhen: 'An image, a chart, a card or any other box is loading.',
        },
        {
          id: 'avatar',
          description: "An Avatar's exact square footprint, at the size set by size.",
          useWhen: 'An Avatar is loading. Give it the size the real Avatar will have.',
        },
      ],
    },
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description: "The avatar shape's size, matching Avatar's size prop. The other shapes ignore it.",
      values: [
        { id: 'md', description: 'A 36px square with a cut corner, like a md Avatar.', useWhen: 'The real Avatar is md: a list row, a comment or a card header.' },
        { id: 'sm', description: 'A 24px square with no cut corner, like a sm Avatar.', useWhen: 'The real Avatar is sm: inline with text or in a table cell.' },
        { id: 'lg', description: 'A 48px square with a cut corner, like a lg Avatar.', useWhen: 'The real Avatar is lg: a profile header.' },
      ],
    },
  ],
  keyboard: { none: 'Not focusable: a placeholder with nothing to operate, which SkeletonGroup announces as loading.' },
  whenToUse: [
    {
      level: 'should',
      statement: 'A region whose content is loading, shown as placeholders in its shape inside one SkeletonGroup.',
    },
    {
      level: 'should-not',
      statement: 'A busy button or a wait inside a line of text.',
      alternatives: [
        { to: 'Spinner', note: 'the wait sits inside a control or a line of text; a busy Button takes `loading`, which shows one.' },
      ],
    },
    { level: 'should-not', statement: 'A wait under a few hundred milliseconds, which shows nothing at all.' },
  ],
  alternatives: [
    { to: 'LoadingAnimation', note: 'the wait takes over a whole panel or page and the layout of what comes is not known yet.' },
    { to: 'Progress', note: 'the work is measurable and the person waits for it to finish.' },
    { to: 'EmptyState', note: 'the load has finished and there is nothing to show.' },
  ],
  rules: [
    {
      id: 'one-group-per-region',
      level: 'must',
      statement:
        'Wrap one region’s placeholders in one `SkeletonGroup` and remove it when the content arrives, because every shape is `aria-hidden`, so without the group a screen reader hears nothing at all while the region loads.',
      example: {
        wrong: '<div><Skeleton lines={3} /></div>',
        right: '<SkeletonGroup label="Loading orders"><Skeleton lines={3} /></SkeletonGroup>',
      },
    },
    {
      id: 'name-what-loads',
      level: 'should',
      statement: 'Name what’s loading in the group label: Loading orders, not just Loading.',
    },
    {
      id: 'match-real-layout',
      level: 'should',
      statement: 'Match the layout of the real content, so nothing jumps when it replaces the placeholder.',
    },
    {
      id: 'avatar-size',
      level: 'should',
      statement: 'Use `shape="avatar"` with the size the real `Avatar` will have.',
    },
    {
      id: 'use-delayed-loading',
      level: 'should',
      statement:
        'Show the placeholders through `useDelayedLoading` (`src/lib`), which holds them back for 200ms and keeps them for 300ms once shown.',
    },
    {
      id: 'fade-in-first-load',
      level: 'should',
      statement:
        'Fade the content in with `anim-arrive`, or `anim-list-in` on a list, for the first load only.',
    },
    {
      id: 'no-round-shapes',
      level: 'should-not',
      statement:
        'Round a skeleton or draw a circle, because the system has square corners and `Avatar` is a square too.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/atoms/skeleton/Skeleton.tsx',
          note: 'TypeScript rejects `shape="circle"`: the union is text, block and avatar; a `rounded-*` class in `className` still compiles',
        },
        {
          kind: 'programmatic',
          href: 'scripts/lib/props-validator.mjs',
          role: 'lint-rule',
          note: '`invalid-value` in `division-ds check` and `validate_code`: a `shape` outside text, block and avatar; a `rounded-*` class is not caught',
        },
      ],
    },
    {
      id: 'no-skeleton-on-busy-control',
      level: 'should-not',
      statement: 'Put a skeleton on a busy button or control, because a busy `Button` takes `loading`.',
    },
    {
      id: 'no-short-wait-skeleton',
      level: 'should-not',
      statement:
        'Show a skeleton for a wait under a few hundred milliseconds, because the flash is worse than the wait.',
    },
    {
      id: 'no-nested-groups',
      level: 'must-not',
      statement: 'Nest one `SkeletonGroup` inside another, because one busy region gets one announcement.',
    },
  ],
}
