# SegmentedMeter

> A row of small squares for a count out of a small total: filled, empty, or struck through for a step that does not apply. It reads at a glance where a bar would need a number beside it.

- Atom. Source: `src/components/atoms/segmented-meter/SegmentedMeter.tsx`
- Rendered docs page: `/components/segmented-meter`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A small count out of a small total where each unit matters, such as 3 of 5 checks passed.
- **SHOULD NOT** · A percentage or a large total. Use [Progress](progress.md) instead when the total is large or the value is a percentage.

## Import

```tsx
import { SegmentedMeter } from 'src/components/atoms/segmented-meter/SegmentedMeter'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` |  | Required. How many squares are filled. Clamped to 0 to max. |
| `max` | `number` |  | Required. How many squares there are. Keep it to about 12; past that, use Progress. |
| `none` | `number` | `0` | Squares after the filled ones that are struck through, for steps that do not apply. |
| `tone` | `'signal' \| CategoryColor` | `'signal'` | The fill. signal is the accent; the rest are the category fills. |
| `label` | `string` |  | Required. The accessible name, for example "Checks passed". |
| `valueText` | `string` |  | What a screen reader says for the value. Defaults to "{value} of {max}". |
| `className` | `string` |  | Merged with the component's classes. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the meter div. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` |  | Every native attribute, passed onto the meter div. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `tone`

The fill of the filled squares: the signal accent, or one of the ten category fills. Empty and struck squares stay a muted outline whatever the tone.

| Value | Meaning | Use when |
|---|---|---|
| `signal` (default) | The orange signal fill, the accent. | The one meter on a screen that asks for action. |
| `gray` | A category hue with no status meaning, and the quietest of the ten. | The meter belongs to a catch-all group, or to a group that is gray elsewhere on the screen. |
| `brown` | A category hue with no status meaning. | The meter belongs to a group, like a project or a topic, that is brown elsewhere on the screen. |
| `orange` | A category hue with no status meaning: orange here is not the brand signal. | The meter belongs to a group, like a project or a topic, that is orange elsewhere on the screen. |
| `yellow` | A category hue with no status meaning: yellow here is not a warning. | The meter belongs to a group, like a project or a topic, that is yellow elsewhere on the screen. |
| `green` | A category hue with no status meaning: green here is not a success. | The meter belongs to a group, like a project or a topic, that is green elsewhere on the screen. |
| `teal` | A category hue with no status meaning. | The meter belongs to a group, like a project or a topic, that is teal elsewhere on the screen. |
| `blue` | A category hue with no status meaning: blue here is not information or progress. | The meter belongs to a group, like a project or a topic, that is blue elsewhere on the screen. |
| `purple` | A category hue with no status meaning. | The meter belongs to a group, like a project or a topic, that is purple elsewhere on the screen. |
| `pink` | A category hue with no status meaning. | The meter belongs to a group, like a project or a topic, that is pink elsewhere on the screen. |
| `red` | A category hue with no status meaning: red here is not an error. | The meter belongs to a group, like a project or a topic, that is red elsewhere on the screen. |

## Keyboard

Takes no keyboard input. Not focusable: a read-only count, read in place with the label beside it.

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type SegmentedMeterTone =
  | 'signal' | 'gray' | 'brown' | 'orange' | 'yellow' | 'green' | 'teal' | 'blue' | 'purple' | 'pink' | 'red'
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Checks passed, in the accent

```tsx
<SegmentedMeter label="Checks passed" value={3} max={5} />
<span className="font-data text-sm text-[var(--color-text-secondary)]">3/5</span>
```

### Struck squares: steps that do not apply

```tsx
<SegmentedMeter label="Release steps" value={2} max={6} none={2} valueText="2 of 6 done, 2 not needed" tone="teal" />
```

### Category tones

```tsx
<SegmentedMeter label="Blue" value={4} max={8} tone="blue" />
<SegmentedMeter label="Green" value={6} max={8} tone="green" />
<SegmentedMeter label="Purple" value={2} max={8} tone="purple" />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Put the number in words nearby, or in `valueText`, so the meter is never the only place the value lives. (segmented-meter#value-in-words)
- **SHOULD** · Use `tone="signal"` for the one meter on a screen that asks for action, and a category fill otherwise. (segmented-meter#signal-for-action)
- **SHOULD NOT** · Use more than about 12 squares, because they stop being countable. (segmented-meter#no-more-than-12-squares)
- **SHOULD NOT** · Use struck squares for failed steps, because they mean "does not apply" and a failure is a status with a word. (segmented-meter#no-struck-for-failed)

## Anatomy

- **Meter**: A div with role="meter", named by label, with its value spoken as valueText.
- **Filled squares**: Painted in the tone: accent.signal.fill, or a category fill.
- **Empty squares**: A one-pixel text.muted outline, which passes the 3:1 graphic floor on every surface.
- **Struck squares**: An empty square with a diagonal line: a step that does not apply.
