# Progress

> A progress bar that's either determinate (it knows how far along the task is) or indeterminate (it doesn't). The readout is real text in the DOM (the Document Object Model, the live page structure the browser builds) from the very first render. That's motion token M3's rule, and it means a screen reader, the software that reads the page aloud for blind and low-vision people, never hears a number roll.

- **Other names:** Progress bar, Loading bar
- Atom. Source: `src/components/atoms/progress/Progress.tsx`
- Rendered docs page: `/components/progress`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · How far a measurable task has got, such as an upload or an import.
- **SHOULD** · How much of a limit is used, with `allowOverMax` so a budget at 112% reads as over.
- **SHOULD NOT** · A wait with no measurable work. Use [Spinner](spinner.md) instead when there is nothing to measure and the wait is short.

### Similar components

- Use [LoadingAnimation](loading-animation.md) instead when the wait takes over a whole panel or page and has no known end.
- Use [Skeleton](skeleton.md) instead when content is loading into a layout that is already known.
- Use [ScoreRing](score-ring.md) instead when the number is a score from 0 to 100 read against good and bad bands.
- Use [SegmentedMeter](segmented-meter.md) instead when the total is small, such as 3 of 5, and each unit matters.
- Use [MeterRow](meter-row.md) instead when several values are ranked against one max.

## Import

```tsx
import { Progress } from 'src/components/atoms/progress/Progress'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. The bar’s accessible name. |
| `value` | `number \| null` |  | null means indeterminate. The value is clamped to [0, max], so an out-of-range value shows as complete instead of overflowing the track. Set allowOverMax to show a value above max as it is. |
| `max` | `number` | `100` | The value at which the bar is complete. |
| `showValue` | `boolean` | `false` | Shows the percentage (or "In progress") as a readout. |
| `tone` | `'signal' \| 'ok' \| 'warning' \| 'hostile'` | `'signal'` | The fill colour. signal paints accent.signal.indicator to match Slider. On the track in light theme that’s a 2.80:1 contrast ratio, below the 3:1 a bar needs when it’s the only sign of progress. So set showValue there. |
| `allowOverMax` | `boolean` | `false` | Shows a value above max as it is instead of clamping it, for a budget at 112%. The track rescales to span the value, a marker shows where max sits, the part past it paints hostile, and the readout shows the real value (112%) in hostile. aria-valuenow is the real value, and aria-valuetext reads "112%, 12% over". |
| `shape` | `'bar' \| 'ring'` | `'bar'` | ring draws a circular indicator with the readout in its centre and the label beneath, for a countdown or session timer. It takes the same value and max, It is not a live region, so a ticking timer stays quiet; announce milestones from your own status message. allowOverMax does not apply to it: the value is clamped. |
| `className` | `string` |  | Merged with the outer wrapper’s classes. Later Tailwind utilities (Tailwind is the CSS framework the system is styled with) win. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the Radix Progress root, which is the bar itself. Radix is the library of accessible building blocks this component sits on. |
| `...rest` | `Omit<HTMLAttributes<HTMLDivElement>, 'children'>` |  | Every native div prop except children, spread onto the outer wrapper, so a molecule can attach a data-testid there. children is typed away because this component draws its own label row and track, and a children prop would be thrown away without any warning. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `shape`

Whether progress fills a straight track or a circle. Both take the same value and max.

| Value | Meaning | Use when |
|---|---|---|
| `bar` (default) | A 6px sunken track that fills left to right, with the label and readout in a row above it. | Most progress: an upload, a setup step, a budget against its limit. |
| `ring` | A 96px circle that fills clockwise, with the readout in its centre and the label beneath. allowOverMax does not apply: the value is clamped. | A countdown or a session timer that stands on its own. |

### `tone`

The fill colour. Say what it means in text too: the colour alone does not.

| Value | Meaning | Use when |
|---|---|---|
| `signal` (default) | The orange signal indicator, matching Slider. On the light track it is below the 3:1 a bar needs on its own, so set showValue. | Ordinary progress with no status to report, like an upload or a sync. |
| `ok` | Done or healthy: paid, delivered, passing, connected. | A task finished, or a system is working as it should. |
| `warning` | Degraded or needs attention, while still working: payment due soon, slow sync, low stock. | Someone should look soon, and nothing has failed yet. |
| `hostile` | Failed or destructive: a declined payment, a failed deploy, a delete that cannot be undone. | Something broke or was refused, or the action destroys data. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `showValue` | Adds the percentage as a large readout with tabular figures, or "In progress" when the value is null. | The number itself is useful to the reader, and always with the signal tone in the light theme. |
| `allowOverMax` | Shows a value above max as it is instead of clamping it: the track rescales, a marker shows where max sits, the part past it and the readout turn hostile, and a screen reader hears "112%, 12% over". | The bar shows spend or use against a limit, so an overspend reads as over and not as exactly 100%. |

## Keyboard

Takes no keyboard input. Not focusable: a read-only bar whose value screen readers reach by reading, not by Tab.

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Determinate

```tsx
<div className="w-full max-w-sm">
  <Progress label="Uploading manifest" value={40} />
