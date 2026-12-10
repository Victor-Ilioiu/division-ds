# Badge

> A small chip that shows a status. It comes in six tones and two emphases, and it always carries a word. A colour on its own isn't a status anyone can read.

- **Other names:** Status badge, Pill
- Atom. Source: `src/components/atoms/badge/Badge.tsx`
- Rendered docs page: `/components/badge`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A status shown as a word and a tone, such as an order state or a sync result.
- **SHOULD** · A label someone made, such as a project tag, coloured with `color` instead of `tone`.
- **SHOULD NOT** · A filter or a selected value the person can remove. Use [Tag](tag.md) instead when the chip has a remove button, such as an active filter.

### Similar components

- Use [StatusChip](status-chip.md) instead when the state is one short word beside a row in a dense panel, such as NEW.
- Use [AiLabel](ai-label.md) instead when the label says that an AI wrote the content, not what state it is in.
- Use [StatusTracker](status-tracker.md) instead when the history of a status over days matters, not only the status now.

## Import

```tsx
import { Badge, badgeVariants, CATEGORY_COLORS } from 'src/components/atoms/badge/Badge'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `tone` | `'neutral' \| 'signal' \| 'ok' \| 'warning' \| 'hostile' \| 'info'` | `'neutral'` | The status the badge shows. Leave it out when you pass color. |
| `color` | `'gray' \| 'brown' \| 'orange' \| 'yellow' \| 'green' \| 'teal' \| 'blue' \| 'purple' \| 'pink' \| 'red'` |  | A category colour for a label people make themselves, like a project tag or a topic. It replaces tone: the types reject passing both, or passing it with severity. A category colour means 'these belong together', never good or bad. The list is exported as CATEGORY_COLORS, so an app can give each new label one at random. Works with both emphases and both sizes. |
| `severity` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` |  | A step on the ordered severity scale, from 1 (lowest) to 6, for a measure with more levels than the four status tones, like air quality from Good to Hazardous. The fill goes from green to maroon. It replaces tone and color: the types reject passing two. The steps are exported as SEVERITY_STEPS. The badge still needs the level's word: the step's colour is never the message on its own. Works with both emphases and both sizes. |
| `emphasis` | `'solid' \| 'subtle'` | `'subtle'` | Solid uses the invariant fill (the same in light and dark themes) with its matching ink. Subtle is the outline badge: a 1px border and text in the tone’s theme-adaptive text token, with no fill. There's no separate outline emphasis, because it would be this same look under a second name. |
| `size` | `'sm' \| 'md'` | `'sm'` | sm (small) is the chip for everyday interface: rows, cards, tables. md (medium) takes the small control height (32px) and the 14px text step. Use it for a badge next to display-size type, like a price. |
| `dot` | `boolean` | `false` | Adds a marker next to the text. |
| `icon` | `ReactNode` |  | An icon before the text, hidden from screen readers with aria-hidden and sized to the badge. It takes the badge’s colour, so the same contrast pair that covers the text covers it too. It adds to the word. It never replaces it. |
| `className` | `string` |  | Merged with the component classes. If two clash, the later Tailwind utility wins (Tailwind is the CSS framework this system styles with). |
| `ref` | `Ref<HTMLSpanElement>` |  | Passed through to the span element. |
| `...rest` | `HTMLAttributes<HTMLSpanElement>` |  | Any other span attribute. For example, aria-hidden on a count that a label next to it already reads out. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `tone`

The status the badge shows, from the six status tones. Leave it out when you pass color or severity.

