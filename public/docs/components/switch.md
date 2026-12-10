# Switch

> An on/off control that acts right away. The thumb's position shows the state, so the meaning still comes through with colour turned off. It takes effect the moment it's flipped.

- **Other names:** Toggle, Toggle switch
- Atom. Source: `src/components/atoms/switch/Switch.tsx`
- Rendered docs page: `/components/switch`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · An on-or-off setting that takes effect the moment it is flipped, such as turning notifications on.
- **SHOULD NOT** · A choice in a form that waits for Save. Use [Checkbox](checkbox.md) instead when the choice applies only when the form is saved.

## Import

```tsx
import { Switch } from 'src/components/atoms/switch/Switch'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- Its own label. A Switch isn't a FormField child (FormField takes Input, Textarea, Select or QuantityStepper). Give it an id and put a <label htmlFor> beside it.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` |  | The checked state, when your code controls it. |
| `defaultChecked` | `boolean` |  | The starting state, when the switch manages itself. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Fires the moment it's flipped. |
| `disabled` | `boolean` |  | Takes it out of the tab order and blocks toggling. |
| `required` | `boolean` |  | The browser's own form validation. |
| `name` | `string` |  | The browser's own form field name. |
| `value` | `string` |  | The browser's own form field value. |
| `id` | `string` |  | Pair it with a real label through htmlFor. |
| `className` | `string` |  | Merged with the control's classes. Later Tailwind utilities (the small styling classes this system uses) win. |
| `ref` | `Ref<HTMLButtonElement>` |  | Forwarded to the root button from Radix, the open-source library this switch is built on. |
| `...rest` | `ButtonHTMLAttributes<HTMLButtonElement>` |  | Every other Radix Switch.Root prop, which means every native button attribute, spread onto the root button. For example aria-describedby, or aria-label when no label element points at it. aria-* attributes are ARIA (Accessible Rich Internet Applications) settings that give screen readers extra information. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `checked` (boolean): On: the thumb sits at the right end, in the signal indicator colour, inside a signal border. Off, it sits at the left in primary text colour. Position says which; colour only supports it.
- `disabled` (boolean): Turned off: out of the tab order, it stops toggling and fades to half opacity. Say why in text nearby.
- `required` (boolean): The form can not be sent without a value: sets aria-required, so a screen reader says so.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the switch in page order, and the focus ring appears around the track. A disabled switch is skipped. |
| `Space` | Flips the switch when the key is released, off to on or on to off, and calls onCheckedChange with the new state. Focus stays on the switch. |
| `Enter` | Flips the switch as the key goes down, with the same result as Space; focus stays on the switch. Radix allows this on a switch, though not on a checkbox. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Off and on

```tsx
<div className="flex items-center gap-3">
  <Switch id="state-off" />
  <label htmlFor="state-off">Off</label>
</div>
<div className="flex items-center gap-3">
  <Switch id="state-on" defaultChecked />
  <label htmlFor="state-on">On</label>
</div>
```

### Live

```tsx
function LiveExample() {
  const [on, setOn] = useState(false)
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-3">
        <Switch id="live-beacon" checked={on} onCheckedChange={setOn} />
        <label htmlFor="live-beacon">Field beacon</label>
      </div>
      <p className="text-sm text-[var(--color-text-secondary)]">
        {on ? 'Broadcasting position.' : 'Beacon is off.'}
      </p>
    </div>
  )
}

<LiveExample />
```

### Disabled

```tsx
<div className="flex items-center gap-3">
  <Switch id="state-disabled-off" disabled />
  <label htmlFor="state-disabled-off">Disabled, off</label>
</div>
<div className="flex items-center gap-3">
  <Switch id="state-disabled-on" disabled defaultChecked />
  <label htmlFor="state-disabled-on">Disabled, on</label>
</div>
```

### A settings row

```tsx
<div className="flex w-full items-start justify-between gap-4">
  <div>
    <label htmlFor="settings-offline-maps" className="font-medium">
      Offline maps
    </label>
    <p className="text-sm text-[var(--color-text-secondary)]">
      Download the current route area before you lose signal.
    </p>
  </div>
  <Switch id="settings-offline-maps" defaultChecked />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Give `Switch`, `Checkbox` and `Radio` an `id` and a `<label htmlFor>`, because they are not `FormField` children. (division-ds#label-toggles)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Forms" line).
- **SHOULD** · Use it only when flipping it takes effect right away, and a `Checkbox` in a form that needs a Save. (switch#immediate-effect-only)
- **SHOULD** · Label it with the thing being switched, not with ‘on’ or ‘off’. (switch#label-the-setting)
- **SHOULD** · Show the result of the switch near it when the effect is not visible. (switch#show-the-result)
- **SHOULD NOT** · Put ‘on’ or ‘off’ text inside the track, because the position already says it and the text will not fit at 24px. (switch#no-text-in-track)
- **SHOULD NOT** · Make the thumb take longer than `--duration-base` to arrive, because a slow switch feels broken (the settle after it arrives only changes its shape, and ends within `--duration-slow`). (switch#no-slow-thumb)
- **SHOULD NOT** · Use the squash on anything that is not a small physical object under the user's finger, because on a panel or a page it looks like a wobble. (switch#no-squash-elsewhere)
- **SHOULD NOT** · Add a rebound to the thumb, because it gives once against the edge and stops, and a switch that keeps moving after the state has landed looks unsure. (switch#no-thumb-rebound)
  - Checked by: test `e2e/switch.spec.ts` (on the Switch page, "flipped, the body gives once against the far edge and does not bounce" fails when the thumb grows past its own width after the squash; a rebound added on a screen is not caught).
- **SHOULD NOT** · Fill the track with the accent when it's on, because thumb and track changing colour together, mid-flight, is what made the flip look like a twitch. (switch#no-accent-track-fill)
  - Checked by: test `e2e/switch.spec.ts` (on the Switch page, in both themes: "the track does not change fill" fails when the on track takes another fill; a fill added by a screen's `className` is not caught).

### Example: division-ds#label-toggles

MUST · Give `Switch`, `Checkbox` and `Radio` an `id` and a `<label htmlFor>`, because they are not `FormField` children.

Wrong:

```tsx
<FormField label="Email notifications">
  <Switch />
</FormField>
```

Right:

```tsx
<div className="flex items-center gap-3">
  <Switch id="notify" checked={on} onCheckedChange={setOn} />
  <label htmlFor="notify">Email notifications</label>
</div>
```

## Anatomy

- **Root**: role=switch, which tells screen readers (software that reads the page aloud) what it is. A 44×24 track.
- **Thumb**: A 16px (pixel) square, 3px from the track edge in both states, travelling 22px. Its position is the state signal. It's text.primary when off and accent.signal.indicator when on. Held down, it stretches 4px away from the edge it rests on: to the right when off, to the left when on, so it never leaves the track. Flipped, it speeds up across the track, gets a little longer in flight and a little shorter against the far edge, then goes back to its own shape. One give, no bounce.
- **Track fill**: The control fill, on and off. When it's on, only the border turns to accent.signal.indicator. The track doesn't fill with the accent, so the thumb is the one thing that changes colour during a flip.
