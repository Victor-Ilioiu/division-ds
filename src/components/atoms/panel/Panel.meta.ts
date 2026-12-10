import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Panel',
  title: 'Panel',
  aliases: ['Surface', 'Frame'],
  tier: 'atoms',
  slug: 'panel',
  summary:
    "The system's framed surface: a thin border around a fill, with the crosshair corner marks and the cut corner as options. Card is a Panel with a title, body and footer; Panel is the frame alone, for a feature tile, a demo frame or a tile that is one link.",
  anatomy: [
    { part: 'Frame', description: 'A div (or, with asChild, your element) with the .panel class: a one-pixel border and a fill, both set by the tone.' },
    { part: 'Tone', description: 'base: surface.base fill, border.hairline border. raised: surface.raised fill, border.hairline border. signal: accent.signal.wash fill, border.selection border. All tokens, so each one is right in both themes.' },
    { part: 'Crosshair', description: 'Optional. Short marks drawn 5px outside each corner, in text.muted. The parent must not clip its overflow.' },
    { part: 'Cut corner', description: 'Optional. The bottom-right corner cut at 45 degrees (14px), with the border drawn along the cut, so the outline does not break at that corner. With the crosshair on, the bottom-right marks fall inside the cut and are not drawn.' },
    { part: 'Interactive state', description: 'Optional. On hover and on keyboard focus the border, diagonal included, turns accent.signal.indicator; keyboard focus also draws the focus ring 2px outside. Nothing moves.' },
  ],
  props: [
    { name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'Inner spacing: 0, 12px, 20px or 32px.' },
    { name: 'tone', type: "'base' | 'raised' | 'signal'", default: "'raised'", description: 'base sits flush with the page, raised is one step up, signal is the brand wash for the one panel in a group that leads.' },
    { name: 'crosshair', type: 'boolean', default: 'false', description: 'Draws the crosshair marks at the corners.' },
    { name: 'cut', type: 'boolean', default: 'false', description: 'Cuts the bottom-right corner, with the border following the cut.' },
    { name: 'interactive', type: 'boolean', default: 'false', description: 'Hover and focus states for a panel that is one link or button. Use it with asChild; it adds no behaviour of its own.' },
    { name: 'asChild', type: 'boolean', default: 'false', description: 'Renders the single child element (an a, a router Link, a button) with the panel classes merged onto it, instead of a div.' },
    { name: 'className', type: 'string', description: "Merged with the component's classes. Use it for layout (a grid span, flex, gap), not for the fill or the border." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the div, or to the child with asChild.' },
    { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', description: 'Every native attribute, passed onto the element.' },
  ],
  traits: [
    {
      id: 'padding',
      traitType: 'variant',
      kind: 'enum',
      description: 'The inner spacing between the border and the content.',
      values: [
        { id: 'md', description: '20px on every side: the everyday spacing.', useWhen: 'A feature tile or a demo area with ordinary content.' },
        {
          id: 'none',
          description: 'No inner spacing, so the content runs to the border.',
          useWhen: 'The content brings its own spacing or must touch the edges, like an image, a chart or a table.',
        },
        { id: 'sm', description: '12px on every side.', useWhen: 'A small tile in a dense grid, or a panel inside another panel.' },
        { id: 'lg', description: '32px on every side.', useWhen: 'A large panel that frames one thing on a sparse page, like a hero demo.' },
      ],
    },
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      description: 'The fill and border, which say how the panel sits against the page.',
      values: [
        {
          id: 'raised',
          description: 'The raised surface, one step up from the page, with a hairline border.',
          useWhen: 'Most panels: content that should read as a tile on the page.',
        },
        {
          id: 'base',
          description: 'The page surface itself, with a hairline border, so the panel sits flush with the page.',
          useWhen: 'The panel already sits on a raised surface, or only its border should frame the content.',
        },
        {
          id: 'signal',
          description: 'The orange signal wash with the selection border.',
          useWhen: 'The one panel in a group that leads, like the recommended plan. At most one per group.',
        },
      ],
    },
    {
      id: 'crosshair',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Draws muted crosshair marks at the four corners, 5px outside the border.',
      useWhen: 'The panel should carry the corner-mark motif, as a demo area or a feature tile can. Leave 8px around it so a parent that clips does not cut the marks off.',
    },
    {
      id: 'cut',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Cuts the bottom-right corner off the fill, with the border following the diagonal.',
      useWhen: 'The panel should carry the cut-corner shape. Keep buttons away from that corner, where the cut can clip them.',
    },
    {
      id: 'interactive',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Adds a pointer cursor, a focus ring, and a signal-coloured border on hover and keyboard focus. It adds no behaviour of its own.',
      useWhen: 'The whole panel is one link or button, rendered with asChild around it.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'A plain Panel is never a stop: Tab moves through the controls you put inside it. With asChild on a link or button, the panel is that element and takes focus as one stop; interactive adds the focus ring around it.' },
    { key: 'Enter', does: 'With asChild on a link, follows the link. With asChild on a button, presses it as the key goes down, and focus stays on the panel. A plain Panel adds nothing: the control inside it that has focus handles Enter.' },
    { key: 'Space', does: 'With asChild on a button, presses it when the key is released, and focus stays on the panel. On a link, Space scrolls the page and does not follow it. A plain Panel adds nothing.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'Framing content that has no title, body and footer, such as a feature tile, a demo area or a tile that is one link.',
    },
    {
      level: 'should-not',
      statement: 'Content with a title, a body and actions.',
      alternatives: [
        { to: 'Card', note: 'the content has a title, a body or actions of its own.' },
      ],
    },
    { level: 'should-not', statement: 'A page-width layout wrapper, which is a plain div with `max-w-*`.' },
  ],
  rules: [
    {
      id: 'clickable-with-as-child',
      level: 'must',
      statement:
        'Give a clickable panel `interactive` and `asChild` with a real link or button as the child, because a div with a click handler cannot be reached by keyboard and is not announced as a link.',
      example: {
        wrong: '<Panel interactive onClick={open}>Replicas</Panel>',
        right: '<Panel interactive asChild><Link to="/replicas">Replicas</Link></Panel>',
      },
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Focus" line: a panel that is a div with a click handler is not reached by Tab; TypeScript allows `onClick` on a `Panel`',
        },
      ],
    },
    {
      id: 'one-signal-panel',
      level: 'should',
      statement: 'Use `tone="signal"` on at most one panel in a group, the one that leads.',
    },
    {
      id: 'crosshair-room',
      level: 'should',
      statement:
        'Leave 8px around a panel with the `crosshair`, so a parent that clips does not cut the marks off.',
    },
    {
      id: 'no-button-in-cut-corner',
      level: 'should-not',
      statement: 'Put a button near the bottom-right corner of a `cut` panel, because the cut can clip it.',
    },
    {
      id: 'no-fill-or-border-class',
      level: 'must-not',
      statement:
        "Set a panel's fill or border colour with a class, because both come from its `tone` through CSS outside Tailwind's layers, so a `bg-` or `border-` class never wins.",
      example: {
        wrong: '<Panel className="bg-[var(--color-surface-base)] border-[var(--color-border-selection)]">',
        right: '<Panel tone="base">',
      },
    },
    {
      id: 'no-second-action',
      level: 'must-not',
      statement: 'Put a second link or button inside an `interactive` panel.',
    },
  ],
}
