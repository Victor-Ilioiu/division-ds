# Radio

> Pick one choice from a set. The whole group is a single tab stop, and the arrow keys move inside it. That’s how native radio buttons behave, and it’s most of the reason this is built on a Radix primitive (Radix is a library of accessible building blocks) instead of three styled inputs.

- **Other names:** Radio button
- Atom. Source: `src/components/atoms/radio/Radio.tsx`
- Rendered docs page: `/components/radio`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · One choice from a short set, up to about seven, all shown at once.
- **SHOULD NOT** · A yes-or-no question. Use [Checkbox](checkbox.md) instead when the answer is yes or no and applies when the form is saved.
- **SHOULD NOT** · A longer list of options. Use [Select](select.md) instead when there are more than about seven options, or the screen is short of room.

### Similar components

- Use [SegmentedControl](segmented-control.md) instead when the choice switches the view of the content in place rather than answering a form.

## Import

```tsx
import { Radio, RadioGroup } from 'src/components/atoms/radio/Radio'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value (RadioGroup)` | `string` |  | The selected value, when you control it from outside. |
| `defaultValue (RadioGroup)` | `string` |  | The starting value, when the group manages it itself (uncontrolled). |
| `onValueChange (RadioGroup)` | `(value: string) => void` |  | Fires when the selection changes. |
| `name (RadioGroup)` | `string` |  | The native form field name. |
| `required (RadioGroup)` | `boolean` |  | Uses the browser’s native form validation. |
| `disabled (RadioGroup)` | `boolean` |  | Disables every option in the group. |
| `orientation (RadioGroup)` | `'horizontal' \| 'vertical'` |  | Sets which arrow keys move between options. The visual layout is still up to className. |
| `aria-label / aria-labelledby (RadioGroup)` | `string` |  | One of these is required. They’re ARIA attributes (from Accessible Rich Internet Applications) that give the group a name screen readers announce. A radiogroup with no name is a bug. |
| `value (Radio)` | `string` |  | Required. This option’s value. |
| `disabled (Radio)` | `boolean` |  | Takes just this option out of selection. |
| `id (Radio)` | `string` |  | Pair it with a real label using htmlFor. |
| `invalid (Radio)` | `boolean` | `false` | Sets aria-invalid, which tells assistive tech the field has an error, and shows the invalid border. |
| `className` | `string` |  | Merged with the control's classes. Later Tailwind utilities (Tailwind is the CSS framework the system uses) win. |
| `ref` | `Ref<HTMLDivElement> (RadioGroup) / Ref<HTMLButtonElement> (Radio)` |  | Passed through to the Radix root element. |
| `...rest` | `(Radio) Omit<RadioGroup.Item props, 'aria-invalid'>` |  | Every Radix RadioGroup.Item prop except aria-invalid, spread onto the item. aria-invalid is typed away instead of being quietly overridden at runtime, because invalid is the only source of both the attribute and the border. RadioGroup itself excludes nothing. It computes no value of its own that a rest prop could defeat. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `invalid` (boolean): The value has a problem: sets aria-invalid and shows the invalid border. FormField sets it from its error.
- `disabled` (boolean): This one option is turned off: it can not be selected and fades to half opacity. The rest of the group still works.
- `disabled` on `RadioGroup` (boolean): Every option in the group is turned off: none can be selected, and each fades to half opacity. Say why in text nearby.
- `required` on `RadioGroup` (boolean): The form can not be sent without a value: sets aria-required, so a screen reader says so.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus into the group at the selected option, or at the first enabled option when none is selected. The whole group is one stop, so the next Tab leaves it. Disabled options are skipped. |
| `Shift+Tab` | Moves focus out of the group to the control before it, in one step from whichever option has focus. Coming back with Shift+Tab lands on the option that last had focus. |
| `ArrowDown` | Moves focus to the next option and selects it, wrapping from the last option to the first. Disabled options are skipped. With orientation horizontal it does nothing. |
| `ArrowRight` | Moves focus to the next option and selects it, the same as ArrowDown; in a right-to-left layout it goes to the previous option instead. With orientation vertical it does nothing. |
| `ArrowUp` | Moves focus to the previous option and selects it, wrapping from the first option to the last. Disabled options are skipped. With orientation horizontal it does nothing. |
| `ArrowLeft` | Moves focus to the previous option and selects it, the same as ArrowUp; in a right-to-left layout it goes to the next option instead. With orientation vertical it does nothing. |
| `Home` | Moves focus to the first enabled option without selecting it: only the arrow keys select as they move. Press Space to select it. |
| `End` | Moves focus to the last enabled option without selecting it. Press Space to select it. |
| `PageUp` | Moves focus to the first enabled option without selecting it, the same as Home. |
| `PageDown` | Moves focus to the last enabled option without selecting it, the same as End. |
| `Space` | Selects the option that has focus and calls onValueChange, when it is not selected already. Focus stays on it, and Space never clears a selection. |
| `Enter` | Nothing happens and focus stays on the option: Radix cancels Enter in a radio group, so it neither selects nor submits a form. Use Space or the arrow keys. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### A group

