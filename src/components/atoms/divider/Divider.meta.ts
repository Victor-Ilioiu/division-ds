import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Divider',
  title: 'Divider',
  aliases: ['Separator', 'Horizontal rule'],
  tier: 'atoms',
  slug: 'divider',
  summary:
    "A thin line, with an optional legend (a short text label). When it's only decoration, screen readers skip it. When it marks where a section starts, it's a real separator they announce.",
  anatomy: [
    { part: 'Rule', description: '1px (one pixel) in border.hairline.' },
    { part: 'Legend', description: 'JetBrains Mono, 10px, muted. Optional.' },
    { part: 'role', description: 'none when decorative, separator when labelled. role tells screen readers what an element is.' },
  ],
  props: [
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Which way the line runs.' },
    { name: 'label', type: 'string', description: "Adds a legend and makes the divider more than decoration." },
    { name: 'className', type: 'string', description: "Merged with the component's classes. When Tailwind utility classes clash, the later one wins." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the root element.' },
    {
      name: '...rest',
      type: "Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'>",
      description:
        "Every native div prop except role and children. role is removed from the types rather than quietly overwritten when the page runs, because label already decides whether the divider is decorative or structural. children is removed because it behaved two different ways: with no label it rendered inside a decorative separator, and with one it disappeared.",
    },
  ],
  traits: [
    {
      id: 'orientation',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'orientation',
      description: 'Which way the 1px hairline runs. A label sits in the middle of the line either way.',
      values: [
        {
          id: 'horizontal',
          description: 'A 1px line across the full width of its container.',
          useWhen: 'Separating stacked sections of a page, a form or a menu.',
        },
        {
          id: 'vertical',
          description: 'A 1px line that stretches to the height of its row.',
          useWhen: 'Separating items that sit side by side, like groups of buttons in a toolbar.',
        },
      ],
    },
  ],
  keyboard: { none: 'Not focusable: a line between sections, read in place or skipped, never a stop for Tab.' },
  whenToUse: [
    { level: 'should', statement: 'A thin line between groups of content in one panel or menu.' },
    { level: 'should', statement: 'The start of a new section inside a list, with a label.' },
    { level: 'should-not', statement: 'Making space between items, which is what the spacing scale is for.' },
    { level: 'should-not', statement: 'Separating items that already have their own borders, such as cards.' },
  ],
  rules: [
    {
      id: 'decorative-for-rhythm',
      level: 'should',
      statement: "Leave it decorative when it's only there for visual rhythm.",
    },
    {
      id: 'label-new-sections',
      level: 'should',
      statement: 'Label it when it really starts a new section, so screen readers announce the structure.',
    },
    {
      id: 'draw-on-with-section',
      level: 'should',
      statement: 'Add `anim-draw-on` when a section animates in; the line drawing itself is motion token M2.',
    },
    {
      id: 'no-stacked-dividers',
      level: 'should-not',
      statement: "Stack dividers to make space, because that's what the spacing scale is for.",
    },
    {
      id: 'no-label-every-divider',
      level: 'should-not',
      statement: 'Label every divider, because if everything is a landmark, nothing is.',
    },
    {
      id: 'no-divider-between-bordered',
      level: 'should-not',
      statement: 'Use a vertical divider between items that already have their own borders.',
    },
    {
      id: 'no-role-prop',
      level: 'must-not',
      statement:
        'Pass `role`, because it is removed from the types so nothing can override it, and `label` already decides `none` or `separator`.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/atoms/divider/Divider.tsx',
          note: 'TypeScript rejects `role` on a Divider: its props type it `never`',
        },
        {
          kind: 'programmatic',
          href: 'scripts/lib/props-validator.mjs',
          role: 'lint-rule',
          note: '`unknown-prop` in `division-ds check` and `validate_code`: `role` is in the Omit of Divider\'s rest props, so it is reported as typed away on purpose',
        },
      ],
    },
  ],
}
