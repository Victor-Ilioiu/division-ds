# Input

> A single-line text field. It doesn't label itself. The label, help text, error text and the wiring between them are FormField's job. On its own, Input handles the box, its states and the focus ring (the outline that shows which element the keyboard is on). It also has three optional extras inside its right edge: a password reveal, a character counter and a clear button.

- **Other names:** Text field, Text input
- Atom. Source: `src/components/atoms/input/Input.tsx`
- Rendered docs page: `/components/input`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · One line of text in a form, such as a name, an email or an amount, inside a FormField.
- **SHOULD** · A number with a unit, such as a duration in minutes.
- **SHOULD NOT** · Text that runs over several lines, such as a description. Use [Textarea](textarea.md) instead when the answer can run longer than one line.
- **SHOULD NOT** · Searching the content of the page. Use [Search](search.md) instead when typing finds results on this page, inside a search landmark.

### Similar components

- Use [AiLabel](ai-label.md) instead when the AI wrote a block of text or a value that is not in a form field.
- Use [TimeField](time-field.md) instead when the value is a time of day, such as a pickup slot.
- Use [QuantityStepper](quantity-stepper.md) instead when the value is a whole number between real limits, such as a quantity in a cart.
- Use [Slider](slider.md) instead when the rough position on a range matters more than the exact value.

## Import

```tsx
import { Input, inputVariants } from 'src/components/atoms/input/Input'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- A <FormField> around it. On its own the control has no label. FormField adds the label, the help text and the error, and connects their ids.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `inputSize` | `'sm' \| 'md' \| 'lg'` | `'md'` | Called inputSize because size is already a real HTML attribute on input. |
| `invalid` | `boolean` | `false` | Sets aria-invalid (an ARIA attribute, from Accessible Rich Internet Applications, that tells screen readers the field has an error) and shows the invalid border. It doesn't show any error text. |
| `size` | `number` |  | The browser's own attribute, still available. |
| `revealable` | `boolean` | `false` | On type="password", adds a Show password toggle with aria-pressed. The name stays the same, and the pressed state says whether the password is showing. It goes back to hidden when the form submits. Other types ignore it. |
| `showCount` | `boolean` | `false` | Works with maxLength. It shows 12/80 in mono inside the field and adds it to aria-describedby, the attribute that links extra description to a field. It's merged with any describedby you pass in, which is how FormField keeps its help and error text. It only announces the characters left near the limit (the last tenth, and at least the last three), through a polite live region, an area screen readers read out without interrupting. |
| `clearable` | `boolean` | `false` | Shows a clear button while the field has a value (never when it's disabled or read-only). Clearing fires onChange with an empty value, so a controlled field clears through its own handler. Then it calls onClear, then puts focus back in the input. |
| `onClear` | `() => void` |  | Called after the clear button empties the field. |
| `clearLabel` | `string` | `'Clear'` | The clear button’s name. If the page has more than one, say what it clears: ‘Clear call sign’. |
| `aiValue` | `string` |  | The value an AI proposed. While the field holds exactly this value it shows the AI-filled state: an ai.border edge, a faint ai.wash tint and a sparkle mark that describes the field as Filled by AI. Once the person changes it, the field looks normal again and a Revert to suggestion button puts the value back through onChange (no button on a disabled or read-only field). An invalid field keeps its invalid border. |
| `wrapperClassName` | `string` |  | Classes for the wrapper a field with extras renders. Put width classes here when an extra is on. It does nothing on a bare input. |
| `className` | `string` |  | Merged with the input’s classes. If two clash, the later Tailwind utility wins (Tailwind is the CSS framework this system styles with). |
| `ref` | `Ref<HTMLInputElement>` |  | Passed through to the input element. |
| `...rest` | `Omit<InputHTMLAttributes<HTMLInputElement>, 'aria-invalid' \| 'size'>` |  | Every native input prop except aria-invalid, spread onto the element. aria-invalid is removed from the type, so you can't pass it, instead of being quietly overwritten while the page runs. invalid is the only thing that sets both the attribute and the border. If a caller could set one directly, what you see and what screen readers hear could drift apart. size is declared again above as the native number attribute, because inputSize controls the variant. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `inputSize`

The field height and text step, shared with Button and Select so a row of controls lines up.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | 40px tall with 14px text: the everyday height. | Forms, dialogs and most page content. |
| `sm` | 32px tall with 12px text: the compact height. | Filter bars, toolbars, table rows and other dense layouts. |
| `lg` | 48px tall with 16px text: the prominent height. | A single main task on a sparse page, like a sign-in form or a hero search. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `revealable` | On type="password", adds a Show password toggle inside the field, with aria-pressed saying whether the password is showing. It hides again when the form submits. Other types ignore it. | A password field where people need to check what they typed, like sign-up or a password change. |
| `showCount` | With maxLength, shows a 12/80 counter in mono inside the field and links it through aria-describedby. Screen readers hear the characters left only near the limit. | The field has a length limit people are likely to reach, like a title or a short bio. |
| `clearable` | Adds a clear button inside the field while it has a value, never when disabled or read-only. It empties the field through onChange, calls onClear and returns focus to the input. | A search or filter field that people empty often to start again. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `invalid` (boolean): The value has a problem: sets aria-invalid and shows the invalid border, with no error text of its own. FormField sets it from its error.
- `disabled` (boolean): Turned off: it can not be used, and assistive tech says it is unavailable. Say why in text nearby.
- `readOnly` (boolean): The value can be read, selected and copied but not changed: the text turns secondary and the clear button does not appear.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus into the field, then to its buttons in the order they sit: Revert to suggestion (once you change an AI-filled value), Clear (while there is a value), then Show password. The count and the AI mark are not stops. A disabled field is skipped with its Show password button; a read-only one is still a stop but shows no Clear or Revert button. |
| `Enter` | In the field, the Input adds nothing: in a form the browser may submit it, as from any text field. On a button it presses that button as the key goes down: Clear empties the field and puts focus back in it, Revert to suggestion puts the AI value back and puts focus back in the field, and Show password shows or hides the password with focus staying on the toggle. |
| `Space` | In the field, types a space. On a button it presses that button when the key is released, with the same result as Enter: Clear and Revert to suggestion put focus back in the field, and focus stays on the Show password toggle. |
| `Escape` | The Input adds nothing on Escape, even with clearable, and focus stays in the field. Clearing on Escape is search behaviour, and it lives in the Search molecule. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export const inputVariants = cva( …
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Sizes

```tsx
<label className="flex flex-col gap-1 text-sm">
  Small
  <Input inputSize="sm" placeholder="Call sign" />
