import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Checkbox',
  title: 'Checkbox',
  tier: 'atoms',
  slug: 'checkbox',
  summary:
    "A checkbox with three states: off, on and mixed. Radix (the open-source library of accessible building blocks underneath it) handles the semantics and the keyboard behaviour. The look comes from the system's shape language: a square with no rounding and a tick in ink.",
  anatomy: [
    {
      part: 'Root',
      description:
        "A button with role=checkbox, which tells screen readers it's a checkbox. A native input can't be styled this way. The box is 20px (pixels) and the hit area, the part you can click or tap, is 24px.",
    },
    {
      part: 'Indicator',
      description: "A tick when checked, a dash when mixed. The shape changes, so the state never depends on colour alone.",
    },
    {
      part: 'Hit area',
      description:
        "A ::before inset of -2px, which clears the 24×24 minimum in WCAG 2.2 (the Web Content Accessibility Guidelines, the public rulebook for making websites usable by people with disabilities).",
    },
  ],
  props: [
    { name: 'checked', type: "boolean | 'indeterminate'", description: 'The checked state, when your code controls it.' },
    {
      name: 'defaultChecked',
      type: 'boolean',
      description:
        "The starting state when the checkbox manages itself (uncontrolled). It's narrower than Radix's own boolean | 'indeterminate'. The tick or dash can only follow a checked value the caller passed in. Radix would track an uncontrolled mixed state internally but never hand it back, so that state is excluded instead of being drawn with the wrong mark.",
    },
    {
      name: 'onCheckedChange',
      type: "(checked: boolean | 'indeterminate') => void",
      description: 'Runs every time it toggles.',
    },
    { name: 'disabled', type: 'boolean', description: "Takes it out of the tab order and stops it toggling." },
    { name: 'required', type: 'boolean', description: "Uses the browser's built-in form validation." },
    { name: 'name', type: 'string', description: 'The field name sent with a native form.' },
    { name: 'value', type: 'string | number | readonly string[]', description: 'The field value sent with a native form.' },
    {
      name: 'invalid',
      type: 'boolean',
      default: 'false',
      description:
        "Sets aria-invalid (an ARIA attribute, from Accessible Rich Internet Applications, that tells screen readers the field has an error) and shows the invalid border.",
    },
    { name: 'id', type: 'string', description: 'Pair it with a real label through htmlFor.' },
    {
      name: 'className',
      type: 'string',
      description:
        "Merged with the control's classes. If two clash, the later Tailwind utility wins (Tailwind is the CSS framework this system styles with).",
    },
    { name: 'ref', type: 'Ref<HTMLButtonElement>', description: 'Passed through to the Radix root button.' },
    {
      name: '...rest',
      type: "Omit<CheckboxProps, 'aria-invalid' | 'defaultChecked'>",
      description:
        "Every Radix Checkbox.Root prop except aria-invalid, spread onto the root. aria-invalid is removed from the type, so you can't pass it, instead of being quietly overwritten while the page runs. invalid is the only thing that sets both the attribute and the border. defaultChecked is declared again above, narrowed to boolean.",
    },
  ],
  traits: [
    {
      id: 'checked',
      traitType: 'state',
      kind: 'enum',
      description: 'Whether the box is ticked, when your code controls it. Screen readers hear checked, not checked or mixed.',
      values: [
        { id: 'false', description: 'An empty box: the setting it names is switched off.' },
        { id: 'true', description: 'A tick in the box: the setting it names is switched on.' },
        {
          id: 'indeterminate',
          description: 'A dash in the box, announced as mixed: a parent checkbox whose children are partly ticked.',
        },
      ],
    },
    {
      id: 'invalid',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'invalid',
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
    { key: 'Tab', does: 'Moves focus to the box in page order, each checkbox its own stop, and the focus ring appears around it. A disabled checkbox is skipped.' },
    { key: 'Space', does: 'Flips the box when the key is released: unchecked becomes checked, checked becomes unchecked, and indeterminate becomes checked. Focus stays on the box. A controlled checkbox gets the new value in onCheckedChange and shows it once you pass it back.' },
    { key: 'Enter', does: 'Nothing happens and focus stays on the box: Radix cancels Enter on a checkbox, as a native one ignores it, so it neither flips the box nor submits a form. Use Space.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'A yes-or-no choice that applies when the form is saved, such as accepting the terms.',
    },
    { level: 'should', statement: 'Picking several items from a short list that all fits on screen.' },
    { level: 'should', statement: 'A parent whose children are partly selected, shown as indeterminate.' },
    {
      level: 'should-not',
      statement: 'A setting that takes effect the moment it is flipped.',
      alternatives: [
        { to: 'Switch', note: 'the change applies at once, with no Save.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'One choice from a short set.',
      alternatives: [
        { to: 'Radio', note: 'exactly one of the options can be picked.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Picking several values from a long list.',
      alternatives: [
        { to: 'MultiSelect', note: 'the list is too long to show every option at once.' },
      ],
    },
  ],
  rules: [
    { sameAs: 'label-toggles', level: 'must' },
    {
      id: 'mixed-for-partial-parent',
      level: 'should',
      statement: 'Use the mixed state for a parent whose children are partly selected.',
    },
    {
      id: 'label-on-the-right',
      level: 'should',
      statement: 'Put the label on the right and make it part of the clickable target.',
    },
    {
      id: 'no-checkbox-for-instant-effect',
      level: 'should-not',
      statement: 'Use a checkbox for something that takes effect right away, because that is a `Switch`.',
    },
    {
      id: 'no-deep-nested-groups',
      level: 'should-not',
      statement: 'Nest checkbox groups more than one level deep.',
    },
    {
      id: 'no-fill-colour-alone',
      level: 'must-not',
      statement: 'Rely on the fill colour alone to show the state, because the tick and the dash are what show it.',
    },
  ],
}
