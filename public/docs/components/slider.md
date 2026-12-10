# Slider

> A value or a range picked on a track. Each thumb (the handle you drag) gets its own name. If a range slider shared one name, a screen-reader user (someone using software that reads the page aloud) would get two controls called the same thing.

- **Other names:** Range slider
- Atom. Source: `src/components/atoms/slider/Slider.tsx`
- Rendered docs page: `/components/slider`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A value or a range on a track, where the rough position matters and the value is shown.
- **SHOULD NOT** · A precise value with no other way to enter it. Use [Input](input.md) instead when the exact value matters, so the person types it.

### Similar components

- Use [QuantityStepper](quantity-stepper.md) instead when the value is a small whole number, stepped one at a time between real limits.

## Import

```tsx
import { Slider } from 'src/components/atoms/slider/Slider'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. Applied to each thumb. A single thumb gets it as-is, and a range adds "minimum" / "maximum" to the end. |
| `value` | `number[]` |  | The value(s), when you control them from outside. One number makes a single slider; two make a range. |
| `defaultValue` | `number[]` |  | The starting value(s), when the slider manages them itself (uncontrolled). |
| `onValueChange` | `(value: number[]) => void` |  | Fires as the thumb moves. |
| `min` | `number` | `0` | The lowest value. |
| `max` | `number` | `100` | The highest value. |
| `step` | `number` | `1` | The increment for both snapping while dragging and the arrow keys. |
| `disabled` | `boolean` |  | Takes it out of the tab order and blocks input. |
| `formatValue` | `(value: number) => string` |  | One function feeds both the readout and aria-valuetext (the ARIA, or Accessible Rich Internet Applications, attribute a screen reader speaks as the value). So the spoken value and the printed one can’t drift apart, whether the slider is controlled or not. |
| `showValue` | `boolean` | `false` | Shows the current value(s) as a readout. |
| `className` | `string` |  | Merged with the outer wrapper's classes. Later Tailwind utilities (Tailwind is the CSS framework the system uses) win. |
| `ref` | `Ref<HTMLSpanElement>` |  | Passed through to the Radix Slider root. Radix is the library of accessible building blocks this sits on. |
| `...rest` | `Omit<Slider.Root props, 'aria-label' \| 'aria-labelledby' \| 'children'>` |  | Every Radix Slider.Root prop except those three, spread onto the root. aria-label and aria-labelledby are left out because the accessible name lives on each thumb, where label puts it. One on the root would do nothing at all, not override anything. children is typed away because this component draws its own Track/Range/Thumbs, and a children prop would be thrown away without any warning. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `showValue` | Adds the current value as a 24px readout across from the label, formatted by formatValue. A range shows both ends, joined by a dash. | The exact number matters to the choice, like a price limit or a volume level, and there is no field beside the slider that shows it. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `disabled` (boolean): Turned off: out of the tab order, the thumbs can not move and the slider fades to half opacity. Say why in text nearby.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the thumb. A range has two thumbs and two stops, the minimum one first, then the maximum. A disabled slider is skipped. |
| `ArrowRight` | Raises the focused thumb by one step (step, 1 by default); with Shift held, by ten steps. Focus stays on the thumb. In a right-to-left layout, or with inverted, it lowers the value instead. In a range, a thumb moved past the other takes its place, and focus follows the value to that thumb. |
| `ArrowUp` | Raises the focused thumb by one step, the same as ArrowRight in a left-to-right layout; with Shift held, by ten steps. Focus stays on the thumb. |
| `ArrowLeft` | Lowers the focused thumb by one step; with Shift held, by ten steps. Focus stays on the thumb. In a right-to-left layout, or with inverted, it raises the value instead. |
| `ArrowDown` | Lowers the focused thumb by one step, the same as ArrowLeft in a left-to-right layout; with Shift held, by ten steps. Focus stays on the thumb. |
| `PageUp` | Raises the focused thumb by ten steps, clamped at max. Focus stays on the thumb. |
| `PageDown` | Lowers the focused thumb by ten steps, clamped at min. Focus stays on the thumb. |
| `Home` | Sets the lowest thumb to min (0 by default). On a single slider that is the only thumb; in a range, focus moves to the lowest thumb when its value changes. |
| `End` | Sets the highest thumb to max (100 by default). On a single slider that is the only thumb; in a range, focus moves to the highest thumb when its value changes. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Single value

```tsx
function SingleValueLive() {
  const [weight, setWeight] = useState([8])
  return (
    <div className="w-full max-w-sm">
      <Slider
        label="Kit weight"
        value={weight}
        onValueChange={setWeight}
        max={20}
        formatValue={v => `${v} kg`}
        showValue
      />
    </div>
  )
}

<SingleValueLive />
```

### Range

```tsx
<div className="w-full max-w-sm">
  <Slider label="Weight range" defaultValue={[4, 12]} max={20} />
</div>
```

### Stepped

```tsx
<div className="w-full max-w-sm">
  <Slider label="BB bottles" defaultValue={[5]} max={20} step={5} />
</div>
```

### Disabled

```tsx
<div className="w-full max-w-sm">
  <Slider label="Locked ration" defaultValue={[8]} max={20} disabled />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Use `formatValue` whenever the number has a unit. (slider#format-value-for-units)
- **SHOULD** · Show the value, because a slider with no readout asks people to guess. (slider#show-the-value)
- **SHOULD** · Put a number input beside it when the exact value matters, so a slider is never the only way to enter a precise value that is required. (slider#number-input-for-exact)
- **MUST NOT** · Shrink the thumb below 24×24 of hit area. (slider#no-small-thumb)
- **MUST NOT** · Rely on dragging alone, because every slider here works fully from the keyboard, and it has to stay that way. (slider#no-drag-only)
  - Checked by: test `src/components/atoms/slider/Slider.test.tsx` ("moves by step with the arrow keys" fails when the thumb cannot be reached by Tab or moved with an arrow key; Home, End and Page keys are not asserted).

## Anatomy

- **Label and readout**: An 11px (pixel) mono label, in a monospaced font, and a 24px Oxanium readout with tabular figures, digits that all take the same width. Unlike Progress, there are no dimmed leading zeros. min and max belong to the caller and formatValue can return anything, so a fixed digit width would be one the value doesn’t actually have.
- **Track**: 4px tall, sunken, no border.
- **Range**: The filled span, in accent.signal.indicator.
- **Thumb**: A 20px square inside a 24px hit area, the region that responds to a click or tap. There’s one per value.