</label>
<label className="flex flex-col gap-1 text-sm">
  Medium
  <Input inputSize="md" placeholder="Call sign" />
</label>
<label className="flex flex-col gap-1 text-sm">
  Large
  <Input inputSize="lg" placeholder="Call sign" />
</label>
```

### States

```tsx
<label className="flex flex-col gap-1 text-sm">
  Rest
  <Input placeholder="Call sign" />
</label>
<label className="flex flex-col gap-1 text-sm">
  Hover (try it)
  <Input placeholder="Call sign" />
</label>
<label className="flex flex-col gap-1 text-sm">
  Invalid
  <Input invalid defaultValue="Anvil-3" />
</label>
<label className="flex flex-col gap-1 text-sm">
  Disabled
  <Input disabled defaultValue="Anvil-3" />
</label>
<label className="flex flex-col gap-1 text-sm">
  Read only
  <Input readOnly defaultValue="Anvil-3" />
</label>
```

### Types

```tsx
<label className="flex flex-col gap-1 text-sm">
  Text
  <Input type="text" placeholder="Site name" />
</label>
<label className="flex flex-col gap-1 text-sm">
  Email
  <Input type="email" placeholder="scout@fieldops.example" />
</label>
<label className="flex flex-col gap-1 text-sm">
  Number
  <Input type="number" placeholder="0" className="[font-variant-numeric:tabular-nums]" />
</label>
<label className="flex flex-col gap-1 text-sm">
  Password
  <Input type="password" placeholder="Team radio passphrase" />
