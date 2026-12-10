import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Select',
  title: 'Select',
  aliases: ['Single select'],
  tier: 'atoms',
  slug: 'select',
  summary:
    'A single choice from a list, shown in a portalled listbox (a pop-up list rendered at the top level of the page, so nothing around it can clip it). Options come in as an array instead of as children, because the trigger, the panel and the look of each row are decisions the system makes once, not per use.',
  requires: [
    'A <FormField> around it. On its own the control has no label. FormField supplies the label, the help text and the error, and connects their ids so assistive tech (screen readers and similar tools) reads them together.',
  ],
  anatomy: [
    { part: 'Trigger', description: "Uses exactly the same frame and styling as Input, so a select and a text field line up in a form." },
    { part: 'Value', description: 'Shows the placeholder until something’s chosen.' },
    { part: 'Content', description: 'Portalled and positioned by Radix, the library of accessible building blocks this sits on. It slides down out of the trigger as it opens (M7; Radix’s Select closes at once, with no exit animation). It’s the one atom that carries the corner crosshair, because it’s a surface framing other content, and that’s what the crosshair marks. It’s also the shape that can’t be cut, since clip-path would clip the crosshair’s arms and the last row’s selection fill along with them.' },
    { part: 'Item', description: 'Highlighted rows use accent.signal.indicator with accent.signal.indicator-ink. A highlighted row is a pointer (where the keyboard or mouse is), not a place, so it keeps the orange; the chosen option and every other selected or current item use the neutral surface.selected.' },
    { part: 'ItemIndicator', description: 'A tick on the selected row, so selection isn’t shown by the highlight alone.' },
    { part: 'Item icon', description: 'Optional. Sits before the label and is aria-hidden, an ARIA (Accessible Rich Internet Applications) attribute that hides it from assistive tech. It follows the row colour, so it turns ink on the highlight. It isn’t shown in the trigger unless iconInTrigger is set.' },
    { part: 'Group label', description: 'Used with groups: a mono (monospaced font) heading over its rows that names the group for screen readers. It can’t be selected. A hairline separates the groups.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'The trigger’s accessible name, the name a screen reader announces for it. Leave it out inside a FormField, which sets it from its own label. Outside one it is required, and `division-ds check` flags a missing one.' },
    { name: 'options', type: 'SelectOptionWithIcon[]', description: '{ value, label, disabled?, icon? } rows shown in the listbox. Pass this or groups, never both.' },
    { name: 'groups', type: 'SelectGroup[]', description: '{ label, options }[]: rows under headings. Pass this or options, never both.' },
    { name: 'placeholder', type: 'string', default: "'Select…'", description: 'Shown until a value is chosen.' },
    { name: 'value', type: 'string', description: 'The selection, when you control it from outside. Following Radix’s own convention, pass it together with onValueChange.' },
    { name: 'defaultValue', type: 'string', description: 'The starting selection, when the select manages it itself (uncontrolled). Pass this or value, never both.' },
    { name: 'onValueChange', type: '(value: string) => void', description: 'Fires with the new value when a row is chosen, whether the select is controlled or uncontrolled.' },
    { name: 'disabled', type: 'boolean', description: 'Disables the whole control.' },
    { name: 'required', type: 'boolean', description: 'Marks the control as required for form submission.' },
    { name: 'name', type: 'string', description: 'The form field name, for native form submission.' },
    { name: 'inputSize', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Matches Input’s sizes so the two line up.' },
    { name: 'invalid', type: 'boolean', default: 'false', description: 'Sets aria-invalid, which tells assistive tech the field has an error, and shows the invalid border.' },
    { name: 'iconInTrigger', type: 'boolean', default: 'false', description: 'Repeats the chosen row’s icon in the trigger, before its label, still aria-hidden. For icons people recognise the option by, such as a country’s flag; leave it off for decorative ones.' },
    { name: 'className', type: 'string', description: 'Merged with the trigger’s classes. Later Tailwind utilities (Tailwind is the CSS framework the system uses) win.' },
    { name: 'ref', type: 'Ref<HTMLButtonElement>', description: 'Passed through to the trigger button.' },
    { name: 'id', type: 'string', description: 'The trigger’s id. FormField sets it.' },
    { name: 'aria-describedby', type: 'string', description: 'The ids of the help and error text, set on the trigger so a screen reader reads them with it. FormField sets it.' },
    {
      name: 'triggerProps',
      type: "Omit<ComponentPropsWithoutRef<'button'>, 'aria-label' | 'aria-invalid' | 'className'>",
      description:
        'Extra props for the visible trigger button, e.g. data-testid. These are separate from the top-level rest, which goes to Radix’s Root (value, onValueChange, disabled, required, name, dir, form…) and never reaches an element on the page. aria-label and aria-invalid are typed away instead of being quietly overridden at runtime, because label and invalid already decide those.',
    },
    {
      name: '...rest',
      type: "Omit<Select.Root props, 'children'>, minus every aria-* key and data-testid",
      description:
        'Radix’s Root control props only. Every aria-* attribute and data-testid are typed away at the top level, because Root renders no element on the page, and anything that lands there vanishes with no error anywhere. Send them through triggerProps instead. children is typed away because this component renders its own Trigger and Portal.',
    },
  ],
  traits: [
    {
      id: 'inputSize',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'control-size',
      description: "The trigger's height and text step, the same as Input's so a select and a field line up.",
      values: ['md', 'sm', 'lg'],
    },
    {
      id: 'iconInTrigger',
      traitType: 'variant',
      kind: 'boolean',
      description: "Repeats the chosen row's icon in the trigger, before its label, still hidden from screen readers.",
      useWhen: "People recognise the option by its icon, like a country's flag. Leave it off for decorative icons.",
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
    },
    {
      id: 'required',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'required',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the trigger; a disabled Select is skipped. While the list is open Tab does nothing, so focus stays in the list until you pick an option or press Escape.' },
    { key: 'Enter', does: 'On the trigger, opens the list and moves focus into it, onto the selected option, or the first enabled one when nothing is selected. In the list, selects the highlighted option, closes the list and puts focus back on the trigger.' },
    { key: 'Space', does: 'On the trigger, opens the list, the same as Enter. In the list, selects the highlighted option, closes the list and puts focus back on the trigger. Within a second of a typed letter, Space is part of the typeahead search instead.' },
    { key: 'ArrowDown', does: 'On the trigger, opens the list, the same as Enter. In the list, moves the highlight and focus to the next enabled option, skipping disabled ones, and stops at the last option without wrapping.' },
    { key: 'ArrowUp', does: 'On the trigger, opens the list, the same as Enter. In the list, moves the highlight and focus to the previous enabled option, and stops at the first option without wrapping.' },
    { key: 'Home', does: 'In the open list, moves the highlight and focus to the first enabled option.' },
    { key: 'End', does: 'In the open list, moves the highlight and focus to the last enabled option.' },
    { key: 'A–Z', does: 'Typeahead. On the closed trigger, selects the next enabled option whose label starts with what you type, without opening the list; in the list, moves the highlight and focus there. Letters typed within a second add up to one search, and the same letter again steps through the options that start with it. Digits work the same way.' },
    { key: 'Escape', does: 'Closes the list without changing the value and puts focus back on the trigger.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'One choice from a list of about five options or more, such as a country, a time zone or a currency.',
    },
    {
      level: 'should-not',
      statement: 'Several values at once.',
      alternatives: [
        { to: 'MultiSelect', note: 'the person can pick more than one value, or none.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Fewer than about five options.',
      alternatives: [
        { to: 'Radio', note: 'the options are few enough to show all at once.' },
      ],
    },
  ],
  alternatives: [
    { to: 'DropdownMenu', note: 'the list holds actions to run, not a value for the form to keep.' },
  ],
  rules: [
    { sameAs: 'formfield-wraps-controls', level: 'must' },
    {
      id: 'short-consistent-labels',
      level: 'should',
      statement: 'Keep option labels short and written the same way.',
    },
    {
      id: 'placeholder-says-what',
      level: 'should',
      statement: 'Use a placeholder that says what is being chosen.',
    },
    {
      id: 'disable-unavailable-options',
      level: 'should',
      statement: 'Disable an unavailable option instead of removing it, so the list stops jumping around.',
    },
    {
      id: 'radios-below-five',
      level: 'should',
      statement: 'Use radios instead below about five options.',
    },
    {
      id: 'group-mixed-kinds',
      level: 'should',
      statement:
        'Group rows under headings once the list mixes different kinds of thing, and keep each group to a handful.',
    },
    {
      id: 'icons-on-all-or-none',
      level: 'should',
      statement: 'Give every row an icon, or none of them.',
    },
    {
      id: 'icon-in-trigger-to-recognise',
      level: 'should',
      statement:
        'Set `iconInTrigger` when the icon is how people recognise the option, such as a flag in a country list.',
    },
    {
      id: 'no-searchable-select',
      level: 'should-not',
      statement: "Build a searchable select out of this, because search is the command palette's job.",
    },
    {
      id: 'no-select-for-several-values',
      level: 'should-not',
      statement: 'Use it for several values, because that is `MultiSelect`, which shows each choice as a removable tag.',
    },
    {
      id: 'no-long-list-without-search',
      level: 'should-not',
      statement: 'Put more than a couple of dozen options in it without search.',
    },
    {
      id: 'no-emoji-flags',
      level: 'should-not',
      statement:
        'Use emoji flags, because Windows draws them as letter pairs such as RO; pass a small image or SVG as the icon instead.',
    },
    {
      id: 'no-group-of-one',
      level: 'should-not',
      statement: 'Make a group of one, because a heading over a single row is just noise.',
    },
    {
      id: 'no-trigger-restyle',
      level: 'should-not',
      statement: 'Style the trigger differently from `Input`, because a form with mismatched control heights looks broken.',
    },
    {
      id: 'no-bevelled-trigger',
      level: 'must-not',
      statement:
        "Bevel the trigger, because it shares `Input`'s frame and draws its own focus ring, and a cut corner would clip it.",
    },
    {
      id: 'no-aria-through-trigger-props',
      level: 'must-not',
      statement:
        'Pass `aria-label` or `aria-invalid` through `triggerProps`, because both are typed away, as `label` and `invalid` already decide them.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/atoms/select/Select.tsx',
          note: 'TypeScript rejects it: `triggerProps` declares `aria-label` and `aria-invalid` as `never`, and the `@ts-expect-error` lines in `Select.test.tsx` fail the build if that stops',
        },
      ],
    },
  ],
}
