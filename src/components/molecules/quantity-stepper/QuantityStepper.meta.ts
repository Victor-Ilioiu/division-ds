import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'QuantityStepper',
  title: 'Quantity stepper',
  aliases: ['Number stepper', 'Spin button'],
  tier: 'molecules',
  slug: 'quantity-stepper',
  summary:
    "A whole number between a lowest and a highest value, with a button on each side. It follows the spinbutton pattern (the standard recipe for a number you nudge up and down), so the keyboard can do everything from inside the field.",
  anatomy: [
    {
      part: 'Field',
      description:
        "Has role=spinbutton, plus its value and limits, so screen readers know what it is. It's a text field that brings up a number keypad on phones, not the browser's own number input.",
    },
    {
      part: 'Decrease / Increase',
      description:
        "Secondary IconButtons named after the field. As the pattern says, Tab skips them. They're disabled at the lowest and highest value.",
    },
  ],
  props: [
    {
      name: 'label',
      type: 'string',
      description: 'Names the field and both buttons ("Decrease Speed loader quantity"). Leave it out inside a FormField, which sets it from its own label. Outside one it is required, and `division-ds check` flags a missing one.',
    },
    { name: 'value', type: 'number', description: 'Controlled value (your page holds it).' },
    { name: 'defaultValue', type: 'number', default: 'min', description: 'Starting value when the component holds the value itself (uncontrolled).' },
    {
      name: 'onValueChange',
      type: '(value: number) => void',
      description: 'Fires with the final value, pulled inside the limits: after a button click, an arrow key, Home/End, or when typing is finished by leaving the field or pressing Enter.',
    },
    { name: 'min', type: 'number', default: '0', description: 'Lowest allowed value.' },
    { name: 'max', type: 'number', default: '99', description: 'Highest allowed value.' },
    { name: 'step', type: 'number', default: '1', description: 'The size of each step the value snaps to, counted from min.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the field and both buttons.' },
    { name: 'inputSize', type: "'sm' | 'md'", default: "'md'", description: 'Size of the field and buttons.' },
    {
      name: 'className',
      type: 'string',
      description: 'Combined with the root classes. Where Tailwind utility classes clash, the later one wins.',
    },
    { name: 'ref', type: 'Ref<HTMLInputElement>', description: 'Passed through to the field.' },
    {
      name: 'id',
      type: 'string',
      description: "The field's id, so a FormField's label and error text can point at it. FormField sets it.",
    },
    { name: 'aria-describedby', type: 'string', description: 'The ids of the help and error text, set on the field so screen readers read them out. FormField sets it.' },
    {
      name: 'invalid',
      type: 'boolean',
      description: 'Marks the field as invalid: aria-invalid and the invalid border. FormField sets it when there is an error.',
    },
    { name: 'required', type: 'boolean', description: 'Marks the field as required. FormField sets it.' },
  ],
  traits: [
    {
      id: 'inputSize',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'control-size',
      description: 'The height of the field and both buttons, the same steps as Input, so it lines up with other controls in a row.',
      values: ['md', 'sm'],
    },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      description: 'Turned off: the field and both buttons can not be used. Say why in text nearby.',
    },
    { id: 'invalid', traitType: 'state', kind: 'boolean', vocabulary: 'invalid' },
    { id: 'required', traitType: 'state', kind: 'boolean', vocabulary: 'required' },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves focus to the number field, the only stop: the Decrease and Increase buttons are skipped, since the field's own keys do what they do. Leaving the field confirms what you typed, snapped to the step and kept between min and max. A disabled stepper is skipped." },
    { key: 'ArrowUp', does: 'Adds one step to the number, starting from what is typed if you are typing, and stops at the largest value the step can reach under max. Focus stays in the field.' },
    { key: 'ArrowDown', does: 'Takes one step off the number, starting from what is typed if you are typing, and stops at min. Focus stays in the field.' },
    { key: 'PageUp', does: 'Adds ten steps at once, stopping at the largest value the step can reach under max. Focus stays in the field.' },
    { key: 'PageDown', does: 'Takes ten steps off at once, stopping at min. Focus stays in the field.' },
    { key: 'Home', does: 'Sets the number to min. Focus stays in the field.' },
    { key: 'End', does: 'Sets the number to the largest value the step can reach at or under max (with min 0, max 99 and step 5, that is 95). Focus stays in the field.' },
    { key: 'Enter', does: 'Confirms the number you typed, snapped to the step and kept between min and max. Focus stays in the field.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'A whole number between real limits, such as a quantity in a cart.' },
    {
      level: 'should-not',
      statement: 'A value that is not a whole number.',
      alternatives: [
        { to: 'Input', note: 'the value has decimals or a unit, or no real limits.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A range of hundreds.',
      alternatives: [
        { to: 'Slider', note: 'the range is wide and the rough position matters.' },
      ],
    },
  ],
  rules: [
    {
      id: 'real-max',
      level: 'should',
      statement: 'Set a real maximum, like the stock level or an order limit, not an arbitrary 99.',
    },
    {
      id: 'name-after-item',
      level: 'should',
      statement: 'Name the field after the item, such as ‘Speed loader quantity’.',
    },
    {
      id: 'line-total',
      level: 'should',
      statement: 'Show the line total beside it, updating as the value changes.',
    },
    {
      id: 'no-fractions',
      level: 'should-not',
      statement: 'Use it for values that are not whole numbers, which belong in an `Input`.',
    },
    {
      id: 'no-large-ranges',
      level: 'should-not',
      statement: 'Use it for a range of hundreds, which is a `Slider` or an `Input`.',
    },
    {
      id: 'no-clamp-while-typing',
      level: 'must-not',
      statement: 'Pull the value back inside the limits while someone is still typing.',
    },
  ],
}
