# MultiSelect

> Pick several choices from a list. The chosen ones sit inside the field as tags you can remove, followed by a text field that filters the list as you type. It's the many-values version of Select.

- **Other names:** Tags input, Multi-value combobox
- Molecule. Source: `src/components/molecules/multi-select/MultiSelect.tsx`
- Rendered docs page: `/components/multi-select`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Any number of choices, including none, from a list too long to show all at once.
- **SHOULD NOT** · A single choice. Use [Select](select.md) instead when only one value can be picked.
- **SHOULD NOT** · A handful of options that all fit on screen. Use [Checkbox](checkbox.md) instead when every option fits on screen as its own box.

### Similar components

- Use [AvatarGroup](avatar-group.md) instead when the people are shown, not picked.

## Import

```tsx
import { MultiSelect } from 'src/components/molecules/multi-select/MultiSelect'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- A <FormField> around it. FormField supplies the visible label, the help and the error, and replaces the label prop with its own.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | The name screen readers give the text field and the list. Leave it out inside a FormField, which sets it from its own label. Outside one it is required, and `division-ds check` flags a missing one. |
| `options` | `SelectOption[]` |  | { value, label, disabled? }, the same rows Select takes. |
| `value` | `string[]` |  | The current selection when the page keeps track of it (controlled), as option values in the order they were chosen. |
| `defaultValue` | `string[]` |  | The starting selection when the component keeps track itself (uncontrolled). |
| `onValueChange` | `(value: string[]) => void` |  | Runs with the whole new array every time an option is added or removed. |
| `placeholder` | `string` | `'Select…'` | Shown while nothing is chosen. |
| `emptyMessage` | `string` | `'No matches'` | Shown in the panel when the typed text matches no option. |
| `creatable` | `boolean` | `false` | Adds one last row, `Create "<text>"`, when the typed text matches no option (ignoring case). It is never shown for empty text or for text that is already an option. It is an ordinary option in the list: the arrows reach it, Enter or a click chooses it, and screen readers read its label. |
| `createHint` | `string \| null` | `'Type to find an option, or to create a new one.'` | creatable only. A line of secondary text at the top of the panel while the text field is empty, so people discover that typing a new name creates it. It is not an option: the arrows skip it. Pass a domain wording (e.g. "Type to find a label, or to create a new one.") or `null` to hide it. |
| `onCreate` | `(text: string) => void` |  | Runs with the typed text, trimmed, when the create row is chosen. The text field is then cleared. The component does not add anything itself: add the new option to options and its value to value here. |
| `createLabel` | `(text: string) => string` | `(text) => `Create "${text}"`` | The create row's label, for other wording or another language. |
| `inputSize` | `'sm' \| 'md' \| 'lg'` | `'md'` | Matches Input and Select: a minimum height of 32, 40 or 48px (pixels), with text at size xs, sm or base. It also sets the size of the typed text and of the option rows in the list (28, 32 or 40px). The tags come in one size, so sm fits a single row of them snugly, and md and lg add room around it. The field grows past the minimum as tags wrap. |
| `invalid` | `boolean` | `false` | Sets aria-invalid (which tells screen readers the value has a problem) and the invalid border. FormField sets it from error. |
| `disabled` | `boolean` | `false` | Turns the field off. The chosen tags stay visible, without their remove buttons. |
| `required` | `boolean` | `false` | Sets aria-required on the text field, so screen readers say it's required. |
| `name` | `string` |  | Sends each chosen value with the form as its own hidden input under this name. |
| `className` | `string` |  | Extra CSS classes, merged onto the field. |
| `ref` | `Ref<HTMLInputElement>` |  | Passed through to the text field. |
| `id` | `string` |  | The text field’s id. FormField sets it. |
| `aria-describedby` | `string` |  | The ids of the help and error text, put on the text field so screen readers read them. FormField sets it. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `inputSize`

The minimum field height, the same steps as Input and Select. It also sets the typed text and the option rows. The field grows past the minimum as tags wrap.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | At least 40px tall with 14px text, and 32px option rows: the everyday height. | Forms, dialogs and most page content. |
| `sm` | At least 32px tall with 12px text, and 28px option rows. One row of tags fits it snugly. | Filter bars, toolbars, table rows and other dense layouts. |
| `lg` | At least 48px tall with 16px text, and 40px option rows: the prominent height. | A single main task on a sparse page, like a sign-in form or a hero search. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `invalid` (boolean): The value has a problem: sets aria-invalid and shows the invalid border. FormField sets it from its error.
- `disabled` (boolean): Turned off: the list does not open and the chosen tags stay visible without their remove buttons. Say why in text nearby.
- `required` (boolean): The form can not be sent without a value: sets aria-required, so a screen reader says so.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through each tag’s remove button, in the order the tags sit, then onto the text field. The options in the list are never stops: focus stays in the text field while you move through them. Tabbing out of the field closes the list. When the field is turned off, its tags have no remove buttons and nothing here is a stop. |
| `Shift+Tab` | Moves back from the text field onto the last tag’s remove button, then the ones before it, and out of the field. |
| `ArrowDown` | In the text field with the list closed, opens it with the first option highlighted. With the list open, moves the highlight to the next option, skipping options that are turned off and wrapping from the last to the first. Focus stays in the text field. |
| `ArrowUp` | In the text field with the list closed, opens it with the first option highlighted. With the list open, moves the highlight to the previous option, skipping options that are turned off and wrapping from the first to the last. Focus stays in the text field. |
| `Enter` | In the text field with the list open, adds the highlighted option as a tag, or removes it if it is already chosen, and empties the typed text; the list stays open and focus stays in the text field. On the create row (creatable), runs onCreate with the typed text, trimmed, and empties the text field. On a tag’s remove button, removes that tag and moves focus to the text field. |
| `Space` | On a tag’s remove button, removes that tag when the key is released and moves focus to the text field. In the text field it types a space. |
| `Backspace` | In an empty text field, removes the last tag; focus stays in the text field. With text typed, it deletes a character as usual. |
| `Escape` | With the list open, closes it and keeps focus in the text field, with the typed text kept. With the list closed, empties the typed text; focus stays in the text field. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Default

```tsx
const LOADOUT = [
  { value: 'mags', label: 'Spare magazines' },
  { value: 'goggles', label: 'Full-seal goggles' },
  { value: 'mesh', label: 'Mesh face guard' },
  { value: 'radio', label: 'Team radio', disabled: true },
  { value: 'gloves', label: 'Gloves' },
  { value: 'loader', label: 'Speed loader' },
  { value: 'tracer', label: 'Tracer unit' },
  { value: 'pouch', label: 'Dump pouch' },
]