```tsx
const SPEEDS = ['standard', 'priority', 'overnight'] as const

function LiveExample() {
  const [value, setValue] = useState<string>('standard')
  return (
    <RadioGroup aria-label="Dispatch speed" value={value} onValueChange={setValue}>
      {SPEEDS.map(speed => (
        <div key={speed} className="flex items-center gap-2">
          <Radio value={speed} id={`dispatch-${speed}`} />
          <label htmlFor={`dispatch-${speed}`} className="capitalize">
            {speed}
          </label>
        </div>
      ))}
    </RadioGroup>
  )
}

<LiveExample />
```

### With a default

```tsx
const SPEEDS = ['standard', 'priority', 'overnight'] as const

<RadioGroup aria-label="Dispatch speed, defaulted" defaultValue="priority">
  {SPEEDS.map(speed => (
    <div key={speed} className="flex items-center gap-2">
      <Radio value={speed} id={`default-${speed}`} />
      <label htmlFor={`default-${speed}`} className="capitalize">
        {speed}
      </label>
    </div>
  ))}
</RadioGroup>
```

### Horizontal

```tsx
const SPEEDS = ['standard', 'priority', 'overnight'] as const

<RadioGroup aria-label="Dispatch speed, horizontal" orientation="horizontal" defaultValue="standard" className="flex-row flex-wrap gap-4">
  {SPEEDS.map(speed => (
    <div key={speed} className="flex items-center gap-2">
      <Radio value={speed} id={`horizontal-${speed}`} />
      <label htmlFor={`horizontal-${speed}`} className="capitalize">
        {speed}
      </label>
    </div>
  ))}
</RadioGroup>
```

### Disabled option

```tsx
const SPEEDS = ['standard', 'priority', 'overnight'] as const

<RadioGroup aria-label="Dispatch speed, one option disabled" defaultValue="standard">
  {SPEEDS.map(speed => (
    <div key={speed} className="flex items-center gap-2">
      <Radio value={speed} id={`disabled-${speed}`} disabled={speed === 'overnight'} />
      <label htmlFor={`disabled-${speed}`} className="capitalize">
        {speed}
      </label>
    </div>
  ))}
</RadioGroup>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Put a `RadioGroup` in a form inside a `<fieldset>` whose `<legend>` names it, as on the Radio page. (division-ds#radio-fieldset)
- **MUST** · Point the `RadioGroup` at its fieldset legend with `aria-labelledby`, and outside a form name it with `aria-label` instead. (radio#group-labelledby)
- **MUST** · Link the group's error message to the fieldset with `aria-describedby`. (radio#error-describedby)
- **MUST** · Give `ErrorSummary` the id of the first `Radio`, so its link lands in the group. (radio#error-summary-first-radio)
- **SHOULD** · Offer a default when one option really is the norm. (radio#default-when-norm)
- **SHOULD** · Keep the set short, and use a `Select` past about seven options. (radio#keep-set-short)
- **SHOULD NOT** · Use radios for a yes/no, because that is a `Checkbox` or a `Switch`. (radio#no-radios-for-yes-no)
- **MUST NOT** · Put a `Radio` outside a `RadioGroup`, because both the roving focus and the value come from the group. (radio#no-radio-outside-group)
- **MUST NOT** · Make choosing an option perform the action; put a button after the group instead. (radio#no-action-on-choose)
- **MUST NOT** · Wrap a `RadioGroup` in a `FormField`, because `FormField` clones one control and gives it an id and a label, and a group of radios has neither. (radio#no-formfield-around-group)

### Example: radio#no-formfield-around-group

MUST NOT · Wrap a `RadioGroup` in a `FormField`, because `FormField` clones one control and gives it an id and a label, and a group of radios has neither.

Wrong:

```tsx
<FormField label="Difficulty" error={error}>
  <RadioGroup>
    <Radio value="easy" />
  </RadioGroup>
</FormField>
```

Right:

```tsx
<fieldset aria-describedby={error ? 'difficulty-error' : undefined}>
  <legend id="difficulty-label" className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-primary)]">
    Difficulty
  </legend>
  <RadioGroup aria-labelledby="difficulty-label" aria-required="true" value={value} onValueChange={setValue} className="mt-2">
    {['easy', 'moderate', 'hard'].map(option => (
      <div key={option} className="flex items-center gap-2">
        <Radio id={`difficulty-${option}`} value={option} invalid={Boolean(error)} />
        <label htmlFor={`difficulty-${option}`} className="font-body text-sm">{option}</label>
      </div>
    ))}
  </RadioGroup>
  {error ? (
    <p id="difficulty-error" className="mt-1.5 font-body text-sm text-[var(--color-accent-hostile-text)]">{error}</p>
  ) : null}
</fieldset>
```

## Anatomy

- **RadioGroup**: Has role=radiogroup, which tells assistive tech (screen readers and similar tools) this is a set of radios. It handles roving focus, where only one option is reachable by Tab and the arrows move between the rest, and it owns the value.
- **Radio**: Has role=radio. A 20px (pixel) square inside a 24px hit area, the region that responds to a click or tap.
- **Indicator**: A filled 10px square, not a dot. The system’s shape language has no circles.
