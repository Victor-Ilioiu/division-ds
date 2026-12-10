import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Spinner',
  title: 'Spinner',
  aliases: ['Loader', 'Loading indicator'],
  tier: 'atoms',
  slug: 'spinner',
  summary:
    "A busy indicator for an indeterminate wait, meaning one with no known end or percentage. It comes in two forms. The ring has a lit arc that grows and slides as it turns. The conveyor is a row of shaded blocks, for a wait that sits inside a line of text.",
  anatomy: [
    { part: 'span', description: "The root. It gets role=\"status\" only when it's labelled." },
    { part: 'Ring (ring)', description: "An SVG (Scalable Vector Graphics) track at 20% of currentColor, which is the surrounding text colour, plus an arc in currentColor. That's accent.signal.indicator by default." },
    { part: 'Blocks (conveyor)', description: "Three block glyphs, from full to half shade, running over a ten-cell track in border.control." },
    { part: 'sr-only label', description: "The text a screen reader announces. sr-only means it's hidden on screen but still read aloud. It's only there when label is passed." },
  ],
  props: [
    { name: 'variant', type: "'ring' | 'conveyor'", default: "'ring'", description: 'The rotating ring, or the block conveyor.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Ring: a 14px, 20px or 24px (pixel) box. Conveyor: 12px, 14px or 16px glyphs.' },
    {
      name: 'label',
      type: 'string',
      description: "Status text that's hidden on screen. Passing it makes the spinner a live region, an area whose changes screen readers announce on their own.",
    },
    { name: 'className', type: 'string', description: "Merged with the component's classes. Later Tailwind utilities (the small styling classes this system uses) win." },
    { name: 'ref', type: 'Ref<HTMLSpanElement>', description: 'Forwarded to the span element.' },
    {
      name: '...rest',
      type: "Omit<HTMLAttributes<HTMLSpanElement>, 'role'>",
      description:
        "Every native span prop except role, spread onto the span. role is removed from the type instead of being quietly overridden at runtime. Here's why: label is the only source of role=\"status\", and a role in rest would silence the live region a caller asked for when they passed label.",
    },
  ],
  traits: [
    {
      id: 'variant',
      traitType: 'variant',
      kind: 'enum',
      description: 'Which of the two busy indicators it draws.',
      values: [
        {
          id: 'ring',
          description: 'A round track with a lit arc that grows and slides as it turns, in the signal indicator colour.',
          useWhen: 'A wait inside a control or beside a short label, like a button that is working.',
        },
        {
          id: 'conveyor',
          description: 'Three shaded mono blocks running over a ten-character track, as wide as ten characters of text.',
          useWhen: 'A wait that sits inside a line of text, where a ring would break the run of characters.',
        },
      ],
    },
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description: 'The ring box, or the height of the conveyor glyphs.',
      values: [
        { id: 'md', description: 'A 20px ring, or 14px conveyor glyphs: the everyday size.', useWhen: 'On its own beside body text, with a label.' },
        { id: 'sm', description: 'A 14px ring, or 12px conveyor glyphs.', useWhen: 'Inside a control, as Button uses it at every size, or beside small text.' },
        { id: 'lg', description: 'A 24px ring, or 16px conveyor glyphs: the largest it goes.', useWhen: 'Beside large text. A whole page waiting needs Skeleton or LoadingAnimation instead.' },
      ],
    },
  ],
  keyboard: { none: 'Not focusable: it only shows a wait, so focus stays on the control that started it.' },
  whenToUse: [
    { level: 'should', statement: 'A short wait with no known end, inside a control or a line of text.' },
    {
      level: 'should-not',
      statement: 'Work with a known amount, such as an upload.',
      alternatives: [
        { to: 'Progress', note: 'the work is measurable, so a bar can show how far it has got.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A wait for a whole panel or page.',
      alternatives: [
        { to: 'Skeleton', note: 'the layout of the coming content is known.' },
        { to: 'LoadingAnimation', note: 'the wait takes over a panel or a page and the layout of what comes is not known.' },
      ],
    },
  ],
  rules: [
    {
      id: 'label-when-only-sign',
      level: 'must',
      statement:
        'Pass `label` whenever the spinner is the only sign that something is happening, because the rotation stops under reduced motion and the label carries the meaning.',
    },
    {
      id: 'decorative-inside-busy-control',
      level: 'should',
      statement: 'Leave it decorative inside a control that already announces `aria-busy`, such as `Button`.',
    },
    {
      id: 'name-what-loads',
      level: 'should',
      statement: 'Name what is loading, not the fact of loading: ‘Loading field kits’, not ‘Loading’.',
    },
    {
      id: 'no-spinner-for-known-amount',
      level: 'should-not',
      statement: 'Use it for progress with a known amount, because that is `Progress`.',
    },
    {
      id: 'no-size-past-lg',
      level: 'should-not',
      statement: 'Scale it past `lg`, because a page-level wait needs a skeleton, not a bigger spinner.',
    },
    {
      id: 'no-bevel',
      level: 'should-not',
      statement:
        'Bevel it, because it is the one round shape in the system and a cut corner on something that rotates would travel around the edge instead of marking one spot.',
    },
  ],
}
