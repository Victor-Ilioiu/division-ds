import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Slider',
  title: 'Slider',
  aliases: ['Range slider'],
  tier: 'atoms',
  slug: 'slider',
  summary:
    'A value or a range picked on a track. Each thumb (the handle you drag) gets its own name. If a range slider shared one name, a screen-reader user (someone using software that reads the page aloud) would get two controls called the same thing.',
  anatomy: [
    { part: 'Label and readout', description: 'An 11px (pixel) mono label, in a monospaced font, and a 24px Oxanium readout with tabular figures, digits that all take the same width. Unlike Progress, there are no dimmed leading zeros. min and max belong to the caller and formatValue can return anything, so a fixed digit width would be one the value doesn’t actually have.' },
    { part: 'Track', description: '4px tall, sunken, no border.' },
    { part: 'Range', description: 'The filled span, in accent.signal.indicator.' },
    { part: 'Thumb', description: 'A 20px square inside a 24px hit area, the region that responds to a click or tap. There’s one per value.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. Applied to each thumb. A single thumb gets it as-is, and a range adds "minimum" / "maximum" to the end.' },
    { name: 'value', type: 'number[]', description: 'The value(s), when you control them from outside. One number makes a single slider; two make a range.' },
    { name: 'defaultValue', type: 'number[]', description: 'The starting value(s), when the slider manages them itself (uncontrolled).' },
    { name: 'onValueChange', type: '(value: number[]) => void', description: 'Fires as the thumb moves.' },
    { name: 'min', type: 'number', default: '0', description: 'The lowest value.' },
    { name: 'max', type: 'number', default: '100', description: 'The highest value.' },
    { name: 'step', type: 'number', default: '1', description: 'The increment for both snapping while dragging and the arrow keys.' },
    { name: 'disabled', type: 'boolean', description: 'Takes it out of the tab order and blocks input.' },
    {
      name: 'formatValue',
      type: '(value: number) => string',
      description: 'One function feeds both the readout and aria-valuetext (the ARIA, or Accessible Rich Internet Applications, attribute a screen reader speaks as the value). So the spoken value and the printed one can’t drift apart, whether the slider is controlled or not.',
    },
    { name: 'showValue', type: 'boolean', default: 'false', description: 'Shows the current value(s) as a readout.' },
    { name: 'className', type: 'string', description: "Merged with the outer wrapper's classes. Later Tailwind utilities (Tailwind is the CSS framework the system uses) win." },
    { name: 'ref', type: 'Ref<HTMLSpanElement>', description: 'Passed through to the Radix Slider root. Radix is the library of accessible building blocks this sits on.' },
    {
      name: '...rest',
      type: "Omit<Slider.Root props, 'aria-label' | 'aria-labelledby' | 'children'>",
      description:
        'Every Radix Slider.Root prop except those three, spread onto the root. aria-label and aria-labelledby are left out because the accessible name lives on each thumb, where label puts it. One on the root would do nothing at all, not override anything. children is typed away because this component draws its own Track/Range/Thumbs, and a children prop would be thrown away without any warning.',
    },
  ],
  traits: [
    {
      id: 'showValue',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'Adds the current value as a 24px readout across from the label, formatted by formatValue. A range shows both ends, joined by a dash.',
      useWhen: 'The exact number matters to the choice, like a price limit or a volume level, and there is no field beside the slider that shows it.',
    },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      description: 'Turned off: out of the tab order, the thumbs can not move and the slider fades to half opacity. Say why in text nearby.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the thumb. A range has two thumbs and two stops, the minimum one first, then the maximum. A disabled slider is skipped.' },
    { key: 'ArrowRight', does: 'Raises the focused thumb by one step (step, 1 by default); with Shift held, by ten steps. Focus stays on the thumb. In a right-to-left layout, or with inverted, it lowers the value instead. In a range, a thumb moved past the other takes its place, and focus follows the value to that thumb.' },
    { key: 'ArrowUp', does: 'Raises the focused thumb by one step, the same as ArrowRight in a left-to-right layout; with Shift held, by ten steps. Focus stays on the thumb.' },
    { key: 'ArrowLeft', does: 'Lowers the focused thumb by one step; with Shift held, by ten steps. Focus stays on the thumb. In a right-to-left layout, or with inverted, it raises the value instead.' },
    { key: 'ArrowDown', does: 'Lowers the focused thumb by one step, the same as ArrowLeft in a left-to-right layout; with Shift held, by ten steps. Focus stays on the thumb.' },
    { key: 'PageUp', does: 'Raises the focused thumb by ten steps, clamped at max. Focus stays on the thumb.' },
    { key: 'PageDown', does: 'Lowers the focused thumb by ten steps, clamped at min. Focus stays on the thumb.' },
    { key: 'Home', does: 'Sets the lowest thumb to min (0 by default). On a single slider that is the only thumb; in a range, focus moves to the lowest thumb when its value changes.' },
    { key: 'End', does: 'Sets the highest thumb to max (100 by default). On a single slider that is the only thumb; in a range, focus moves to the highest thumb when its value changes.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'A value or a range on a track, where the rough position matters and the value is shown.',
    },
    {
      level: 'should-not',
      statement: 'A precise value with no other way to enter it.',
      alternatives: [
        { to: 'Input', note: 'the exact value matters, so the person types it.' },
      ],
    },
  ],
  alternatives: [
    { to: 'QuantityStepper', note: 'the value is a small whole number, stepped one at a time between real limits.' },
  ],
  rules: [
    { id: 'format-value-for-units', level: 'should', statement: 'Use `formatValue` whenever the number has a unit.' },
    {
      id: 'show-the-value',
      level: 'should',
      statement: 'Show the value, because a slider with no readout asks people to guess.',
    },
    {
      id: 'number-input-for-exact',
      level: 'should',
      statement:
        'Put a number input beside it when the exact value matters, so a slider is never the only way to enter a precise value that is required.',
    },
    {
      id: 'no-small-thumb',
      level: 'must-not',
      statement: 'Shrink the thumb below 24×24 of hit area.',
    },
    {
      id: 'no-drag-only',
      level: 'must-not',
      statement:
        'Rely on dragging alone, because every slider here works fully from the keyboard, and it has to stay that way.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/atoms/slider/Slider.test.tsx',
          role: 'test',
          note: '"moves by step with the arrow keys" fails when the thumb cannot be reached by Tab or moved with an arrow key; Home, End and Page keys are not asserted',
        },
      ],
    },
  ],
}
