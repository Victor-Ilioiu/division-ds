import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Radio',
  title: 'Radio',
  aliases: ['Radio button'],
  tier: 'atoms',
  slug: 'radio',
  summary:
    'Pick one choice from a set. The whole group is a single tab stop, and the arrow keys move inside it. That’s how native radio buttons behave, and it’s most of the reason this is built on a Radix primitive (Radix is a library of accessible building blocks) instead of three styled inputs.',
  anatomy: [
    { part: 'RadioGroup', description: 'Has role=radiogroup, which tells assistive tech (screen readers and similar tools) this is a set of radios. It handles roving focus, where only one option is reachable by Tab and the arrows move between the rest, and it owns the value.' },
    { part: 'Radio', description: 'Has role=radio. A 20px (pixel) square inside a 24px hit area, the region that responds to a click or tap.' },
    {
      part: 'Indicator',
      description: 'A filled 10px square, not a dot. The system’s shape language has no circles.',
    },
  ],
  props: [
    { name: 'value (RadioGroup)', type: 'string', description: 'The selected value, when you control it from outside.' },
    { name: 'defaultValue (RadioGroup)', type: 'string', description: 'The starting value, when the group manages it itself (uncontrolled).' },
    {
      name: 'onValueChange (RadioGroup)',
      type: '(value: string) => void',
      description: 'Fires when the selection changes.',
    },
    { name: 'name (RadioGroup)', type: 'string', description: 'The native form field name.' },
    { name: 'required (RadioGroup)', type: 'boolean', description: 'Uses the browser’s native form validation.' },
    { name: 'disabled (RadioGroup)', type: 'boolean', description: 'Disables every option in the group.' },
    {
      name: 'orientation (RadioGroup)',
      type: "'horizontal' | 'vertical'",
      description: 'Sets which arrow keys move between options. The visual layout is still up to className.',
    },
    {
      name: 'aria-label / aria-labelledby (RadioGroup)',
      type: 'string',
      description: 'One of these is required. They’re ARIA attributes (from Accessible Rich Internet Applications) that give the group a name screen readers announce. A radiogroup with no name is a bug.',
    },
    { name: 'value (Radio)', type: 'string', description: 'Required. This option’s value.' },
    { name: 'disabled (Radio)', type: 'boolean', description: 'Takes just this option out of selection.' },
    { name: 'id (Radio)', type: 'string', description: 'Pair it with a real label using htmlFor.' },
    { name: 'invalid (Radio)', type: 'boolean', default: 'false', description: 'Sets aria-invalid, which tells assistive tech the field has an error, and shows the invalid border.' },
    { name: 'className', type: 'string', description: "Merged with the control's classes. Later Tailwind utilities (Tailwind is the CSS framework the system uses) win." },
    { name: 'ref', type: 'Ref<HTMLDivElement> (RadioGroup) / Ref<HTMLButtonElement> (Radio)', description: 'Passed through to the Radix root element.' },
    {
      name: '...rest',
      type: "(Radio) Omit<RadioGroup.Item props, 'aria-invalid'>",
      description:
        'Every Radix RadioGroup.Item prop except aria-invalid, spread onto the item. aria-invalid is typed away instead of being quietly overridden at runtime, because invalid is the only source of both the attribute and the border. RadioGroup itself excludes nothing. It computes no value of its own that a rest prop could defeat.',
    },
  ],
  traits: [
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
      description: 'This one option is turned off: it can not be selected and fades to half opacity. The rest of the group still works.',
    },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      appliesTo: ['RadioGroup'],
      description: 'Every option in the group is turned off: none can be selected, and each fades to half opacity. Say why in text nearby.',
    },
    {
      id: 'required',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'required',
      appliesTo: ['RadioGroup'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus into the group at the selected option, or at the first enabled option when none is selected. The whole group is one stop, so the next Tab leaves it. Disabled options are skipped.' },
    { key: 'Shift+Tab', does: 'Moves focus out of the group to the control before it, in one step from whichever option has focus. Coming back with Shift+Tab lands on the option that last had focus.' },
    { key: 'ArrowDown', does: 'Moves focus to the next option and selects it, wrapping from the last option to the first. Disabled options are skipped. With orientation horizontal it does nothing.' },
    { key: 'ArrowRight', does: 'Moves focus to the next option and selects it, the same as ArrowDown; in a right-to-left layout it goes to the previous option instead. With orientation vertical it does nothing.' },
    { key: 'ArrowUp', does: 'Moves focus to the previous option and selects it, wrapping from the first option to the last. Disabled options are skipped. With orientation horizontal it does nothing.' },
    { key: 'ArrowLeft', does: 'Moves focus to the previous option and selects it, the same as ArrowUp; in a right-to-left layout it goes to the next option instead. With orientation vertical it does nothing.' },
    { key: 'Home', does: 'Moves focus to the first enabled option without selecting it: only the arrow keys select as they move. Press Space to select it.' },
    { key: 'End', does: 'Moves focus to the last enabled option without selecting it. Press Space to select it.' },
    { key: 'PageUp', does: 'Moves focus to the first enabled option without selecting it, the same as Home.' },
    { key: 'PageDown', does: 'Moves focus to the last enabled option without selecting it, the same as End.' },
    { key: 'Space', does: 'Selects the option that has focus and calls onValueChange, when it is not selected already. Focus stays on it, and Space never clears a selection.' },
    { key: 'Enter', does: 'Nothing happens and focus stays on the option: Radix cancels Enter in a radio group, so it neither selects nor submits a form. Use Space or the arrow keys.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'One choice from a short set, up to about seven, all shown at once.' },
    {
      level: 'should-not',
      statement: 'A yes-or-no question.',
      alternatives: [
        { to: 'Checkbox', note: 'the answer is yes or no and applies when the form is saved.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A longer list of options.',
      alternatives: [
        { to: 'Select', note: 'there are more than about seven options, or the screen is short of room.' },
      ],
    },
  ],
  alternatives: [
    { to: 'SegmentedControl', note: 'the choice switches the view of the content in place rather than answering a form.' },
  ],
  rules: [
    { sameAs: 'radio-fieldset', level: 'must' },
    {
      id: 'group-labelledby',
      level: 'must',
      statement:
        'Point the `RadioGroup` at its fieldset legend with `aria-labelledby`, and outside a form name it with `aria-label` instead.',
    },
    {
      id: 'error-describedby',
      level: 'must',
      statement: "Link the group's error message to the fieldset with `aria-describedby`.",
    },
    {
      id: 'error-summary-first-radio',
      level: 'must',
      statement: 'Give `ErrorSummary` the id of the first `Radio`, so its link lands in the group.',
    },
    {
      id: 'default-when-norm',
      level: 'should',
      statement: 'Offer a default when one option really is the norm.',
    },
    {
      id: 'keep-set-short',
      level: 'should',
      statement: 'Keep the set short, and use a `Select` past about seven options.',
    },
    {
      id: 'no-radios-for-yes-no',
      level: 'should-not',
      statement: 'Use radios for a yes/no, because that is a `Checkbox` or a `Switch`.',
    },
    {
      id: 'no-radio-outside-group',
      level: 'must-not',
      statement:
        'Put a `Radio` outside a `RadioGroup`, because both the roving focus and the value come from the group.',
    },
    {
      id: 'no-action-on-choose',
      level: 'must-not',
      statement: 'Make choosing an option perform the action; put a button after the group instead.',
    },
    {
      id: 'no-formfield-around-group',
      level: 'must-not',
      statement:
        'Wrap a `RadioGroup` in a `FormField`, because `FormField` clones one control and gives it an id and a label, and a group of radios has neither.',
      example: {
        wrong: `<FormField label="Difficulty" error={error}>
  <RadioGroup>
    <Radio value="easy" />
  </RadioGroup>
</FormField>`,
        right: `<fieldset aria-describedby={error ? 'difficulty-error' : undefined}>
  <legend id="difficulty-label" className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-primary)]">
    Difficulty
  </legend>
  <RadioGroup aria-labelledby="difficulty-label" aria-required="true" value={value} onValueChange={setValue} className="mt-2">
    {['easy', 'moderate', 'hard'].map(option => (
      <div key={option} className="flex items-center gap-2">
        <Radio id={\`difficulty-\${option}\`} value={option} invalid={Boolean(error)} />
        <label htmlFor={\`difficulty-\${option}\`} className="font-body text-sm">{option}</label>
      </div>
    ))}
  </RadioGroup>
  {error ? (
    <p id="difficulty-error" className="mt-1.5 font-body text-sm text-[var(--color-accent-hostile-text)]">{error}</p>
  ) : null}
</fieldset>`,
      },
    },
  ],
}