</div>
```

### With a readout

```tsx
<div className="w-full max-w-sm">
  <Progress label="Uploading manifest" value={65} showValue />
</div>
```

### Custom max

```tsx
<div className="w-full max-w-sm">
  <Progress label="Packing crates" value={3} max={12} showValue />
</div>
```

### Indeterminate

```tsx
<div className="w-full max-w-sm">
  <Progress label="Syncing manifest" value={null} showValue />
</div>
```

### Tones

```tsx
<div className="flex flex-col gap-4 w-full max-w-sm">
  <Progress label="Signal supply run" value={40} tone="signal" showValue />
  <Progress label="BB reserves" value={82} tone="ok" showValue />
  <Progress label="Gas reserves" value={22} tone="warning" showValue />
  <Progress label="Battery reserves" value={6} tone="hostile" showValue />
</div>
```

### Over the limit

```tsx
<div className="flex flex-col gap-4 w-full max-w-sm">
  <Progress label="Groceries" value={64} tone="ok" allowOverMax showValue />
  <Progress label="Eating out" value={112} tone="ok" allowOverMax showValue />
</div>
```

### Ring

```tsx
<div className="flex gap-6">
  <Progress shape="ring" label="Focus session" value={18} max={25} showValue />
  <Progress shape="ring" label="Break" value={2} max={5} tone="ok" showValue />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Pair every status colour with a word, because colour alone is not a status. (division-ds#status-with-word)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Status" line).
- **SHOULD** · Name what is progressing, not the act of progressing. (progress#name-what-progresses)
- **SHOULD** · Use `showValue` whenever the number itself is useful to the reader. (progress#show-value-when-useful)
- **SHOULD** · Switch `value` to `null` the moment you stop knowing how much is left, rather than freezing at 90%. (progress#null-when-unknown)
- **SHOULD NOT** · Use `Progress` for a wait with no measurable work, because that is a `Spinner`. (progress#no-progress-for-unmeasured-wait)
- **MUST NOT** · Animate the number up from zero and use that animated value as the readout, because the real value belongs in the DOM straight away. (progress#no-animated-readout)
- **MUST NOT** · Put the padded readout into the accessible name, because the pad is a separate `aria-hidden` span for exactly that reason and `label` is what Radix announces. (progress#no-padded-readout-in-name)
- **MUST NOT** · Leave `allowOverMax` off on a spend-against-limit bar, because clamped, an overspent category reads as exactly on budget. (progress#no-clamped-spend-bar)

## Anatomy

- **Label**: Required. Set in mono (a monospaced font, where every character is the same width) and uppercase. It’s also the bar’s accessible name, the name assistive tech such as a screen reader announces for it.
- **Readout**: Optional, and the star of the row: 24px (pixels) Oxanium against an 11px label. It uses tabular figures, digits that all take the same width, so the number doesn’t jitter as it changes.
- **Leading zeros**: These are padding, not part of the value. They’re dimmed to numeral.pad and marked aria-hidden (an ARIA attribute, from Accessible Rich Internet Applications, that hides an element from assistive tech). So the readout keeps a fixed three-digit width, while a screen reader still hears 40%, not zero four zero percent.
- **Track**: 6px tall, a sunken surface, no border. It’s the same track as Slider.
- **Indicator**: It’s moved rather than resized. That way the browser animates a transform, which is cheap, instead of recalculating the layout.
