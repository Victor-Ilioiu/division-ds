# SegmentedControl

> Two to five options in one framed row, with one selected. It changes what's on screen in place. Under the hood it's a radio group: Tab stops on it once, the arrow keys move and select, and the selected option takes the neutral selected look: a selected surface, primary text and a 2px signal underline.

- **Other names:** Segmented button
- Molecule. Source: `src/components/molecules/segmented-control/SegmentedControl.tsx`
- Rendered docs page: `/components/segmented-control`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Switching the view of the same content in place, such as Board or Table, or 24 h or 7 d.
- **SHOULD NOT** · Panels of different content. Use [Tabs](tabs.md) instead when each option shows different content, not another view of the same.
- **SHOULD NOT** · A choice in a form. Use [Radio](radio.md) instead when the choice is an answer the form saves.

## Import

```tsx
import { SegmentedControl } from 'src/components/molecules/segmented-control/SegmentedControl'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. Names the group: "View", "Range". |
| `options` | `readonly SegmentedControlOption[]` |  | Required. Two to five. |
| `value` | `string` |  | Required. The selected option. |
| `onValueChange` | `(value: string) => void` |  | Required. Called with the new value. |
| `size` | `'sm' \| 'md'` | `'md'` | The same height as Button's sm or md. |
| `className` | `string` |  | Added to the group. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the group. |
| `value (SegmentedControlOption)` | `string` |  | Required. What onValueChange receives. |
| `label (SegmentedControlOption)` | `string` |  | Required. Always shown. |
| `icon (SegmentedControlOption)` | `ReactNode` |  | A lucide icon before the label, aria-hidden so screen readers skip it. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `size`

The option height, Button’s sm or md, so the control sits level with the buttons beside it. The labels are 12px uppercase mono at both sizes.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | 40px tall options with 16px icons: the everyday height. | Most places, beside md buttons or on its own above the content it switches. |
| `sm` | 32px tall options with 14px icons and tighter padding: the compact height. | A busy toolbar or filter bar, beside sm buttons. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves into the group as one stop, landing on the selected option; the next Tab leaves the group. The other options are reached with the arrow keys. |
| `Shift+Tab` | Leaves the group in one step, back to the control before it, from whichever option has focus. |
| `ArrowLeft` | Moves focus to the previous option and selects it in the same keypress, so onValueChange runs. From the first option it wraps to the last. |
| `ArrowRight` | Moves focus to the next option and selects it in the same keypress, so onValueChange runs. From the last option it wraps to the first. |
| `ArrowUp` | The same as ArrowLeft: focus moves to the previous option and selects it, wrapping from the first to the last. |
| `ArrowDown` | The same as ArrowRight: focus moves to the next option and selects it, wrapping from the last to the first. |
| `Home` | Moves focus to the first option without selecting it; press Space to select it. |
| `End` | Moves focus to the last option without selecting it; press Space to select it. |
| `Space` | Selects the option that has focus, if it isn't selected already. Focus stays on it. |
| `Enter` | Does nothing on an option, as in any radio group: select with Space or the arrow keys. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type SegmentedControlOption = {
  value: string
  /** Always shown. The icon, if any, sits before it. */
  label: string
  /** A lucide icon, aria-hidden: the label names the option. */
  icon?: ReactNode
}
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### A time range

```tsx
const RANGES = [
  { value: '1h', label: '1 h' },
  { value: '24h', label: '24 h' },
  { value: '7d', label: '7 d' },
  { value: '30d', label: '30 d' },
]

function RangeExample() {
  const [range, setRange] = useState('24h')
  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl label="Range" options={RANGES} value={range} onValueChange={setRange} />
      <p className="font-body text-sm text-[var(--color-text-secondary)]">Showing the last {RANGES.find(option => option.value === range)?.label}.</p>
    </div>
  )
}

<RangeExample />
```

### Small, with icons, lined up with a small Button

```tsx
function ToolbarExample() {
  const [view, setView] = useState('board')
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SegmentedControl
        label="View"
        size="sm"
        options={[
          { value: 'board', label: 'Board', icon: <Columns3 /> },
          { value: 'table', label: 'Table', icon: <Table /> },
        ]}
        value={view}
        onValueChange={setView}
      />
      <Button size="sm" variant="secondary">
        Export
      </Button>
    </div>
  )
}

<ToolbarExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Use it where the change happens straight away and can be undone, such as the view, a time range or a unit. (segmented-control#instant-undoable-changes)
- **SHOULD** · Keep labels to a word or two, because they are set in uppercase monospace. (segmented-control#short-labels)
- **SHOULD** · Match the `size` to the buttons beside it, `sm` in a busy toolbar and `md` otherwise. (segmented-control#match-button-size)
- **SHOULD NOT** · Use it for panels of different content, because that is `Tabs`, which links each tab to its panel. (segmented-control#no-content-panels)
- **SHOULD NOT** · Use it for a choice that is sent with a form, because that is a `RadioGroup` inside the form. (segmented-control#no-form-choices)
- **MUST NOT** · Drop an option's label, because every option keeps its words, even with an icon. (segmented-control#no-icon-only-options)
  - Checked by: the type checker, on `src/components/molecules/segmented-control/SegmentedControl.tsx` (TypeScript rejects an option with no `label`; an empty string still compiles).

## Anatomy

- **Group**: A radiogroup named by label, framed with the control hairline. It scrolls sideways if it's too wide.
- **Option**: A radio with a monospace label and an optional icon, the same height as a Button at sm or md.
- **Selected option**: The neutral selected surface with primary text in semibold, and a 2px signal underline. Its focus ring is the default one.
