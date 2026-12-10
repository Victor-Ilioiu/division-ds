import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'AvatarGroup',
  title: 'Avatar group',
  aliases: ['Avatar stack', 'Facepile'],
  tier: 'molecules',
  slug: 'avatar-group',
  summary:
    'Overlapping avatars (small profile pictures) with a “+N” for the rest. It’s a list named by its count, so a screen reader hears “6 members” and then each person. The people behind the “+N” are named in words, never only counted.',
  requires: [
    'With overflowTooltip, the root <TooltipProvider>. AppShell and the demo layout each include one.',
  ],
  anatomy: [
    { part: 'List', description: 'A ul (a bulleted list element) named “<label>, N members”, or just “N members” when there’s no label.' },
    {
      part: 'Item',
      description:
        'One Avatar in a 2px (two pixel) frame in surface.base, cut to the same corner. Each one slides a quarter of its width under the one before.',
    },
    {
      part: '+N chip',
      description:
        'Shaped like an avatar, in monospaced text in text.secondary. The “+2” is aria-hidden (screen readers skip it), and hidden text reading “and 2 more: …” names the people it stands for.',
    },
    {
      part: 'Tooltip',
      description: 'Optional. Shows the hidden names on hover and on keyboard focus. The chip then becomes a Tab stop, with its focus ring drawn on an outer box that isn’t clipped.',
    },
  ],
  props: [
    { name: 'people', type: 'AvatarGroupPerson[]', description: 'Required. Everyone in the group, in the order shown.' },
    { name: 'max', type: 'number', default: '4', description: 'The most avatars drawn. The rest go into the +N chip.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Passed to every Avatar and to the chip.' },
    {
      name: 'label',
      type: 'string',
      description: 'What the group is. The count is added on the end: “Alpha squad, 6 members”.',
    },
    {
      name: 'overflowTooltip',
      type: 'boolean',
      default: 'false',
      description: 'Shows the hidden names in a Tooltip on the chip and lets the chip take keyboard focus.',
    },
    { name: 'className', type: 'string', description: 'Merged with the list classes. Later Tailwind utility classes win.' },
    { name: 'ref', type: 'Ref<HTMLUListElement>', description: 'Passed through to the list.' },
    {
      name: '...rest',
      type: "Omit<HTMLAttributes<HTMLUListElement>, 'children' | 'aria-label'>",
      description: 'Every standard ul prop except children (the people are the content) and aria-label (label builds it, with the count).',
    },
    { name: 'name (AvatarGroupPerson)', type: 'string', description: 'Required. Passed to Avatar.' },
    { name: 'src (AvatarGroupPerson)', type: 'string', description: 'Optional image, passed to Avatar.' },
    {
      name: 'status (AvatarGroupPerson)',
      type: "'online' | 'away' | 'busy' | 'offline'",
      description: 'Optional presence (whether they’re online), passed to Avatar, which includes it in the name screen readers hear.',
    },
  ],
  traits: [
    {
      id: 'status',
      traitType: 'state',
      kind: 'enum',
      appliesTo: ['AvatarGroupPerson'],
      description: 'Whether one person is around, passed to their Avatar: the same dot and the same word in the announced name. Leave it out when you do not know.',
      values: [
        { id: 'online', description: 'Active and reachable now: an ok-coloured dot.' },
        { id: 'away', description: 'Signed in but idle, so a reply may take a while: a warning-coloured dot.' },
        { id: 'busy', description: 'Present but asked not to be disturbed: a hostile-coloured dot.' },
        { id: 'offline', description: 'Not signed in, and will not see a message until later: a muted grey dot.' },
      ],
    },
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description: 'The size of every avatar in the stack and of the +N chip, passed to Avatar. The overlap grows with it.',
      values: [
        { id: 'md', description: 'A stack of 36px squares with cut corners: the everyday size.', useWhen: 'A card header, a list row or a team summary.' },
        { id: 'sm', description: 'A stack of 24px squares with no cut corner, the size of one line of text.', useWhen: 'A table cell or a dense row where a taller stack would push the row height.' },
        { id: 'lg', description: 'A stack of 48px squares with cut corners.', useWhen: 'A page or panel header about the group itself, such as a team page.' },
      ],
    },
    {
      id: 'overflowTooltip',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'Shows the hidden names in a Tooltip on the +N chip, and makes the chip a tab stop so a keyboard user can open it. Needs the root TooltipProvider.',
      useWhen: 'A sighted person needs to see who the +N stands for. Leave it off in long lists of groups, where every chip would add a tab stop.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'With overflowTooltip and at least one hidden person, moves focus to the +N chip, which shows the hidden names in a tooltip straight away; Tab again hides the tooltip and moves on. Otherwise nothing in the group is a stop: the avatars are pictures, not controls.' },
    { key: 'Escape', does: 'On the focused +N chip: hides the tooltip. Focus stays on the chip, and the names are still read from its hidden text.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'Several people in one place, with a count, such as a squad, the people on an order or who is viewing.',
    },
    {
      level: 'should-not',
      statement: 'Picking people.',
      alternatives: [
        { to: 'MultiSelect', note: 'the person chooses who to add rather than seeing who is there.' },
      ],
    },
  ],
  alternatives: [
    { to: 'Avatar', note: 'there is one person, next to their name.' },
  ],
  rules: [
    {
      id: 'label-says-who',
      level: 'should',
      statement: 'Give it a `label` that says who the people are: a squad, the people on an order, who’s viewing.',
    },
    {
      id: 'max-four-in-dense-rows',
      level: 'should',
      statement: 'Keep `max` at four or fewer in dense rows, because the chip covers the rest.',
    },
    {
      id: 'full-list-reachable',
      level: 'should',
      statement:
        'Put the full list somewhere people can reach (a dialog, a roster page) when they need to act on it.',
    },
    {
      id: 'no-hand-built-stack',
      level: 'should-not',
      statement:
        'Build the stack by hand, because a hand-built stack has no count, no thin outline between the faces, and no words for the people a +N leaves out.',
      example: {
        wrong: '<div className="flex -space-x-2">{people.map(p => <Avatar name={p.name} />)}</div>',
        right: '<AvatarGroup people={people} label="Alpha squad" />',
      },
    },
    {
      id: 'no-group-as-control',
      level: 'should-not',
      statement:
        'Use it as a control; to pick people use `MultiSelect`, and to open the list put a `Button` next to it.',
    },
    {
      id: 'no-overflow-tooltip-in-long-tables',
      level: 'should-not',
      statement: 'Set `overflowTooltip` on every row of a long table, because each chip becomes a Tab stop.',
    },
    {
      id: 'no-aria-label',
      level: 'must-not',
      statement: 'Pass `aria-label`, because the `label` plus the count is the name.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/molecules/avatar-group/AvatarGroup.tsx',
          note: 'TypeScript rejects it: `aria-label` is typed `never` on the props',
        },
        {
          kind: 'programmatic',
          href: 'scripts/lib/props-validator.mjs',
          role: 'lint-rule',
          note: '`unknown-prop` in `division-ds check` and `validate_code`: `<AvatarGroup aria-label>`, for plain JavaScript',
        },
      ],
    },
  ],
}