<div className="w-full max-w-md">
  <FormField label="Loadout">
    <MultiSelect options={LOADOUT} placeholder="Choose your kit…" />
  </FormField>
</div>
```

### Controlled: the page holds the chosen options

```tsx
const LOADOUT = [
  { value: 'mags', label: 'Spare magazines' },
  { value: 'goggles', label: 'Full-seal goggles' },
  { value: 'mesh', label: 'Mesh face guard' },
  { value: 'radio', label: 'Team radio', disabled: true },
  { value: 'gloves', label: 'Gloves' },
  { value: 'loader', label: 'Speed loader' },
  { value: 'tracer', label: 'Tracer unit' },
  { value: 'pouch', label: 'Dump pouch' },
]

function ControlledExample() {
  const [kit, setKit] = useState<string[]>(['mags', 'goggles', 'gloves'])
  return (
    <div className="flex flex-col gap-2 w-full max-w-md">
      <FormField label="Loadout" help="Remove a tag and watch the others close the gap.">
        <MultiSelect options={LOADOUT} value={kit} onValueChange={setKit} />
      </FormField>
      <span className="font-mono text-xs text-[var(--color-text-secondary)]">value: [{kit.join(', ')}]</span>
    </div>
  )
}

<ControlledExample />
```

### Creatable: pick or create labels

```tsx
const LABELS = [
  { value: 'bug', label: 'Bug' },
  { value: 'design', label: 'Design' },
  { value: 'docs', label: 'Docs' },
]

function CreatableExample() {
  const [options, setOptions] = useState(LABELS)
  const [labels, setLabels] = useState<string[]>(['design'])
  return (
    <div className="w-full max-w-md">
      <FormField label="Labels" help="Type a label that is not in the list, then press Enter to create it.">
        <MultiSelect
          options={options}
          value={labels}
          onValueChange={setLabels}
          creatable
          onCreate={text => {
            setOptions(current => [...current, { value: text, label: text }])
            setLabels(current => [...current, text])
          }}
        />
      </FormField>
    </div>
  )
}

<CreatableExample />
```

### Invalid

```tsx
const LOADOUT = [
  { value: 'mags', label: 'Spare magazines' },
  { value: 'goggles', label: 'Full-seal goggles' },
  { value: 'mesh', label: 'Mesh face guard' },
  { value: 'radio', label: 'Team radio', disabled: true },
  { value: 'gloves', label: 'Gloves' },
  { value: 'loader', label: 'Speed loader' },
  { value: 'tracer', label: 'Tracer unit' },
  { value: 'pouch', label: 'Dump pouch' },
]