| Value | Meaning | Use when |
|---|---|---|
| `neutral` (default) | Inactive, or plain information with no status: a draft, an archived item, a count. | The thing has no state worth colouring, or is switched off. |
| `signal` | Brand emphasis in orange: a sale, a new feature, the selected thing. Not good or bad news. | The eye should land on it for a reason that is neither success nor failure. |
| `ok` | Done or healthy: paid, delivered, passing, connected. | A task finished, or a system is working as it should. |
| `warning` | Degraded or needs attention, while still working: payment due soon, slow sync, low stock. | Someone should look soon, and nothing has failed yet. |
| `hostile` | Failed or destructive: a declined payment, a failed deploy, a delete that cannot be undone. | Something broke or was refused, or the action destroys data. |
| `info` | In progress, or neutral news: syncing, scheduled, a tip. | Something is happening or worth knowing, and it is neither good nor bad. |

### `emphasis`

How loud the chip is. The meaning stays the same; only the weight changes.

| Value | Meaning | Use when |
|---|---|---|
| `subtle` (default) | Outline look: a 1px border and coloured text, with no fill. The quiet default. | Most places: rows, cards and tables, where several chips sit together. |
| `solid` | Filled block with its matching ink, the same in light and dark themes. | One chip in a group must stand out as the exception. |

### `size`

The chip height and text step.

| Value | Meaning | Use when |
|---|---|---|
| `sm` (default) | 22px tall with 11px uppercase mono text: the everyday chip. | Rows, cards and tables. |
| `md` | 32px tall, the small control height, with 14px text. | Next to display-size type, like a price or a headline figure. Never in a table row. |

### `color`

A category colour for a label someone made, in place of tone. The types reject passing it with tone or severity.

| Value | Meaning | Use when |
|---|---|---|
| `gray` | A category hue with no status meaning, and the quietest of the ten. | A catch-all group such as Other or Unsorted, or the category got gray from CATEGORY_COLORS. |
| `brown` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `orange` | A category hue with no status meaning: orange here is not the brand signal. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `yellow` | A category hue with no status meaning: yellow here is not a warning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `green` | A category hue with no status meaning: green here is not a success. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `teal` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `blue` | A category hue with no status meaning: blue here is not information or progress. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `purple` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `pink` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `red` | A category hue with no status meaning: red here is not an error. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |

### `severity`

A step on the ordered severity scale, in place of tone, for a measure with more levels than the status tones. The fill runs from green to maroon, and the badge still carries the level’s word.

| Value | Meaning | Use when |
|---|---|---|
| `1` | The lowest step, in green: the best level the scale has. | The first level, like air quality Good. |
| `2` | The second step, in yellow: one level above the best. | The second level, like Moderate. |
| `3` | The third step, in orange: the middle of the scale. | The third level, like Unhealthy for sensitive groups. |
| `4` | The fourth step, in red: past the middle of the scale. | The fourth level, like Unhealthy. |
| `5` | The fifth step, in dark red: one level below the worst. | The fifth level, like Very unhealthy. |
| `6` | The highest step, in maroon: the worst level the scale has. | The sixth level, like Hazardous. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `dot` | Adds a small square marker before the text, in the badge’s colour. | A column of badges needs a marker that scans faster than the words. Never together with an icon. |

## Combinations

Props that must not be passed together, or that only work together. Under MUST NOT and SHOULD NOT, the first prop with any prop after "with" is wrong; under MUST and SHOULD, the first prop needs one of them beside it. The same list is `combos` in `manifest/components.json`, and in a project that uses the components `npx division-ds check` reports every one held by the types or by the check.

### MUST NOT · `color` with `tone` or `severity`

A badge carries one meaning at a time: a category `color` groups, a `tone` states a status and a `severity` places a level on a scale. Held by the types: the wrong code does not compile.

Wrong:

```tsx
<Badge color="blue" tone="ok">Design</Badge>
```

Right:

```tsx
<Badge color="blue">Design</Badge>
```

### MUST NOT · `severity` with `tone`

A `severity` step replaces the status tone, so the scale’s colour and a tone’s colour never compete on one chip. Held by the types: the wrong code does not compile.

Wrong:

```tsx
<Badge severity={4} tone="hostile">Unhealthy</Badge>
```

Right:

