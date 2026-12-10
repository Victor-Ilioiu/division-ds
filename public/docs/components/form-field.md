# FormField

> The label, help text and error text for one form control. They're connected so a screen reader reads all three, in that order, when the control gets focus. The atoms (the smallest components) never label themselves. This is where it happens.

- **Other names:** Field, Form control
- **Also on this page:** `ErrorSummary`
- Molecule. Source: `src/components/molecules/form-field/FormField.tsx`
- Rendered docs page: `/components/form-field`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · The label, help and error for an Input, Textarea, Select, MultiSelect or QuantityStepper.
- **SHOULD NOT** · Search or RatingInput, which name themselves.
- **SHOULD NOT** · A Switch, a Checkbox or a Radio, which take an `id` and a `<label htmlFor>` instead.

## Import

```tsx
import { FormField } from 'src/components/molecules/form-field/FormField'
import { ErrorSummary } from 'src/components/molecules/form-field/ErrorSummary'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | The field label. Required. |
| `help` | `string` |  | Instruction text, read out before any error. |
| `error` | `string` |  | Sets invalid on the control and adds the error line. |
| `required` | `boolean` | `false` | Adds the asterisk (hidden from screen readers) and the built-in required attribute on the control. That attribute is what assistive technology actually announces. |
| `children` | `ReactElement` |  | Exactly one control: Input, Textarea, Select, MultiSelect, QuantityStepper, DatePicker, DateRangePicker or TimeField. The controls that name themselves (all but Input and Textarea) take the FormField label, so leave their own label out. An id you give the control is kept (point an ErrorSummary entry at it); without one, FormField makes one up. |
| `className` | `string` |  | Extra CSS classes, merged with the outer element's own. When two Tailwind classes clash, the later one wins. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the outer element. |
| `errors (ErrorSummary)` | `{ fieldId: string; message: string }[]` |  | What stopped the form from submitting, in the order of the fields. Each entry links to its field and moves focus there. An empty list shows nothing. |
| `title (ErrorSummary)` | `string` | `'There is a problem'` | The heading. It's what a screen reader reads first when the form moves focus to the summary. |
| `headingLevel (ErrorSummary)` | `2 \| 3 \| 4` | `2` | The heading level, so the summary fits the outline of headings on its page. |
| `className (ErrorSummary)` | `string` |  | Extra CSS classes, merged with the outer element's own. When two Tailwind classes clash, the later one wins. |
| `ref (ErrorSummary)` | `Ref<HTMLDivElement>` |  | The summary itself. A form moves focus to it after a submit that failed. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `headingLevel` on `ErrorSummary`

Which heading element the error summary’s title renders, so it fits the page’s outline. The look stays the same.

| Value | Meaning | Use when |
|---|---|---|
| `2` (default) | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `3` | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `required` (boolean): The form can not be sent without a value: adds an asterisk after the label, hidden from screen readers, and passes required to the control, which is what assistive tech announces.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the control, which then has the label, help and error read with it; FormField adds no stops of its own. In an ErrorSummary, Tab moves through the error links in order; the summary box is not a stop, though a form can move focus to it after a submit that failed. |
| `Enter` | On an ErrorSummary link: moves focus to that field and scrolls it to the middle of the screen, without changing the URL. FormField itself does nothing with Enter; the control keeps its own keys. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type FormError = {
  /** The id of the control to focus, the one its FormField labels. */
  fieldId: string
  message: string
}
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Label only

```tsx
<div className="max-w-xs w-full">
  <FormField label="Callsign">
    <Input placeholder="Anvil" />
  </FormField>
</div>
```

### With help

```tsx
<div className="max-w-xs w-full">
  <FormField label="Callsign" help="Four to eight letters.">
    <Input placeholder="Anvil" />
  </FormField>
</div>
```

### Required, with an error

```tsx
function RequiredWithErrorExample() {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string>()

  const validate = (next: string) => {
    if (next.length === 0) return 'Callsign is required.'
    if (next.length < 4) return 'Use four to eight letters.'
    return undefined
  }

  return (
    // Field errors sit on a form's own opaque surface.base, as every form in this system does.
    // Contrast: "accent.hostile.text on surface.base".
    <div className="max-w-xs p-4 bg-[var(--color-surface-base)]">
      <FormField label="Callsign" help="Four to eight letters." error={error} required>
        <Input
          value={value}
          onChange={event => {
            const next = event.target.value
            setValue(next)
            if (!error) return
            if (validate(next) === undefined) setError(undefined)
            else if (error === 'Callsign is required.' && next.length > 0) setError(undefined)
          }}
          onBlur={() => setError(validate(value))}
        />
      </FormField>
    </div>
  )
}

<RequiredWithErrorExample />
```

### Wrapping a Textarea

```tsx
<div className="max-w-sm w-full">
  <FormField label="Dispatch notes" help="Visible to the whole depot.">
    <Textarea placeholder="Depot code, and anything the next shift needs to know." />
  </FormField>
