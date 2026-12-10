import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Avatar',
  title: 'Avatar',
  aliases: ['Profile picture'],
  tier: 'atoms',
  slug: 'avatar',
  summary:
    "A small square that shows who someone is. The name is required, because it's both the alt text (the description screen readers read for an image) and the source of the initials. Without one, an avatar is just an image nobody can identify.",
  anatomy: [
    { part: 'Root', description: 'A border.hairline-strong edge on the sunken surface, with overflow clipped and a cut bottom-right corner at md and lg.' },
    { part: 'Image', description: "alt is empty on purpose, because the hidden name already does the announcing." },
    {
      part: 'Fallback',
      description: "Initials worked out from the name, aria-hidden, shown when there's no image or it fails to load. aria-hidden is an ARIA attribute (Accessible Rich Internet Applications, the labels that tell screen readers what things are) that hides something from screen readers.",
    },
    {
      part: 'Hidden name',
      description: 'sr-only (visible to screen readers only) and always there, so the announcement is the same either way. With a status it reads "Ilse Varga, online".',
    },
    {
      part: 'Status dot',
      description:
        "Optional. A square in the top-right corner (the bottom-right is the cut), in accent.ok.text, accent.warning.text, accent.hostile.text or text.muted, with a 2px (pixel) surface.base keyline around it. It's aria-hidden because the status is announced in the name.",
    },
  ],
  props: [
    { name: 'name', type: 'string', description: 'Required. The source of the fallback initials and the announced name.' },
    { name: 'src', type: 'string', description: "Optional image. If it can't load, the fallback takes its place without the layout jumping." },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '24 / 36 / 48px.' },
    {
      name: 'status',
      type: "'online' | 'away' | 'busy' | 'offline'",
      description: "Whether the person is around. It adds the dot and adds the word to the announced name. Leave it out when you don't know.",
    },
    { name: 'className', type: 'string', description: "Merged with the component's classes. When Tailwind utility classes clash, the later one wins." },
    { name: 'ref', type: 'Ref<HTMLSpanElement>', description: 'Passed through to the root element.' },
    {
      name: '...rest',
      type: "Omit<HTMLAttributes<HTMLSpanElement>, 'aria-label' | 'children'>",
      description:
        "Every native span prop except aria-label and children. aria-label is removed from the types rather than quietly overwritten when the page runs. The announced name comes from the sr-only span, and an aria-label on the root would override it. children is removed because the component renders its own image/fallback/sr-only children, so anything passed as children would silently disappear.",
    },
  ],
  traits: [
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description: 'The square’s width and height. The cut corner appears from md up.',
      values: [
        { id: 'md', description: 'A 36px square with a cut corner: the everyday size.', useWhen: 'A list row, a comment or a card header.' },
        { id: 'sm', description: 'A 24px square with no cut corner, the size of one line of text.', useWhen: 'Inline with text, in a table cell or in a dense AvatarGroup.' },
        { id: 'lg', description: 'A 48px square with a cut corner.', useWhen: 'A profile header or the one person a panel is about.' },
      ],
    },
    {
      id: 'status',
      traitType: 'state',
      kind: 'enum',
      description:
        'Whether the person is around. It adds a coloured dot and the word to the announced name ("Ilse Varga, online"). Leave it out when you do not know.',
      values: [
        { id: 'online', description: 'Active and reachable now: an ok-coloured dot.' },
        { id: 'away', description: 'Signed in but idle, so a reply may take a while: a warning-coloured dot.' },
        { id: 'busy', description: 'Present but asked not to be disturbed: a hostile-coloured dot.' },
        { id: 'offline', description: 'Not signed in, and will not see a message until later: a muted grey dot.' },
      ],
    },
  ],
  keyboard: { none: 'Not focusable: it only shows who someone is, so a link or button that wraps it takes the focus.' },
  whenToUse: [
    {
      level: 'should',
      statement: 'Showing who a person is next to their name, as in a roster row, a comment or an account menu.',
    },
    { level: 'should', statement: 'A person with no photo, shown by their initials.' },
    {
      level: 'should-not',
      statement: 'Several people in one spot, such as everyone on an order.',
      alternatives: [
        { to: 'AvatarGroup', note: 'more than one person shares the spot, with a count for the rest.' },
      ],
    },
  ],
  rules: [
    {
      id: 'pass-full-name',
      level: 'should',
      statement: 'Pass the full name to `name`, not the initials, because the component works those out itself.',
    },
    {
      id: 'let-it-fall-back',
      level: 'should',
      statement: 'Let it fall back, because the fallback is part of the design, not an error state.',
    },
    { id: 'sm-in-dense-rows', level: 'should', statement: 'Use `sm` inside dense rows and tables.' },
    {
      id: 'status-only-when-live',
      level: 'should',
      statement:
        'Set `status` only where presence is live and matters (a roster, a chat), because a dot that is out of date is worse than no dot.',
    },
    {
      id: 'no-rounding',
      level: 'should-not',
      statement: 'Round the avatar, because the system has no round corners and an avatar is not the place to start.',
    },
    {
      id: 'no-cut-corner-on-sm',
      level: 'should-not',
      statement:
        'Add the cut corner to the `sm` avatar, because at 24px an 8px cut takes a third of the edge and it looks like a broken square instead of a shaped one.',
    },
    {
      id: 'no-hand-built-stack',
      level: 'should-not',
      statement: "Build an overlapping stack by hand, because `AvatarGroup` does it, with a '+N' that is real text.",
    },
    {
      id: 'no-avatar-as-only-label',
      level: 'should-not',
      statement: 'Use an avatar as the only label for a person; put the name next to it in dense UI (user interface).',
    },
    {
      id: 'no-legend-only-status',
      level: 'must-not',
      statement:
        'Explain the dot colours only in a legend, because the status word is already in the name, so show it as text where sighted users need it too.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Status" line',
        },
      ],
    },
    {
      id: 'no-aria-label',
      level: 'must-not',
      statement:
        'Pass `aria-label`, because it is removed from the types so nothing can override it, and `name` already decides the one label that gets announced.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/atoms/avatar/Avatar.tsx',
          note: 'TypeScript rejects it: `aria-label` is typed `never` on the props',
        },
        {
          kind: 'programmatic',
          href: 'scripts/lib/props-validator.mjs',
          role: 'lint-rule',
          note: '`unknown-prop` in `division-ds check` and `validate_code`: `<Avatar aria-label>`, for plain JavaScript',
        },
      ],
    },
  ],
}
