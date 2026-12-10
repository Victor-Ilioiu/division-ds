# Checkbox

> A checkbox with three states: off, on and mixed. Radix (the open-source library of accessible building blocks underneath it) handles the semantics and the keyboard behaviour. The look comes from the system's shape language: a square with no rounding and a tick in ink.

- Atom. Source: `src/components/atoms/checkbox/Checkbox.tsx`
- Rendered docs page: `/components/checkbox`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A yes-or-no choice that applies when the form is saved, such as accepting the terms.
- **SHOULD** · Picking several items from a short list that all fits on screen.
- **SHOULD** · A parent whose children are partly selected, shown as indeterminate.
- **SHOULD NOT** · A setting that takes effect the moment it is flipped. Use [Switch](switch.md) instead when the change applies at once, with no Save.
- **SHOULD NOT** · One choice from a short set. Use [Radio](radio.md) instead when exactly one of the options can be picked.
- **SHOULD NOT** · Picking several values from a long list. Use [MultiSelect](multi-select.md) instead when the list is too long to show every option at once.

## Import

```tsx
import { Checkbox } from 'src/components/atoms/checkbox/Checkbox'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean \| 'indeterminate'` |  | The checked state, when your code controls it. |
| `defaultChecked` | `boolean` |  | The starting state when the checkbox manages itself (uncontrolled). It's narrower than Radix's own boolean \| 'indeterminate'. The tick or dash can only follow a checked value the caller passed in. Radix would track an uncontrolled mixed state internally but never hand it back, so that state is excluded instead of being drawn with the wrong mark. |
| `onCheckedChange` | `(checked: boolean \| 'indeterminate') => void` |  | Runs every time it toggles. |
| `disabled` | `boolean` |  | Takes it out of the tab order and stops it toggling. |
| `required` | `boolean` |  | Uses the browser's built-in form validation. |
| `name` | `string` |  | The field name sent with a native form. |
| `value` | `string \| number \| readonly string[]` |  | The field value sent with a native form. |
| `invalid` | `boolean` | `false` | Sets aria-invalid (an ARIA attribute, from Accessible Rich Internet Applications, that tells screen readers the field has an error) and shows the invalid border. |
| `id` | `string` |  | Pair it with a real label through htmlFor. |
| `className` | `string` |  | Merged with the control's classes. If two clash, the later Tailwind utility wins (Tailwind is the CSS framework this system styles with). |
| `ref` | `Ref<HTMLButtonElement>` |  | Passed through to the Radix root button. |
| `...rest` | `Omit<CheckboxProps, 'aria-invalid' \| 'defaultChecked'>` |  | Every Radix Checkbox.Root prop except aria-invalid, spread onto the root. aria-invalid is removed from the type, so you can't pass it, instead of being quietly overwritten while the page runs. invalid is the only thing that sets both the attribute and the border. defaultChecked is declared again above, narrowed to boolean. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `checked`: Whether the box is ticked, when your code controls it. Screen readers hear checked, not checked or mixed.
  - `false`: An empty box: the setting it names is switched off.
  - `true`: A tick in the box: the setting it names is switched on.
  - `indeterminate`: A dash in the box, announced as mixed: a parent checkbox whose children are partly ticked.
- `invalid` (boolean): The value has a problem: sets aria-invalid and shows the invalid border. FormField sets it from its error.
- `disabled` (boolean): Turned off: out of the tab order, it stops toggling and fades to half opacity. Say why in text nearby.
- `required` (boolean): The form can not be sent without a value: sets aria-required, so a screen reader says so.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the box in page order, each checkbox its own stop, and the focus ring appears around it. A disabled checkbox is skipped. |
| `Space` | Flips the box when the key is released: unchecked becomes checked, checked becomes unchecked, and indeterminate becomes checked. Focus stays on the box. A controlled checkbox gets the new value in onCheckedChange and shows it once you pass it back. |
| `Enter` | Nothing happens and focus stays on the box: Radix cancels Enter on a checkbox, as a native one ignores it, so it neither flips the box nor submits a form. Use Space. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### States

```tsx
<div className="flex items-center gap-2">
  <Checkbox id="state-unchecked" />
  <label htmlFor="state-unchecked">Unchecked</label>
</div>
<div className="flex items-center gap-2">
  <Checkbox id="state-checked" checked />
  <label htmlFor="state-checked">Checked</label>
</div>
<div className="flex items-center gap-2">
  <Checkbox id="state-indeterminate" checked="indeterminate" />
  <label htmlFor="state-indeterminate">Mixed</label>
</div>
<div className="flex items-center gap-2">
  <Checkbox id="state-disabled" disabled />
  <label htmlFor="state-disabled">Disabled</label>
</div>
```

### A group

```tsx
const KIT_ITEMS = ['Speed loader', 'Rail light', 'Spare battery', 'First aid kit']

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function GroupExample() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    'Speed loader': true,
    'Rail light': true,
    'Spare battery': false,
    'First aid kit': false,
  })

  const checkedCount = KIT_ITEMS.filter(item => checkedItems[item]).length
  const parentChecked: boolean | 'indeterminate' =
    checkedCount === 0 ? false : checkedCount === KIT_ITEMS.length ? true : 'indeterminate'

  function setAll(value: boolean) {
    setCheckedItems(Object.fromEntries(KIT_ITEMS.map(item => [item, value])))
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Checkbox
          id="kit-parent"
          checked={parentChecked}
          onCheckedChange={checked => setAll(checked === true)}
        />
        <label htmlFor="kit-parent" className="font-medium">
          Pack full field kit
        </label>
      </div>
      <div className="flex flex-col gap-2 pl-6">
        {KIT_ITEMS.map(item => (
          <div key={item} className="flex items-center gap-2">
            <Checkbox
              id={`kit-item-${slug(item)}`}
              checked={checkedItems[item]}
              onCheckedChange={checked =>
                setCheckedItems(prev => ({ ...prev, [item]: checked === true }))
              }
            />
            <label htmlFor={`kit-item-${slug(item)}`}>{item}</label>
          </div>
        ))}
      </div>
    </div>
  )
}

<GroupExample />
```

### Invalid

```tsx
<div className="flex items-center gap-2">
  <Checkbox id="state-invalid" invalid />
  <label htmlFor="state-invalid">Confirm waiver on file</label>
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Give `Switch`, `Checkbox` and `Radio` an `id` and a `<label htmlFor>`, because they are not `FormField` children. (division-ds#label-toggles)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Forms" line).
- **SHOULD** · Use the mixed state for a parent whose children are partly selected. (checkbox#mixed-for-partial-parent)
- **SHOULD** · Put the label on the right and make it part of the clickable target. (checkbox#label-on-the-right)
- **SHOULD NOT** · Use a checkbox for something that takes effect right away, because that is a `Switch`. (checkbox#no-checkbox-for-instant-effect)
- **SHOULD NOT** · Nest checkbox groups more than one level deep. (checkbox#no-deep-nested-groups)
- **MUST NOT** · Rely on the fill colour alone to show the state, because the tick and the dash are what show it. (checkbox#no-fill-colour-alone)

## Anatomy

- **Root**: A button with role=checkbox, which tells screen readers it's a checkbox. A native input can't be styled this way. The box is 20px (pixels) and the hit area, the part you can click or tap, is 24px.
- **Indicator**: A tick when checked, a dash when mixed. The shape changes, so the state never depends on colour alone.
- **Hit area**: A ::before inset of -2px, which clears the 24×24 minimum in WCAG 2.2 (the Web Content Accessibility Guidelines, the public rulebook for making websites usable by people with disabilities).
