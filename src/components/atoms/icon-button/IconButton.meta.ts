import type { ComponentMeta } from '../../docs/meta'

/** The Type cell of a prop that is deliberately not offered. The row exists to say so; a type
 *  would suggest it can be passed. */
const TYPE_NOT_APPLICABLE = '—'

export const meta: ComponentMeta = {
  name: 'IconButton',
  title: 'Icon button',
  aliases: ['Icon-only button'],
  tier: 'atoms',
  slug: 'icon-button',
  summary:
    "A square button with one icon. It uses exactly the same variants as Button (same source code, so the two can't drift apart). It requires a label, because an icon on its own tells a screen reader nothing.",
  anatomy: [
    {
      part: 'Focus wrapper',
      description:
        "A span that isn't clipped, carrying .bevel-focus-wrap. It draws the focus ring (the outline that shows which control the keyboard is on) on :has(:focus-visible), so a mouse click doesn't show it, plus the reticle brackets (corner marks like a targeting sight) that close in on hover. It's always there and never optional.",
    },
    {
      part: 'Square button',
      description: "Its width is pinned to the height token, and the padding is removed.",
    },
    {
      part: 'Icon',
      description: "Always aria-hidden, an ARIA attribute (Accessible Rich Internet Applications, the labels that tell screen readers what things are) that hides it from screen readers. The label gives the button its name. It is 16px at sm, 18px at md and 20px at lg, unless the icon sets its own size class. On secondary and ghost it rests in text.body (a step dimmer in dark mode; in light mode text.body equals text.primary) and turns text.primary on hover, while the button is expanded (aria-expanded) or pressed (aria-pressed).",
    },
    {
      part: 'aria-label',
      description: "Comes from the required label prop, with the count added when there is one.",
    },
    {
      part: 'Count badge',
      description:
        "Optional. It sits on the unclipped wrapper at the top-right corner, so the bevel (the cut corners) can't slice it. Square, mono, accent.signal.fill with its ink, and ringed in the page colour so it stays visible on a primary button. It's aria-hidden because the name already says the number. Past 99 it reads 99+.",
    },
  ],
  props: [
    {
      name: 'label',
      type: 'string',
      description:
        "Required. It becomes aria-label. It's required in the types, so an icon button with no name won't compile.",
    },
    {
      name: 'variant',
      type: "'primary' | 'secondary' | 'danger' | 'ghost'",
      default: "'primary'",
      description:
        "Which fill/border treatment to use. These are Button’s variants minus link, since an icon has no text to underline.",
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: "32 / 40 / 48px (pixels), all above the 24px minimum target size, the smallest area people can reliably click or tap, with a 16 / 18 / 20px icon. Button’s xs isn't offered: 32px is the smallest this control goes.",
    },
    {
      name: 'count',
      type: 'number',
      description:
        "A number in a corner badge, like items in a cart or unread notifications. It's added to the accessible name, the name screen readers announce (‘Notifications, 3 unread’). It shows as 99+ past 99 and is hidden at 0 unless showZero is set.",
    },
    {
      name: 'countLabel',
      type: '(count: number) => string',
      default: 'String',
      description:
        'Formats the spoken part of the name that comes after the label and a comma: count => `${count} unread`. It always gets the real number, never 99+.',
    },
    { name: 'showZero', type: 'boolean', default: 'false', description: 'Shows the badge when the count is 0.' },
    {
      name: 'asChild',
      type: 'boolean',
      default: 'false',
      description:
        "Renders the child element with the button's classes. Use it for links that look like icon buttons. Combining it with disabled is a type error, so the code won't compile, instead of quietly doing nothing. A link can't really be disabled, so the prop is removed from the types rather than ignored when the page runs.",
    },
    {
      name: 'fullWidth',
      type: TYPE_NOT_APPLICABLE,
      description: "Left out on purpose. An icon button is always square, and stretching it would break that.",
    },
    { name: 'wrapperClassName', type: 'string', description: 'Classes for the focus wrapper, not the button.' },
    { name: 'className', type: 'string', description: "Merged with the component's classes. When Tailwind utility classes clash, the later one wins." },
    { name: 'ref', type: 'Ref<HTMLButtonElement>', description: 'Passed through to the button element.' },
    {
      name: '...rest',
      type: "Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'children'>",
      description:
        "Every native button prop except aria-label. aria-label is removed from the types rather than quietly overwritten when the page runs. label is the only source of the accessible name, and an aria-label in rest would beat it. children is its own declared prop above, not part of rest.",
    },
  ],
  traits: [
    {
      id: 'variant',
      traitType: 'variant',
      kind: 'enum',
      description: "The fill and border treatment, Button's variants without link.",
      values: [
        {
          id: 'primary',
          description: 'Filled with the orange signal colour, with a cut corner.',
          useWhen: 'The icon action is the main action in its area, like the send button of a message field.',
        },
        {
          id: 'secondary',
          description: 'No fill, a 1px control border, and the icon in body text that turns primary on hover, when open or when pressed.',
          useWhen: 'An icon action that needs a visible edge, like a toolbar control beside a field.',
        },
        {
          id: 'danger',
          description: 'Filled with the hostile colour, with a cut corner.',
          useWhen: 'An icon action that destroys something and cannot be undone, like a delete in a row.',
        },
        {
          id: 'ghost',
          description: 'No fill and no border; the icon is body text that turns primary on hover, when open or when pressed.',
          useWhen: 'Toolbars, table rows and panel headers, where a border on every icon would be noise.',
        },
      ],
    },
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'control-size',
      description: "The square's side, on the shared control heights so it lines up with Button and Input. There is no xs.",
      values: [
        { id: 'md', description: 'A 40px square with an 18px icon: the everyday size.' },
        { id: 'sm', description: 'A 32px square with a 16px icon: the smallest size this control goes.' },
        { id: 'lg', description: 'A 48px square with a 20px icon.' },
      ],
    },
    {
      id: 'showZero',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Keeps the corner count badge on screen, reading 0, when count is 0. Without it the badge hides at 0.',
      useWhen: 'Zero is news in itself, like an empty queue someone is watching. Leave it off for unread counts, where no badge already means none.',
    },
    {
      id: 'asChild',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'Renders the one child element, such as an anchor or a router link, with the icon button’s look in place of a `<button>`, so what goes somewhere stays a real link.',
      useWhen: 'An icon that goes to another page or address, like a settings link in a toolbar.',
    },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
    },
  ],
  combos: [
    {
      subject: 'asChild',
      level: 'must-not',
      items: ['disabled'],
      note: 'A link cannot be disabled, so the `asChild` path removes `disabled` from the types rather than letting it do nothing.',
      enforcedBy: 'types',
      example: {
        wrong: `<IconButton asChild disabled label="Settings">
  <a href="/settings">
    <Settings aria-hidden="true" />
  </a>
</IconButton>`,
        right: `<IconButton asChild label="Settings">
  <a href="/settings">
    <Settings aria-hidden="true" />
  </a>
</IconButton>`,
      },
    },
  ],
  keyboard: [
    {
      key: 'Tab',
      does: 'Moves focus to the button in page order, and the focus ring appears on its unclipped wrapper; screen readers announce the label, since the icon is hidden from them. A disabled button is skipped.',
    },
    {
      key: 'Shift+Tab',
      does: 'Moves focus back to the stop before the button.',
    },
    {
      key: 'Enter',
      does: 'Clicks the button as the key goes down and runs onClick; focus stays on the button, so a toggle (aria-pressed) or a menu trigger (aria-expanded) announces its new state there. With asChild around a link it follows the link instead.',
    },
    {
      key: 'Space',
      does: 'Clicks the button when the key is released, with the same result as Enter; focus stays on the button. With asChild around a link, Space scrolls the page instead, as on any link.',
    },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'An action shown as a single icon, such as close, edit or more, with a `label` that names it.',
    },
    { level: 'should', statement: 'A row of tools in a toolbar or a table row, where words would not fit.' },
    {
      level: 'should-not',
      statement: 'An action with room for a visible word.',
      alternatives: [
        { to: 'Button', note: 'the action has room for a word, or is the main action on the page.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'An icon that takes the person to another page.',
      alternatives: [
        { to: 'Link', note: 'activating it goes to another page, which makes it a link even when it shows an icon.' },
      ],
    },
  ],
  rules: [
    { sameAs: 'icons-aria-hidden', level: 'must' },
    {
      id: 'label-names-action',
      level: 'should',
      statement: 'Make the `label` describe the action, not the icon: ‘Dismiss alert’, not ‘X’.',
    },
    { id: 'tooltip-when-unclear', level: 'should', statement: "Pair it with a `Tooltip` when the icon's meaning is not obvious." },
    {
      id: 'one-icon',
      level: 'should',
      statement: 'Stick to one icon, because two icons in a square is a dropdown, not a button.',
    },
    {
      id: 'count-label-says-what',
      level: 'should',
      statement:
        'Give a count a `countLabel` that says what is being counted, so the name reads ‘Notifications, 3 unread’ and not just a number.',
    },
    { id: 'no-insider-icons', level: 'should-not', statement: 'Ship an icon button that only regular users understand.' },
    {
      id: 'no-smaller-than-sm',
      level: 'should-not',
      statement: 'Go smaller than `sm`, because 32px is already close to the 24px floor.',
    },
    {
      id: 'no-count-for-status',
      level: 'should-not',
      statement: 'Use a count for a status (online, error), because a count is a number and a status is a `Badge` with a word.',
    },
    {
      id: 'no-danger-for-dismiss',
      level: 'must-not',
      statement: 'Use `variant="danger"` for a dismiss, because dismissing can be undone.',
    },
    {
      id: 'no-count-in-label',
      level: 'must-not',
      statement: 'Put the count in the `label` yourself, because only `count` keeps the badge and the name always matching.',
    },
    {
      id: 'no-disabled-as-child-link',
      level: 'must-not',
      statement:
        'Try to disable an `asChild` link, because a link cannot be disabled; render the state you want directly instead (a plain span, or a real disabled icon button) rather than fighting the type error.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/atoms/icon-button/IconButton.tsx',
          note: 'TypeScript rejects it: the `asChild` props have no `disabled`, and `scripts/lib/combos.test.mjs` proves the wrong code does not compile',
        },
        {
          kind: 'programmatic',
          href: 'scripts/lib/props-validator.mjs',
          role: 'lint-rule',
          note: '`combination` in `division-ds check` and `validate_code`: `<IconButton asChild disabled>`, for plain JavaScript',
        },
      ],
    },
  ],
}
