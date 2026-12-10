# QuantityStepper

> A whole number between a lowest and a highest value, with a button on each side. It follows the spinbutton pattern (the standard recipe for a number you nudge up and down), so the keyboard can do everything from inside the field.

- **Other names:** Number stepper, Spin button
- Molecule. Source: `src/components/molecules/quantity-stepper/QuantityStepper.tsx`
- Rendered docs page: `/components/quantity-stepper`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A whole number between real limits, such as a quantity in a cart.
- **SHOULD NOT** · A value that is not a whole number. Use [Input](input.md) instead when the value has decimals or a unit, or no real limits.
- **SHOULD NOT** · A range of hundreds. Use [Slider](slider.md) instead when the range is wide and the rough position matters.

## Import

```tsx
import { QuantityStepper, clampQuantity, gridMax } from 'src/components/molecules/quantity-stepper/QuantityStepper'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Names the field and both buttons ("Decrease Speed loader quantity"). Leave it out inside a FormField, which sets it from its own label. Outside one it is required, and `division-ds check` flags a missing one. |
| `value` | `number` |  | Controlled value (your page holds it). |
| `defaultValue` | `number` | `min` | Starting value when the component holds the value itself (uncontrolled). |
| `onValueChange` | `(value: number) => void` |  | Fires with the final value, pulled inside the limits: after a button click, an arrow key, Home/End, or when typing is finished by leaving the field or pressing Enter. |
| `min` | `number` | `0` | Lowest allowed value. |
| `max` | `number` | `99` | Highest allowed value. |
| `step` | `number` | `1` | The size of each step the value snaps to, counted from min. |
| `disabled` | `boolean` | `false` | Disables the field and both buttons. |
| `inputSize` | `'sm' \| 'md'` | `'md'` | Size of the field and buttons. |
| `className` | `string` |  | Combined with the root classes. Where Tailwind utility classes clash, the later one wins. |
| `ref` | `Ref<HTMLInputElement>` |  | Passed through to the field. |
| `id` | `string` |  | The field's id, so a FormField's label and error text can point at it. FormField sets it. |
| `aria-describedby` | `string` |  | The ids of the help and error text, set on the field so screen readers read them out. FormField sets it. |
| `invalid` | `boolean` |  | Marks the field as invalid: aria-invalid and the invalid border. FormField sets it when there is an error. |
| `required` | `boolean` |  | Marks the field as required. FormField sets it. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `inputSize`

The height of the field and both buttons, the same steps as Input, so it lines up with other controls in a row.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | 40px tall with 14px text: the everyday height. | Forms, dialogs and most page content. |
| `sm` | 32px tall with 12px text: the compact height. | Filter bars, toolbars, table rows and other dense layouts. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `disabled` (boolean): Turned off: the field and both buttons can not be used. Say why in text nearby.
- `invalid` (boolean): The value has a problem: sets aria-invalid and shows the invalid border. FormField sets it from its error.
- `required` (boolean): The form can not be sent without a value: sets aria-required, so a screen reader says so.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the number field, the only stop: the Decrease and Increase buttons are skipped, since the field's own keys do what they do. Leaving the field confirms what you typed, snapped to the step and kept between min and max. A disabled stepper is skipped. |
| `ArrowUp` | Adds one step to the number, starting from what is typed if you are typing, and stops at the largest value the step can reach under max. Focus stays in the field. |
| `ArrowDown` | Takes one step off the number, starting from what is typed if you are typing, and stops at min. Focus stays in the field. |
| `PageUp` | Adds ten steps at once, stopping at the largest value the step can reach under max. Focus stays in the field. |
| `PageDown` | Takes ten steps off at once, stopping at min. Focus stays in the field. |
| `Home` | Sets the number to min. Focus stays in the field. |
| `End` | Sets the number to the largest value the step can reach at or under max (with min 0, max 99 and step 5, that is 95). Focus stays in the field. |
| `Enter` | Confirms the number you typed, snapped to the step and kept between min and max. Focus stays in the field. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
/** The step grid's own last rung at or below `max` -- the real upper bound the control can reach.
 *  `max` itself may not be a step away from `min` (min 0, max 99, step 5: the grid is 0, 5, ...,
 *  95, and 99 is never a rung on it), so this is what `aria-valuemax`, the Increase button's
 *  disabled state, the focus-on-bound check and End all need instead of `max` directly -- a control
 *  that can never reach the value it announces as its maximum is worse than one that announces a
 *  lower, reachable one. */
export function gridMax(min: number, max: number, step = 1): number
```

```ts
/**
 * Pure. Parses, snaps to the step grid measured from min, then clamps into `[min, gridMax(min,
 * max, step)]`. Unparseable input returns `min`.
 *
 * `min > max` is the caller's error, not this function's to reject: the formula has no branch that
 * assumes `min <= max`, so it still returns a number rather than throwing -- just not a meaningful
 * one for an inverted range. Callers are expected to pass a sane range.
 */
export function clampQuantity(raw: string | number, min: number, max: number, step = 1): number
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Default

```tsx
<QuantityStepper label="Speed loader quantity" defaultValue={1} />
```

### Bounded: with a lowest and a highest allowed number

```tsx
<div className="flex flex-col gap-2">
  <QuantityStepper label="Bump helmet quantity" defaultValue={1} min={1} max={4} />
  <span className="font-mono text-xs text-[var(--color-text-secondary)]">Only four left</span>
</div>
```

### Stepping by five

```tsx
<QuantityStepper label="BB bottle quantity" defaultValue={5} min={0} max={50} step={5} />
```

### In a cart line

```tsx
function CartLine() {
  const price = 38
  const [qty, setQty] = useState(2)
  return (
    <div className="flex items-center gap-4 w-full">
      <span className="flex-1 font-body text-sm text-[var(--color-text-primary)]">Speed loader</span>
      <QuantityStepper
        label="Speed loader quantity"
        defaultValue={2}
        min={1}
        max={9}
        onValueChange={setQty}
      />
      <span className="w-16 text-right font-display font-semibold tabular-nums text-[var(--color-text-primary)]">
        €{price * qty}
      </span>
    </div>
  )
}

<CartLine />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Set a real maximum, like the stock level or an order limit, not an arbitrary 99. (quantity-stepper#real-max)
- **SHOULD** · Name the field after the item, such as ‘Speed loader quantity’. (quantity-stepper#name-after-item)
- **SHOULD** · Show the line total beside it, updating as the value changes. (quantity-stepper#line-total)
- **SHOULD NOT** · Use it for values that are not whole numbers, which belong in an `Input`. (quantity-stepper#no-fractions)
- **SHOULD NOT** · Use it for a range of hundreds, which is a `Slider` or an `Input`. (quantity-stepper#no-large-ranges)
- **MUST NOT** · Pull the value back inside the limits while someone is still typing. (quantity-stepper#no-clamp-while-typing)

## Anatomy

- **Field**: Has role=spinbutton, plus its value and limits, so screen readers know what it is. It's a text field that brings up a number keypad on phones, not the browser's own number input.
- **Decrease / Increase**: Secondary IconButtons named after the field. As the pattern says, Tab skips them. They're disabled at the lowest and highest value.
