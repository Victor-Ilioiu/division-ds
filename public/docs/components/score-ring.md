# ScoreRing

> One 0 to 100 score shown as a ring with the number in its centre, split into bands the way Lighthouse (Google’s website audit tool) bands its scores. It’s a meter, so a screen reader, the software that reads the page aloud, hears both the score and its band.

- **Other names:** Gauge, Score gauge
- Atom. Source: `src/components/atoms/score-ring/ScoreRing.tsx`
- Rendered docs page: `/components/score-ring`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A score from 0 to 100 with good and bad bands, such as an audit, a health check or a quality score.
- **SHOULD** · Several scores side by side that read as one report.
- **SHOULD NOT** · Progress through a task. Use [Progress](progress.md) instead when the number says how far a task has got, not how good something is.
- **SHOULD NOT** · A number with its change over time. Use [Stat](stat.md) instead when the number matters together with how it has moved, not against bands.
- **SHOULD NOT** · Parts of a whole. Use [ChartPanel](chart-panel.md) instead when the parts of a whole need a donut chart with its numbers as a table.

## Import

```tsx
import { ScoreRing, scoreBand } from 'src/components/atoms/score-ring/ScoreRing'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. What’s being scored. It’s both the accessible name and the caption. |
| `value` | `number` |  | Required. 0 to 100, clamped and rounded to a whole number. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The ring is 56, 96 or 128px (pixels) wide. |
| `className` | `string` |  | Merged with the meter’s classes. Later Tailwind utilities (Tailwind is the CSS framework the system uses) win. |
| `ref` | `Ref<HTMLDivElement>` |  | Points to the meter. |
| `...rest` | `Omit<HTMLAttributes<HTMLDivElement>, 'children'>` |  | Every native div prop except children, spread onto the meter. The ring draws its own content. |
| `scoreBand()` | `(value: number) => 'hostile' \| 'warning' \| 'ok'` |  | The banding the ring uses. It’s exported so a table or a sentence beside the ring agrees with it. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `size`

The width of the ring and the size of the number in its centre.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | A 96px ring with a 30px number: the everyday size. | A row of scores that make up one report, on a page or in a panel. |
| `sm` | A 56px ring with an 18px number and a thicker stroke, so the arc still reads. | A score in a table row, a card or a dense summary. |
| `lg` | A 128px ring with a 36px number. | The one headline score a page is about, like an overall audit result. |

## Keyboard

Takes no keyboard input. Not focusable: a read-only meter whose score and band screen readers reach by reading, not by Tab.

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type ScoreBand = 'hostile' | 'warning' | 'ok'
```

```ts
/** Lighthouse's own bands, and its own words for them: 0-49 poor, 50-89 needs improvement, 90-100
 *  good. Exported so a table or a summary sentence beside the rings can band a score the same way. */
export function scoreBand(value: number): ScoreBand
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### A report like Lighthouse (Google's website audit tool): four scores in a row

```tsx
<ScoreRing label="Performance" value={42} />
<ScoreRing label="Accessibility" value={98} />
<ScoreRing label="Best practices" value={77} />
<ScoreRing label="SEO" value={100} />
```

### Sizes: sm, md and lg

```tsx
<ScoreRing label="Stock health" value={64} size="sm" />
<ScoreRing label="Stock health" value={64} />
<ScoreRing label="Stock health" value={64} size="lg" />
```

### The band boundaries: 49, 50, 89 and 90

```tsx
<ScoreRing label="Depot A" value={49} size="sm" />
<ScoreRing label="Depot B" value={50} size="sm" />
<ScoreRing label="Depot C" value={89} size="sm" />
<ScoreRing label="Depot D" value={90} size="sm" />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Put several rings in a row for one report, like Lighthouse’s four scores. (score-ring#rings-in-a-row)
- **SHOULD** · Name what’s being scored in a word or two. (score-ring#name-the-score)
- **SHOULD** · State the weakest score in the sentence beside the rings. (score-ring#state-weakest-score)
- **SHOULD NOT** · Colour the number, because the arc carries the band and the number stays `text.primary`. (score-ring#no-coloured-number)
- **MUST NOT** · Use it for a value that is not out of 100; rescale it first, or use `Stat`. (score-ring#no-value-not-out-of-100)

## Anatomy

- **Ring**: A hairline track plus an arc as long as the score, with square (butt) ends.
- **Arc colour**: Set by band: hostile below 50, warning from 50 to 89, ok from 90. Colour is never the only signal, because the number is always printed.
- **Ticks**: Three marks outside the ring at 0, 50 and 90. They mark the start and the two band boundaries.
- **Number**: The score in display figures, centred in the ring.
- **Label**: Mono (a monospaced font), uppercase, under the ring. It’s also the meter’s accessible name, the name assistive tech announces for it.
