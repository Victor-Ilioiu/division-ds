import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'MultiSelect',
  title: 'Multi-select',
  aliases: ['Tags input', 'Multi-value combobox'],
  tier: 'molecules',
  slug: 'multi-select',
  summary:
    'Pick several choices from a list. The chosen ones sit inside the field as tags you can remove, followed by a text field that filters the list as you type. It\'s the many-values version of Select.',
  requires: [
    'A <FormField> around it. FormField supplies the visible label, the help and the error, and replaces the label prop with its own.',
  ],
  anatomy: [
    { part: 'Field', description: "Looks like Input, but grows to fit: it wraps onto more lines as tags are added. Clicking anywhere on it puts focus in the text field and opens the list." },
    { part: 'Tag', description: 'One for each chosen option, in the order they were chosen. Removing one fades it out and slides the tags after it into its place (M7). Focus goes back to the text field.' },
    { part: 'Text field', description: 'Has role="combobox", which tells screen readers it\'s a text field with a list attached. Typing filters the list. The placeholder only shows while nothing is chosen.' },
    { part: 'Listbox', description: 'The list, where several options can be chosen. It sits in a panel rendered in a portal (at the end of the page, so nothing clips it), with the same background as Select and the crosshair. It slides down out of the field and back up into it (M7). A tick marks every chosen row.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'The name screen readers give the text field and the list. Leave it out inside a FormField, which sets it from its own label. Outside one it is required, and `division-ds check` flags a missing one.' },
    { name: 'options', type: 'SelectOption[]', description: '{ value, label, disabled? }, the same rows Select takes.' },
    { name: 'value', type: 'string[]', description: 'The current selection when the page keeps track of it (controlled), as option values in the order they were chosen.' },
    { name: 'defaultValue', type: 'string[]', description: 'The starting selection when the component keeps track itself (uncontrolled).' },
    { name: 'onValueChange', type: '(value: string[]) => void', description: 'Runs with the whole new array every time an option is added or removed.' },
    { name: 'placeholder', type: 'string', default: "'Select…'", description: 'Shown while nothing is chosen.' },
    { name: 'emptyMessage', type: 'string', default: "'No matches'", description: 'Shown in the panel when the typed text matches no option.' },
    { name: 'creatable', type: 'boolean', default: 'false', description: 'Adds one last row, `Create "<text>"`, when the typed text matches no option (ignoring case). It is never shown for empty text or for text that is already an option. It is an ordinary option in the list: the arrows reach it, Enter or a click chooses it, and screen readers read its label.' },
    { name: 'createHint', type: 'string | null', default: "'Type to find an option, or to create a new one.'", description: 'creatable only. A line of secondary text at the top of the panel while the text field is empty, so people discover that typing a new name creates it. It is not an option: the arrows skip it. Pass a domain wording (e.g. "Type to find a label, or to create a new one.") or `null` to hide it.' },
    { name: 'onCreate', type: '(text: string) => void', description: 'Runs with the typed text, trimmed, when the create row is chosen. The text field is then cleared. The component does not add anything itself: add the new option to options and its value to value here.' },
    { name: 'createLabel', type: '(text: string) => string', default: '(text) => `Create "${text}"`', description: "The create row's label, for other wording or another language." },
    { name: 'inputSize', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Matches Input and Select: a minimum height of 32, 40 or 48px (pixels), with text at size xs, sm or base. It also sets the size of the typed text and of the option rows in the list (28, 32 or 40px). The tags come in one size, so sm fits a single row of them snugly, and md and lg add room around it. The field grows past the minimum as tags wrap.' },
    { name: 'invalid', type: 'boolean', default: 'false', description: 'Sets aria-invalid (which tells screen readers the value has a problem) and the invalid border. FormField sets it from error.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Turns the field off. The chosen tags stay visible, without their remove buttons.' },
    { name: 'required', type: 'boolean', default: 'false', description: 'Sets aria-required on the text field, so screen readers say it\'s required.' },
    { name: 'name', type: 'string', description: 'Sends each chosen value with the form as its own hidden input under this name.' },
    { name: 'className', type: 'string', description: 'Extra CSS classes, merged onto the field.' },
    { name: 'ref', type: 'Ref<HTMLInputElement>', description: 'Passed through to the text field.' },
    { name: 'id', type: 'string', description: 'The text field’s id. FormField sets it.' },
    { name: 'aria-describedby', type: 'string', description: 'The ids of the help and error text, put on the text field so screen readers read them. FormField sets it.' },
  ],
  traits: [
    {
      id: 'inputSize',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'control-size',
      description:
        'The minimum field height, the same steps as Input and Select. It also sets the typed text and the option rows. The field grows past the minimum as tags wrap.',
      values: [
        { id: 'md', description: 'At least 40px tall with 14px text, and 32px option rows: the everyday height.' },
        { id: 'sm', description: 'At least 32px tall with 12px text, and 28px option rows. One row of tags fits it snugly.' },
        { id: 'lg', description: 'At least 48px tall with 16px text, and 40px option rows: the prominent height.' },
      ],
    },
    { id: 'invalid', traitType: 'state', kind: 'boolean', vocabulary: 'invalid' },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      description:
        'Turned off: the list does not open and the chosen tags stay visible without their remove buttons. Say why in text nearby.',
    },
    { id: 'required', traitType: 'state', kind: 'boolean', vocabulary: 'required' },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves through each tag’s remove button, in the order the tags sit, then onto the text field. The options in the list are never stops: focus stays in the text field while you move through them. Tabbing out of the field closes the list. When the field is turned off, its tags have no remove buttons and nothing here is a stop.' },
    { key: 'Shift+Tab', does: 'Moves back from the text field onto the last tag’s remove button, then the ones before it, and out of the field.' },
    { key: 'ArrowDown', does: 'In the text field with the list closed, opens it with the first option highlighted. With the list open, moves the highlight to the next option, skipping options that are turned off and wrapping from the last to the first. Focus stays in the text field.' },
    { key: 'ArrowUp', does: 'In the text field with the list closed, opens it with the first option highlighted. With the list open, moves the highlight to the previous option, skipping options that are turned off and wrapping from the first to the last. Focus stays in the text field.' },
    { key: 'Enter', does: 'In the text field with the list open, adds the highlighted option as a tag, or removes it if it is already chosen, and empties the typed text; the list stays open and focus stays in the text field. On the create row (creatable), runs onCreate with the typed text, trimmed, and empties the text field. On a tag’s remove button, removes that tag and moves focus to the text field.' },
    { key: 'Space', does: 'On a tag’s remove button, removes that tag when the key is released and moves focus to the text field. In the text field it types a space.' },
    { key: 'Backspace', does: 'In an empty text field, removes the last tag; focus stays in the text field. With text typed, it deletes a character as usual.' },
    { key: 'Escape', does: 'With the list open, closes it and keeps focus in the text field, with the typed text kept. With the list closed, empties the typed text; focus stays in the text field.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'Any number of choices, including none, from a list too long to show all at once.' },
    {
      level: 'should-not',
      statement: 'A single choice.',
      alternatives: [
        { to: 'Select', note: 'only one value can be picked.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A handful of options that all fit on screen.',
      alternatives: [
        { to: 'Checkbox', note: 'every option fits on screen as its own box.' },
      ],
    },
  ],
  alternatives: [
    { to: 'AvatarGroup', note: 'the people are shown, not picked.' },
  ],
  rules: [
    { sameAs: 'formfield-wraps-controls', level: 'must' },
    {
      id: 'any-number-of-picks',
      level: 'should',
      statement: 'Use it when someone may pick any number of options, including none.',
    },
    {
      id: 'short-option-labels',
      level: 'should',
      statement: 'Keep option labels short, because they become tags, and long tags wrap the field onto many lines.',
    },
    {
      id: 'disable-unavailable',
      level: 'should',
      statement: "Turn off (disable) an option that isn't available, instead of leaving it out.",
    },
    {
      id: 'no-select-per-pick',
      level: 'should-not',
      statement:
        'Use a second `Select` for the next pick, because `Select` holds one value and a list of picks is one `MultiSelect`, whose value is a string array (a list of text values).',
      example: {
        wrong: '<Select label="Kit" options={kit} /> // then a second Select for the next item',
        right: '<MultiSelect label="Kit" options={kit} value={chosen} onValueChange={setChosen} />',
      },
    },
    {
      id: 'no-single-choice',
      level: 'should-not',
      statement:
        'Use it for a single choice, because that is `Select`, or radios when there are fewer than about five options.',
    },
    {
      id: 'no-few-options',
      level: 'should-not',
      statement: 'Use it for a handful of options that all fit on screen, because checkboxes show every choice at once.',
    },
    {
      id: 'no-actions-in-list',
      level: 'should-not',
      statement: 'Put actions in the list, because it chooses values, and a command belongs in a `DropdownMenu`.',
    },
  ],
}
