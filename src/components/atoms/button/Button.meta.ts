import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Button',
  title: 'Button',
  tier: 'atoms',
  slug: 'button',
  summary:
    "The main control for taking an action. It comes in five variants (one of them a button that looks like a text link) and four sizes, with optional icons on either side of the label. It also draws its own focus ring, the outline that shows which control the keyboard is on. The component places that ring for you, because the bevel (the cut corners) would clip one placed anywhere else.",
  anatomy: [
    {
      part: 'Focus wrapper',
      description:
        "A span that isn't clipped, carrying .bevel-focus-wrap. It is inline-flex, so it is exactly the button's height and the button lines up with an Input beside it without an align-top. It draws the ring on :has(:focus-visible), so a mouse click doesn't show it, plus the reticle brackets (corner marks like a targeting sight) that close in on hover. It's always there and never optional.",
    },
    { part: 'Button', description: "The clipped, bevelled control. It never carries its own outline." },
    {
      part: 'Spinner',
      description: "Decoration only, shown while loading. The hidden label is what screen readers announce.",
    },
    {
      part: 'Label',
      description:
        'Oxanium semibold, uppercase: the display type role. The link variant switches to the body role, in the signal text colour, underlined (or primary text, underlined on hover and focus, with tone="neutral"), and wraps instead of staying on one line.',
    },
    {
      part: 'Icons',
      description:
        "Optional, before and after the label. Each sits in an aria-hidden slot sized to the button (14px at xs and sm, 16px at md, 20px at lg). aria-hidden is an ARIA attribute (Accessible Rich Internet Applications, the labels that tell screen readers what things are) that hides the icon from screen readers. While loading, the spinner takes the leading slot.",
    },
  ],
  props: [
    {
      name: 'variant',
      type: "'primary' | 'secondary' | 'danger' | 'ghost' | 'link'",
      default: "'primary'",
      description:
        "Which fill/border treatment to use. link looks like a Link (signal text, underline, no fill, no bevel, no fixed height) but it's still a button. Use it for an action inside a sentence, not for going to another page.",
    },
    {
      name: 'tone',
      type: "'signal' | 'neutral'",
      default: "'signal'",
      description:
        "Only the link variant reads it. signal is the signal-coloured, underlined link. neutral is primary text with no underline until hover or keyboard focus: use it for a clickable title on a kanban card or a list row, where a column of signal links would be too loud. A link-variant label wraps onto more lines rather than overflowing its column.",
    },
    {
      name: 'size',
      type: "'xs' | 'sm' | 'md' | 'lg'",
      default: "'md'",
      description:
        "24 / 32 / 40 / 48px (pixels). xs is exactly the 24px minimum target, the smallest area people can reliably click or tap. It isn't a token step (there is no xs control-height token) and it's meant for dense toolbars and table rows. Size has no effect on the link variant, which takes the size of the text around it.",
    },
    {
      name: 'fullWidth',
      type: 'boolean',
      default: 'false',
      description: 'Stretches the wrapper as well as the button.',
    },
    {
      name: 'loading',
      type: 'boolean',
      default: 'false',
      description:
        "Sets aria-busy and aria-disabled, blocks the click and the form submit, and shows the spinner. The button stays focusable.",
    },
    { name: 'loadingLabel', type: 'string', default: "'Working'", description: "Text that's hidden on screen but read aloud while loading." },
    {
      name: 'iconStart',
      type: 'ReactNode',
      description:
        "An icon before the label, rendered aria-hidden and sized to the button. The spinner replaces it while loading. It isn't available with asChild: put the icon inside the child element instead.",
    },
    {
      name: 'iconEnd',
      type: 'ReactNode',
      description: "An icon after the label, rendered aria-hidden. It stays while loading. Not available with asChild.",
    },
    {
      name: 'asChild',
      type: 'boolean',
      default: 'false',
      description:
        "Renders the child element with the button's classes. Use it for links that look like buttons. Combining it with disabled, loading or loadingLabel is a type error, so the code won't compile, instead of quietly doing nothing. A link can't really be disabled or made busy, so those props are removed from the types rather than ignored when the page runs.",
    },
    { name: 'wrapperClassName', type: 'string', description: 'Classes for the focus wrapper, not the button.' },
    { name: 'className', type: 'string', description: "Merged with the component's classes. When Tailwind utility classes clash, the later one wins." },
    { name: 'ref', type: 'Ref<HTMLButtonElement>', description: 'Passed through to the button element.' },
    {
      name: 'type',
      type: "'button' | 'submit' | 'reset'",
      default: "'button'",
      description: "A Button never submits a form by accident. Ask for submit on the one that should.",
    },
    {
      name: '...rest',
      type: "Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-busy' | 'children'>",
      description:
        'Every native button prop except aria-busy. aria-busy is removed from the types rather than quietly overwritten when the page runs. loading is the only thing that sets it, and a loading button saying aria-busy="false" would be a spinning, aria-disabled control telling assistive tech (screen readers and other tools people with disabilities use) that it\'s idle. children is its own declared prop above, not part of rest.',
    },
  ],
  traits: [
    {
      id: 'variant',
      traitType: 'variant',
      kind: 'enum',
      description: 'The fill and border treatment, which says how much the action matters and whether it destroys something.',
      values: [
        {
          id: 'primary',
          description: 'Filled with the orange signal colour, with a cut corner.',
          useWhen: 'The one main action on the page, like Save or Dispatch team. At most one per page.',
        },
        {
          id: 'secondary',
          description: 'No fill, with a 1px control border that follows the cut corner.',
          useWhen: 'An action beside the primary one, like Cancel or Export.',
        },
        {
          id: 'danger',
          description: 'Filled with the hostile colour, with a cut corner.',
          useWhen: 'An action that destroys something and cannot be undone, like Delete project.',
        },
        {
          id: 'ghost',
          description: 'No fill and no border, in secondary text that turns primary on hover.',
          useWhen: 'A low-priority action in a toolbar or a row, where a border on every button would be noise.',
        },
        {
          id: 'link',
          description: 'Looks like a text link: underlined text, no fill, no cut corner and no fixed height. It is still a button.',
          useWhen: 'An action inside a sentence or next to a heading, like Reset filters, that stays on this page.',
        },
      ],
    },
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      description: 'The colour of a link-variant button. The other variants ignore it.',
      values: [
        {
          id: 'signal',
          description: 'Orange signal text, underlined at rest, with a thicker underline on hover.',
          useWhen: 'An action in running text that should read as a link.',
        },
        {
          id: 'neutral',
          description: 'Primary text with no underline until hover or keyboard focus.',
          useWhen: 'A clickable title on a kanban card or a list row, where a column of orange links would be too loud.',
        },
      ],
    },
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'control-size',
      description: 'The button height, shared with the form controls so a row lines up. The link variant ignores it and takes the size of the text around it.',
      values: ['md', 'xs', 'sm', 'lg'],
    },
    {
      id: 'fullWidth',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Stretches the button and its focus wrapper across the width of their container.',
      useWhen: 'A narrow column or a phone layout where the button is the only action in its row, like a sign-in form.',
    },
    {
      id: 'asChild',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'Renders the one child element, such as an anchor or a router link, with the button’s look in place of a `<button>`, so what goes somewhere stays a real link.',
      useWhen: 'The control goes to another page or address but should look like a button, like a Get started link.',
    },
    {
      id: 'loading',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'loading',
      description:
        'Waiting for the action to finish: a spinner replaces the start icon, aria-busy and aria-disabled are set, and the click and form submit are blocked. The button stays focusable.',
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
      items: ['loading', 'disabled'],
      note: 'A link cannot be busy or disabled, so the `asChild` path removes `loading`, `disabled` and `loadingLabel` from the types rather than letting them do nothing.',
      enforcedBy: 'types',
      example: {
        wrong: `<Button asChild loading>
  <a href="/reports">Open reports</a>
</Button>`,
        right: `<Button asChild>
  <a href="/reports">Open reports</a>
</Button>`,
      },
    },
    {
      subject: 'tone',
      level: 'must',
      items: ['variant.link'],
      note: 'Only the link variant reads `tone`, so on any other variant it changes nothing and the button stays orange or grey.',
      enforcedBy: 'check',
      example: {
        wrong: `<Button tone="neutral">Fuel cell order</Button>`,
        right: `<Button variant="link" tone="neutral">Fuel cell order</Button>`,
      },
    },
    {
      subject: 'loading',
      level: 'should-not',
      items: ['disabled'],
      note: '`disabled` takes the button out of the tab order, which is what `loading` exists to avoid: a busy button keeps focus and says it is busy.',
      enforcedBy: 'check',
      example: {
        wrong: `<Button loading disabled>Save</Button>`,
        right: `<Button loading>Save</Button>`,
      },
    },
    {
      subject: 'size',
      level: 'should-not',
      items: ['variant.link'],
      note: 'The link variant takes the size of the text around it, so a `size` on it does nothing and reads as if it did.',
      enforcedBy: 'check',
      example: {
        wrong: `<Button variant="link" size="sm">Reset filters</Button>`,
        right: `<Button variant="link">Reset filters</Button>`,
      },
    },
  ],
  keyboard: [
    {
      key: 'Tab',
      does: 'Moves focus to the button in page order, and the focus ring appears on its unclipped wrapper. A disabled button is skipped; a loading one stays a stop, so focus never drops to the page.',
    },
    {
      key: 'Shift+Tab',
      does: 'Moves focus back to the stop before the button.',
    },
    {
      key: 'Enter',
      does: 'Clicks the button as the key goes down: it runs onClick, or submits the form when type is submit. Focus stays on the button. With asChild around a link it follows the link instead. While loading, nothing runs and the form is not submitted.',
    },
    {
      key: 'Space',
      does: 'Clicks the button when the key is released, not when it goes down, with the same result as Enter; focus stays on the button. With asChild around a link, Space scrolls the page instead, as on any link, so a link-like Button never runs on Space. While loading, nothing runs.',
    },
  ],
  whenToUse: [
    { level: 'should', statement: 'An action on this page, such as Save, Submit or opening a dialog.' },
    { level: 'should', statement: 'A form or a dialog with one main action and a few secondary ones.' },
    {
      level: 'should-not',
      statement: 'Going to another page, a section or another site.',
      alternatives: [
        { to: 'Link', note: 'activating it changes the URL; a Button with `asChild` around an anchor is the exception, for a link that must look like a button.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'An action shown as an icon with no visible word.',
      alternatives: [
        { to: 'IconButton', note: 'there is no room for a word and the icon is the whole control.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Several related actions that would crowd a toolbar.',
      alternatives: [
        { to: 'DropdownMenu', note: 'there are more actions than room, so they sit behind one button.' },
      ],
    },
  ],
  rules: [
    {
      sameAs: 'button-gap',
      level: 'must',
      example: {
        wrong: `<div>
  <Button variant="secondary">Cancel</Button>
  <Button>Save</Button>
</div>`,
        right: `<div className="flex flex-wrap gap-3">
  <Button variant="secondary">Cancel</Button>
  <Button>Save</Button>
</div>`,
      },
    },
    {
      sameAs: 'busy-loading',
      level: 'must',
      example: {
        wrong: `<Button disabled={saving}>Save</Button>`,
        right: `<Button loading={saving}>Save</Button>`,
      },
    },
    { sameAs: 'icon-button-label', level: 'must' },
    {
      id: 'label-names-action',
      level: 'should',
      statement: 'Label the button with what it does, such as ‘Dispatch team’ rather than ‘Submit’.',
    },
    {
      id: 'pressed-state-classes',
      level: 'should',
      statement:
        'Show a toggle button as pressed (a filter tag, a page number, an open panel) by passing `pressedButtonClasses` as its className together with `aria-pressed` or `aria-current`, so it gets the neutral selected surface and a 2px signal underline rather than the orange fill.',
    },
    {
      id: 'as-child-for-links',
      level: 'should',
      statement: 'Use `asChild` for a link that should look like a button, so it stays a real link.',
    },
    {
      id: 'icons-through-props',
      level: 'should',
      statement:
        'Pass icons through `iconStart` and `iconEnd` rather than as children, so they stay hidden from assistive tech and are sized with the button.',
    },
    {
      id: 'link-variant-in-text',
      level: 'should',
      statement:
        'Use `variant="link"` for an action that sits in running text or next to a heading (‘Reset filters’), and `Link` for anything that goes somewhere.',
    },
    {
      id: 'neutral-link-for-titles',
      level: 'should',
      statement:
        'Use `variant="link" tone="neutral"` for a card or row title that opens something on this page, such as the detail panel of a kanban card.',
    },
    { sameAs: 'say-why-disabled', level: 'should' },
    {
      id: 'no-ghost-beside-secondary',
      level: 'should-not',
      statement: 'Put a ghost button next to a secondary one, because people can no longer tell which matters more.',
    },
    {
      id: 'no-xs-for-main-actions',
      level: 'should-not',
      statement: "Use size `xs` for a page's main actions, because it is the minimum target size and meant for dense rows only.",
    },
    { sameAs: 'one-primary', level: 'must-not' },
    { sameAs: 'selected-not-orange', level: 'must-not' },
    {
      id: 'no-own-bevel-or-outline',
      level: 'must-not',
      statement: 'Add a `bevel-*` or an outline class to a Button yourself, because it clips the focus ring off.',
    },
    {
      id: 'no-danger-for-undoable',
      level: 'must-not',
      statement: 'Use `variant="danger"` for an action that can be undone.',
    },
    {
      id: 'no-link-variant-to-navigate',
      level: 'must-not',
      statement:
        'Use the link variant to go to another page, because a control that goes somewhere is a `Link` or a Button with `asChild` around an anchor.',
    },
    {
      id: 'no-disabled-as-child-link',
      level: 'must-not',
      statement:
        'Give an `asChild` link `disabled` or `loading`, because a link cannot be disabled or busy; render the state you want directly instead (a plain span, or a real disabled button).',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/atoms/button/Button.tsx',
          note: 'TypeScript rejects it: the `asChild` props have no `disabled` or `loading`, and `scripts/lib/combos.test.mjs` proves the wrong code does not compile',
        },
        {
          kind: 'programmatic',
          href: 'scripts/lib/props-validator.mjs',
          role: 'lint-rule',
          note: '`combination` in `division-ds check` and `validate_code`, for plain JavaScript',
        },
      ],
    },
  ],
}