</div>
```

### A form with an error summary

```tsx
const RESERVE_COUNTRIES = [
  { value: 'ro', label: 'Romania' },
  { value: 'ie', label: 'Ireland' },
  { value: 'de', label: 'Germany' },
]

function ReserveExample() {
  const [country, setCountry] = useState('')
  const [magazines, setMagazines] = useState(0)
  const [errors, setErrors] = useState<FormError[]>([])
  const [attempt, setAttempt] = useState(0)
  const summary = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (attempt > 0) summary.current?.focus()
  }, [attempt])

  const countryError = errors.find(current => current.fieldId === 'reserve-country')?.message
  const magazinesError = errors.find(current => current.fieldId === 'reserve-magazines')?.message

  return (
    <form
      noValidate
      onSubmit={event => {
        event.preventDefault()
        const next: FormError[] = []
        if (!country) next.push({ fieldId: 'reserve-country', message: 'Choose a country.' })
        if (magazines < 4) next.push({ fieldId: 'reserve-magazines', message: 'Order at least 4 spare magazines.' })
        setErrors(next)
        if (next.length > 0) setAttempt(value => value + 1)
      }}
      className="flex flex-col gap-4 w-full max-w-sm p-5 bg-[var(--color-surface-base)]"
    >
      <ErrorSummary ref={summary} errors={errors} headingLevel={4} />
      <FormField label="Country" required error={countryError}>
        <Select
          id="reserve-country"
          label="Country"
          options={RESERVE_COUNTRIES}
          value={country}
          onValueChange={value => {
            setCountry(value)
            if (value) setErrors(current => current.filter(item => item.fieldId !== 'reserve-country'))
          }}
        />
      </FormField>
      <FormField label="Spare magazines" help="Four per replica." error={magazinesError}>
        <QuantityStepper
          id="reserve-magazines"
          label="Spare magazines"
          max={40}
          value={magazines}
          onValueChange={value => {
            setMagazines(value)
            if (value >= 4) setErrors(current => current.filter(item => item.fieldId !== 'reserve-magazines'))
          }}
        />
      </FormField>
      <Button type="submit">Reserve</Button>
    </form>
  )
}

<ReserveExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Pass an `id` to the control when something else has to point at it (an `ErrorSummary` entry, a link), because `FormField` keeps an id you give it and only makes one up when you don't. (form-field#id-for-pointers)
- **MUST** · Put `Input`, `Textarea`, `Select`, `MultiSelect` and `QuantityStepper` inside a `FormField` in a form. (division-ds#formfield-wraps-controls)
  - Checked by: lint rule `scripts/lib/props-validator.mjs` (`missing-label` in `division-ds check` and `validate_code`: a Select, MultiSelect, QuantityStepper or date or time field with no `label` and no FormField around it; an Input or a Textarea is not caught); then a person, with `skills/division-ds/commands/review.md` (the review checklist's "Forms" line, for an Input or a Textarea outside a FormField); then a model, with `scripts/agent-battery.mjs` (job S1, before a release: agents build nine screens from the docs alone, and it fails on any `missing-label` that `validate_code` finds in them).
- **SHOULD** · Keep help text to the one thing people get wrong. (form-field#short-help)
- **SHOULD** · Write the error as what to do next: 'Use four to eight letters', not 'Invalid'. (form-field#error-says-next-step)
- **SHOULD** · Check the value when someone leaves the field (on blur) or submits, not on every keystroke. (form-field#validate-on-blur)
- **SHOULD NOT** · Wrap `Search` or `RatingInput`, because each is named by its own label and takes no help or error text. (form-field#no-wrap-search-or-rating)
- **SHOULD NOT** · Hide the help text when an error appears, because that's when people need the instruction most. (form-field#no-hide-help-on-error)
- **SHOULD NOT** · Show a field error on a raised panel, because field errors sit on `surface.base`. (form-field#no-error-on-raised-panel)
- **MUST NOT** · Use placeholder text as the label, because it disappears the moment someone types. (form-field#no-placeholder-as-label)
  - Checked by: lint rule `scripts/lib/props-validator.mjs` (`missing-label` in `division-ds check` and `validate_code`: a Select, MultiSelect, QuantityStepper or date or time field with no `label` and no FormField, placeholder or not; an Input or a Textarea is not caught); then a person, with `skills/division-ds/commands/review.md` (the review checklist's "Forms" line, for an Input or a Textarea outside a FormField, whose `label` is required).

## Anatomy

- **Label**: A real label element that points at the control's id. Monospaced, 11px (pixels), uppercase.
- **Required mark**: A signal-orange asterisk that screen readers skip (aria-hidden). Assistive technology, such as screen readers, announces the built-in HTML required attribute instead.
- **Control**: The single child, copied with id, aria-describedby, invalid and required added. aria-describedby is an ARIA (Accessible Rich Internet Applications) attribute that links the control to its help and error text.
- **Help**: Optional. Read out first.
- **Error**: Optional. Read out after the help, with an icon so the error isn't shown by colour alone. It isn't a live region, so it isn't announced the moment it appears.