```tsx
<Badge severity={4}>Unhealthy</Badge>
```

## Keyboard

Takes no keyboard input. Not focusable: a status word, read in place with the row or value it sits beside.

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export const badgeVariants = cva( …
```

```ts
/** Categorical colours for labels people make (a project tag, a topic), in the order a picker
 *  shows them. Not statuses: a category colour says "same group", never good or bad. Exported so
 *  an app can give each new label one, for example
 *  `CATEGORY_COLORS[Math.floor(Math.random() * CATEGORY_COLORS.length)]`. */
export const CATEGORY_COLORS = ['gray', 'brown', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink', 'red'] as const
```

```ts
export type CategoryColor = (typeof CATEGORY_COLORS)[number]
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Tones, subtle (the outline badge)

```tsx
const TONES = ['neutral', 'signal', 'ok', 'warning', 'hostile', 'info'] as const

{TONES.map(tone => (
  <Badge key={tone} tone={tone} emphasis="subtle">
    {tone}
  </Badge>
))}
```

### Tones, solid

```tsx
const TONES = ['neutral', 'signal', 'ok', 'warning', 'hostile', 'info'] as const

{TONES.map(tone => (
  <Badge key={tone} tone={tone} emphasis="solid">
    {tone}
  </Badge>
))}
```

### Category colours, subtle: labels people make, not statuses

```tsx
{CATEGORY_COLORS.map(color => (
  <Badge key={color} color={color}>
    {color}
  </Badge>
))}
```

### Category colours, solid

```tsx
{CATEGORY_COLORS.map(color => (
  <Badge key={color} color={color} emphasis="solid">
    {color}
  </Badge>
))}
```

### Severity, solid: the six air quality levels, each with its word

```tsx
const AQI_LEVELS = ['Good', 'Moderate', 'Unhealthy for sensitive groups', 'Unhealthy', 'Very unhealthy', 'Hazardous'] as const

{SEVERITY_STEPS.map(step => (
  <Badge key={step} severity={step} emphasis="solid">
    {AQI_LEVELS[step - 1]}
  </Badge>
))}
```

### Severity, subtle

```tsx
const AQI_LEVELS = ['Good', 'Moderate', 'Unhealthy for sensitive groups', 'Unhealthy', 'Very unhealthy', 'Hazardous'] as const

{SEVERITY_STEPS.map(step => (
  <Badge key={step} severity={step}>
    {AQI_LEVELS[step - 1]}
  </Badge>
))}
```

### With a dot

```tsx
<Badge tone="ok" dot>
  Nominal
</Badge>
<Badge tone="warning" dot>
  Degraded
</Badge>
<Badge tone="hostile" dot>
  Offline
</Badge>
```

### With an icon

```tsx
<Badge tone="ok" icon={<Check />}>
  In stock
</Badge>
<Badge tone="warning" icon={<Clock />}>
  Backorder
</Badge>
<Badge tone="signal" emphasis="solid" icon={<Zap />}>
  New
</Badge>
<Badge tone="info" size="md" icon={<Truck />}>
  Ships today
</Badge>
```

### Sizes

```tsx
<Badge tone="signal" emphasis="solid">
  Sale
</Badge>
<Badge tone="signal" emphasis="solid" size="md">
  Sale
</Badge>
<Badge tone="ok" dot>
  In stock
</Badge>
<Badge tone="ok" dot size="md">
  In stock
</Badge>
```

### Size md, beside a price

```tsx
<p className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-4xl tabular-nums text-[var(--color-text-primary)]">
  <span>€189.00</span>
  <Badge tone="signal" emphasis="solid" size="md">
    −39%
  </Badge>
</p>
```

### In a row

```tsx
<div className="flex flex-col gap-2 w-full max-w-xs">
  <div className="flex items-center justify-between">
    <span className="text-sm">Depot Relay</span>
    <Badge tone="ok" emphasis="subtle">
      Nominal
    </Badge>
  </div>
  <div className="flex items-center justify-between">
    <span className="text-sm">North Sensor Array</span>
    <Badge tone="warning" emphasis="subtle">
      Degraded
    </Badge>
  </div>
  <div className="flex items-center justify-between">
    <span className="text-sm">Northgate Beacon</span>
    <Badge tone="hostile" emphasis="solid">
      Offline
    </Badge>
  </div>
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Give every badge a word, even one that has a tooltip. (badge#word-on-every-badge)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Status" line, for a badge that shows a status; a category badge is not on that line).
- **SHOULD** · Go easy on `emphasis="solid"`, because one solid badge in a row reads as the exception and six read as noise. (badge#sparing-solid)
- **SHOULD** · Keep the tone mapping the same across the product, so `ok` never means ‘in progress’ on one screen and ‘done’ on another. (badge#same-tone-mapping)
- **SHOULD** · Use `size="md"` when the badge sits next to a headline figure, so the two read as one statement. (badge#md-beside-figure)
- **SHOULD** · Use `tone` for a status the system knows (paid, failed, syncing) and `color` for a label a person made (Design, Q3, Home). (badge#tone-for-status-color-for-labels)
- **SHOULD** · Use `severity` rather than the four status tones when a measure has more than four ordered levels, like air quality, so each level gets its own step and no two share a colour. (badge#severity-for-scales)
- **SHOULD** · Use the same `severity` step for the same level on every screen. (badge#same-severity-step)
- **SHOULD** · Prefer solid for a severity scale, because the fills darken step by step in both themes so the order reads at a glance, while the subtle text steps in the dark theme are ordered by hue, not lightness. (badge#solid-for-severity)
- **SHOULD** · Store the colour with the label, picked from `CATEGORY_COLORS` when the label is created, so it stays the same on every screen. (badge#store-label-colour)
- **SHOULD NOT** · Put a badge inside a button, because it muddies what the clickable target is. (badge#no-badge-in-button)
- **SHOULD NOT** · Use `tone="hostile"` for something that is only pending. (badge#no-hostile-for-pending)
- **SHOULD NOT** · Use a category `color` to show a status, because a colour on its own is not a status and an error is `tone="hostile"`, so it means the same thing on every screen. (badge#no-category-colour-for-status)
- **SHOULD NOT** · Use `severity` for a status that is not on a scale, such as a failed payment, which is `tone="hostile"` and not `severity={5}`. (badge#no-severity-for-status)
- **SHOULD NOT** · Bevel a badge (give it a cut corner), because at 22px a badge is chrome, the frame around content, not an object with its own footprint. (badge#no-bevel)
- **SHOULD NOT** · Resize a badge with height or text classes, because the two sizes are the `size` prop and a third size is a change to the system. (badge#no-resize-with-classes)
- **SHOULD NOT** · Use `size="md"` in a table row or on a card, because it is as tall as a small button and starts to look like one. (badge#no-md-in-rows)
- **SHOULD NOT** · Give one badge both an `icon` and a `dot`, because two markers say the same thing twice. (badge#no-icon-and-dot)
- **MUST NOT** · Colour a badge's icon yourself, because it inherits the badge's tone and that is the pair the contrast gate (the automated colour-contrast check) measures. (badge#no-own-icon-colour)

## Anatomy

- **Chip**: Set in mono (a fixed-width typeface), uppercase. That's the tertiary type role. By default it's 22px tall with 11px text (px means pixels); at size md it's 32px tall with 14px text.
- **Icon**: Optional, and placed before the text. It's aria-hidden (an ARIA attribute, from Accessible Rich Internet Applications, that hides it from screen readers) and uses the current text colour. It's 12px, or 14px at size md.
- **Dot**: An optional square, also aria-hidden, in the current text colour. It's 6px, or 8px at size md.
- **Label**: Required. The word is what makes the badge accessible.
