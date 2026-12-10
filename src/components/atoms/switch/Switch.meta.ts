import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Switch',
  title: 'Switch',
  aliases: ['Toggle', 'Toggle switch'],
  tier: 'atoms',
  slug: 'switch',
  summary:
    "An on/off control that acts right away. The thumb's position shows the state, so the meaning still comes through with colour turned off. It takes effect the moment it's flipped.",
  requires: [
    "Its own label. A Switch isn't a FormField child (FormField takes Input, Textarea, Select or QuantityStepper). Give it an id and put a <label htmlFor> beside it.",
  ],
  anatomy: [
    { part: 'Root', description: "role=switch, which tells screen readers (software that reads the page aloud) what it is. A 44×24 track." },
    {
      part: 'Thumb',
      description:
        "A 16px (pixel) square, 3px from the track edge in both states, travelling 22px. Its position is the state signal. It's text.primary when off and accent.signal.indicator when on. Held down, it stretches 4px away from the edge it rests on: to the right when off, to the left when on, so it never leaves the track. Flipped, it speeds up across the track, gets a little longer in flight and a little shorter against the far edge, then goes back to its own shape. One give, no bounce.",
    },
    {
      part: 'Track fill',
      description:
        "The control fill, on and off. When it's on, only the border turns to accent.signal.indicator. The track doesn't fill with the accent, so the thumb is the one thing that changes colour during a flip.",
    },
  ],
  props: [
    { name: 'checked', type: 'boolean', description: "The checked state, when your code controls it." },
    { name: 'defaultChecked', type: 'boolean', description: "The starting state, when the switch manages itself." },
    {
      name: 'onCheckedChange',
      type: '(checked: boolean) => void',
      description: "Fires the moment it's flipped.",
    },
    { name: 'disabled', type: 'boolean', description: "Takes it out of the tab order and blocks toggling." },
    { name: 'required', type: 'boolean', description: "The browser's own form validation." },
    { name: 'name', type: 'string', description: "The browser's own form field name." },
    { name: 'value', type: 'string', description: "The browser's own form field value." },
    { name: 'id', type: 'string', description: 'Pair it with a real label through htmlFor.' },
    { name: 'className', type: 'string', description: "Merged with the control's classes. Later Tailwind utilities (the small styling classes this system uses) win." },
    { name: 'ref', type: 'Ref<HTMLButtonElement>', description: "Forwarded to the root button from Radix, the open-source library this switch is built on." },
    {
      name: '...rest',
      type: 'ButtonHTMLAttributes<HTMLButtonElement>',
      description: "Every other Radix Switch.Root prop, which means every native button attribute, spread onto the root button. For example aria-describedby, or aria-label when no label element points at it. aria-* attributes are ARIA (Accessible Rich Internet Applications) settings that give screen readers extra information.",
    },
  ],
  traits: [
    {
      id: 'checked',
      traitType: 'state',
      kind: 'boolean',
      description:
        'On: the thumb sits at the right end, in the signal indicator colour, inside a signal border. Off, it sits at the left in primary text colour. Position says which; colour only supports it.',
    },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      description: 'Turned off: out of the tab order, it stops toggling and fades to half opacity. Say why in text nearby.',
    },
    {
      id: 'required',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'required',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the switch in page order, and the focus ring appears around the track. A disabled switch is skipped.' },
    { key: 'Space', does: 'Flips the switch when the key is released, off to on or on to off, and calls onCheckedChange with the new state. Focus stays on the switch.' },
    { key: 'Enter', does: 'Flips the switch as the key goes down, with the same result as Space; focus stays on the switch. Radix allows this on a switch, though not on a checkbox.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'An on-or-off setting that takes effect the moment it is flipped, such as turning notifications on.',
    },
    {
      level: 'should-not',
      statement: 'A choice in a form that waits for Save.',
      alternatives: [
        { to: 'Checkbox', note: 'the choice applies only when the form is saved.' },
      ],
    },
  ],
  rules: [
    {
      sameAs: 'label-toggles',
      level: 'must',
      example: {
        wrong: `<FormField label="Email notifications">
  <Switch />
</FormField>`,
        right: `<div className="flex items-center gap-3">
  <Switch id="notify" checked={on} onCheckedChange={setOn} />
  <label htmlFor="notify">Email notifications</label>
</div>`,
      },
    },
    {
      id: 'immediate-effect-only',
      level: 'should',
      statement:
        'Use it only when flipping it takes effect right away, and a `Checkbox` in a form that needs a Save.',
    },
    {
      id: 'label-the-setting',
      level: 'should',
      statement: 'Label it with the thing being switched, not with ‘on’ or ‘off’.',
    },
    {
      id: 'show-the-result',
      level: 'should',
      statement: 'Show the result of the switch near it when the effect is not visible.',
    },
    {
      id: 'no-text-in-track',
      level: 'should-not',
      statement:
        'Put ‘on’ or ‘off’ text inside the track, because the position already says it and the text will not fit at 24px.',
    },
    {
      id: 'no-slow-thumb',
      level: 'should-not',
      statement:
        'Make the thumb take longer than `--duration-base` to arrive, because a slow switch feels broken (the settle after it arrives only changes its shape, and ends within `--duration-slow`).',
    },
    {
      id: 'no-squash-elsewhere',
      level: 'should-not',
      statement:
        "Use the squash on anything that is not a small physical object under the user's finger, because on a panel or a page it looks like a wobble.",
    },
    {
      id: 'no-thumb-rebound',
      level: 'should-not',
      statement:
        'Add a rebound to the thumb, because it gives once against the edge and stops, and a switch that keeps moving after the state has landed looks unsure.',
      checks: [
        {
          kind: 'programmatic',
          href: 'e2e/switch.spec.ts',
          role: 'test',
          note: 'on the Switch page, "flipped, the body gives once against the far edge and does not bounce" fails when the thumb grows past its own width after the squash; a rebound added on a screen is not caught',
        },
      ],
    },
    {
      id: 'no-accent-track-fill',
      level: 'should-not',
      statement:
        "Fill the track with the accent when it's on, because thumb and track changing colour together, mid-flight, is what made the flip look like a twitch.",
      checks: [
        {
          kind: 'programmatic',
          href: 'e2e/switch.spec.ts',
          role: 'test',
          note: 'on the Switch page, in both themes: "the track does not change fill" fails when the on track takes another fill; a fill added by a screen\'s `className` is not caught',
        },
      ],
    },
  ],
}