</label>
```

### Password reveal

```tsx
<div className="w-full max-w-xs">
  <FormField label="Team radio passphrase">
    <Input type="password" revealable autoComplete="current-password" defaultValue="anvil-north-3" />
  </FormField>
</div>
```

### Character counter

```tsx
<div className="w-full max-w-xs">
  <FormField label="Loadout name" help="Shown on your public profile.">
    <Input maxLength={40} showCount defaultValue="Night recon, woodland" />
  </FormField>
</div>
```

### Clear button

```tsx
<div className="w-full max-w-xs">
  <FormField label="Call sign">
    <Input clearable clearLabel="Clear call sign" defaultValue="Anvil-3" />
  </FormField>
</div>
```

### Filled by AI, with a revert

```tsx
<div className="w-full max-w-xs">
  <FormField label="Call sign" help="Suggested from your last order. Edit it and the revert button appears.">
    <Input aiValue="Anvil-3" defaultValue="Anvil-3" />
  </FormField>
</div>
```

### Labelled the manual way

```tsx
<div className="flex flex-col gap-1 text-sm max-w-xs">
  <label htmlFor="input-docs-callsign">Call sign</label>
  <Input id="input-docs-callsign" aria-describedby="input-docs-callsign-help" />
  <p id="input-docs-callsign-help" className="text-xs text-[var(--color-text-secondary)]">
    Letters, numbers and a hyphen. FormField will set this pattern up for you.
  </p>
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Label every input through `FormField` or a `<label htmlFor>`. (input#label-it)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Forms" line; `division-ds check` does not flag an unlabelled `Input`).
- **MUST** · Pair `invalid` with visible error text that the input points to through `aria-describedby`, so it always says what is wrong. (input#invalid-with-error-text)
- **SHOULD** · Set the right `type` and `autocomplete`, because they do more for usability than any styling here. (input#type-and-autocomplete)
- **SHOULD** · Size the field to the expected input, so a four-digit code does not get a full-width box. (input#size-to-input)
- **SHOULD** · Use `showCount` with `maxLength` instead of building a counter next to the field, so you get the describedby wiring and the near-limit announcement for free. (input#show-count)
- **SHOULD NOT** · Add `clearable` to a search field, because search already has its own clear button and the Escape key. (input#no-clearable-search)
- **SHOULD NOT** · Build your own show-password button next to a `revealable` field, because you end up with two. (input#no-own-reveal-button)
- **SHOULD NOT** · Set `aiValue` on a field the person filled in themselves, because the AI look says the machine wrote it. (input#no-ai-value-on-own-input)
- **MUST NOT** · Wrap a `<label>` around a field with extras, because a wrapping label pulls the clear and reveal buttons into the field's name. (input#no-wrapping-label)
- **MUST NOT** · Use the placeholder as the label, because it disappears the moment someone types. (input#no-placeholder-label)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Forms" line: an input labelled only by its placeholder is not inside a `FormField`).
- **MUST NOT** · Bevel an input, because a cut corner on a 40px box looks like damage and clips the focus ring. (input#no-bevel)
- **MUST NOT** · Disable a field to make it read-only, because `readOnly` keeps it focusable and copyable. (input#no-disabled-for-read-only)

## Anatomy

- **Input**: 40px (pixels) tall by default. The height comes from the control token, not a hand-picked number.
- **Border**: border.control at rest, text.muted on hover and hostile.text when invalid. A control's edge tells you something, it isn't decoration, so it doesn't use a hairline token.
- **Focus ring**: Drawn on the input itself. Form controls aren't bevelled (given a cut corner), so nothing clips it.
- **Adornments**: Optional extras inside the right edge, in this order: the AI mark or its revert button, the count in mono (a fixed-width typeface), the clear button and the reveal toggle. Turning on any of them wraps the input in a relative box (wrapperClassName styles it) and sizes the right padding to fit them, so text never runs underneath. With none on, the input is bare, with no wrapper.
- **Placeholder**: text.placeholder, with contrast measured against the control fill it sits on, not the page. It's never a stand-in for a label.