<div className="w-full max-w-md">
  <FormField label="Loadout" error="Pick eye protection.">
    <MultiSelect options={LOADOUT} defaultValue={['mags']} />
  </FormField>
</div>
```

### Sizes

```tsx
const LOADOUT = [
  { value: 'mags', label: 'Spare magazines' },
  { value: 'goggles', label: 'Full-seal goggles' },
  { value: 'mesh', label: 'Mesh face guard' },
  { value: 'radio', label: 'Team radio', disabled: true },
  { value: 'gloves', label: 'Gloves' },
  { value: 'loader', label: 'Speed loader' },
  { value: 'tracer', label: 'Tracer unit' },
  { value: 'pouch', label: 'Dump pouch' },
]

<div className="flex flex-col gap-3 w-full max-w-md">
  <MultiSelect label="Small loadout" inputSize="sm" options={LOADOUT} defaultValue={['mags']} />
  <MultiSelect label="Medium loadout" inputSize="md" options={LOADOUT} defaultValue={['mags']} />
  <MultiSelect label="Large loadout" inputSize="lg" options={LOADOUT} defaultValue={['mags']} />
</div>
```

### Disabled

```tsx
const LOADOUT = [
  { value: 'mags', label: 'Spare magazines' },
  { value: 'goggles', label: 'Full-seal goggles' },
  { value: 'mesh', label: 'Mesh face guard' },
  { value: 'radio', label: 'Team radio', disabled: true },
  { value: 'gloves', label: 'Gloves' },
  { value: 'loader', label: 'Speed loader' },
  { value: 'tracer', label: 'Tracer unit' },
  { value: 'pouch', label: 'Dump pouch' },
]

<div className="w-full max-w-md">
  <MultiSelect label="Locked loadout" options={LOADOUT} defaultValue={['mags', 'gloves']} disabled />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Put `Input`, `Textarea`, `Select`, `MultiSelect` and `QuantityStepper` inside a `FormField` in a form. (division-ds#formfield-wraps-controls)
  - Checked by: lint rule `scripts/lib/props-validator.mjs` (`missing-label` in `division-ds check` and `validate_code`: a Select, MultiSelect, QuantityStepper or date or time field with no `label` and no FormField around it; an Input or a Textarea is not caught); then a person, with `skills/division-ds/commands/review.md` (the review checklist's "Forms" line, for an Input or a Textarea outside a FormField); then a model, with `scripts/agent-battery.mjs` (job S1, before a release: agents build nine screens from the docs alone, and it fails on any `missing-label` that `validate_code` finds in them).
- **SHOULD** · Use it when someone may pick any number of options, including none. (multi-select#any-number-of-picks)
- **SHOULD** · Keep option labels short, because they become tags, and long tags wrap the field onto many lines. (multi-select#short-option-labels)
- **SHOULD** · Turn off (disable) an option that isn't available, instead of leaving it out. (multi-select#disable-unavailable)
- **SHOULD NOT** · Use a second `Select` for the next pick, because `Select` holds one value and a list of picks is one `MultiSelect`, whose value is a string array (a list of text values). (multi-select#no-select-per-pick)
- **SHOULD NOT** · Use it for a single choice, because that is `Select`, or radios when there are fewer than about five options. (multi-select#no-single-choice)
- **SHOULD NOT** · Use it for a handful of options that all fit on screen, because checkboxes show every choice at once. (multi-select#no-few-options)
- **SHOULD NOT** · Put actions in the list, because it chooses values, and a command belongs in a `DropdownMenu`. (multi-select#no-actions-in-list)

### Example: multi-select#no-select-per-pick

SHOULD NOT · Use a second `Select` for the next pick, because `Select` holds one value and a list of picks is one `MultiSelect`, whose value is a string array (a list of text values).

Wrong:

```tsx
<Select label="Kit" options={kit} /> // then a second Select for the next item
```

Right:

```tsx
<MultiSelect label="Kit" options={kit} value={chosen} onValueChange={setChosen} />
```

## Anatomy

- **Field**: Looks like Input, but grows to fit: it wraps onto more lines as tags are added. Clicking anywhere on it puts focus in the text field and opens the list.
- **Tag**: One for each chosen option, in the order they were chosen. Removing one fades it out and slides the tags after it into its place (M7). Focus goes back to the text field.
- **Text field**: Has role="combobox", which tells screen readers it's a text field with a list attached. Typing filters the list. The placeholder only shows while nothing is chosen.
- **Listbox**: The list, where several options can be chosen. It sits in a panel rendered in a portal (at the end of the page, so nothing clips it), with the same background as Select and the crosshair. It slides down out of the field and back up into it (M7). A tick marks every chosen row.
