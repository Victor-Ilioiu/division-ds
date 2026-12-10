# Spinner

> A busy indicator for an indeterminate wait, meaning one with no known end or percentage. It comes in two forms. The ring has a lit arc that grows and slides as it turns. The conveyor is a row of shaded blocks, for a wait that sits inside a line of text.

- **Other names:** Loader, Loading indicator
- Atom. Source: `src/components/atoms/spinner/Spinner.tsx`
- Rendered docs page: `/components/spinner`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A short wait with no known end, inside a control or a line of text.
- **SHOULD NOT** · Work with a known amount, such as an upload. Use [Progress](progress.md) instead when the work is measurable, so a bar can show how far it has got.
- **SHOULD NOT** · A wait for a whole panel or page. Use [Skeleton](skeleton.md) instead when the layout of the coming content is known. Use [LoadingAnimation](loading-animation.md) instead when the wait takes over a panel or a page and the layout of what comes is not known.

## Import

```tsx
import { Spinner, spinnerVariants } from 'src/components/atoms/spinner/Spinner'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'ring' \| 'conveyor'` | `'ring'` | The rotating ring, or the block conveyor. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Ring: a 14px, 20px or 24px (pixel) box. Conveyor: 12px, 14px or 16px glyphs. |
| `label` | `string` |  | Status text that's hidden on screen. Passing it makes the spinner a live region, an area whose changes screen readers announce on their own. |
| `className` | `string` |  | Merged with the component's classes. Later Tailwind utilities (the small styling classes this system uses) win. |
| `ref` | `Ref<HTMLSpanElement>` |  | Forwarded to the span element. |
| `...rest` | `Omit<HTMLAttributes<HTMLSpanElement>, 'role'>` |  | Every native span prop except role, spread onto the span. role is removed from the type instead of being quietly overridden at runtime. Here's why: label is the only source of role="status", and a role in rest would silence the live region a caller asked for when they passed label. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `variant`

Which of the two busy indicators it draws.

| Value | Meaning | Use when |
|---|---|---|
| `ring` (default) | A round track with a lit arc that grows and slides as it turns, in the signal indicator colour. | A wait inside a control or beside a short label, like a button that is working. |
| `conveyor` | Three shaded mono blocks running over a ten-character track, as wide as ten characters of text. | A wait that sits inside a line of text, where a ring would break the run of characters. |

### `size`

The ring box, or the height of the conveyor glyphs.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | A 20px ring, or 14px conveyor glyphs: the everyday size. | On its own beside body text, with a label. |
| `sm` | A 14px ring, or 12px conveyor glyphs. | Inside a control, as Button uses it at every size, or beside small text. |
| `lg` | A 24px ring, or 16px conveyor glyphs: the largest it goes. | Beside large text. A whole page waiting needs Skeleton or LoadingAnimation instead. |

## Keyboard

Takes no keyboard input. Not focusable: it only shows a wait, so focus stays on the control that started it.

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export const spinnerVariants = cva(
  // The arc takes `currentColor`, so a caller can recolour it with one text utility: Button does
  // exactly that, so the arc matches whatever ink the button label is set in.
  'inline-block shrink-0 text-[var(--color-accent-signal-indicator)]',
  {
    variants: {
      size: { sm: 'w-3.5 h-3.5', md: 'w-5 h-5', lg: 'w-6 h-6' },
    },
    defaultVariants: { size: 'md' },
  }
)
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Ring, three sizes

```tsx
<Spinner size="sm" label="Loading field kits" />
<Spinner size="md" label="Loading field kits" />
<Spinner size="lg" label="Loading field kits" />
```

### Conveyor, three sizes

```tsx
<Spinner variant="conveyor" size="sm" label="Syncing manifest" />
<Spinner variant="conveyor" size="md" label="Syncing manifest" />
<Spinner variant="conveyor" size="lg" label="Syncing manifest" />
```

### Decorative, inside a control

```tsx
<span className="inline-flex items-center gap-2 border border-[var(--color-border-hairline-strong)] px-3 py-2">
  <Spinner aria-hidden="true" />
  <span className="text-sm">Dispatching…</span>
</span>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Pass `label` whenever the spinner is the only sign that something is happening, because the rotation stops under reduced motion and the label carries the meaning. (spinner#label-when-only-sign)
- **SHOULD** · Leave it decorative inside a control that already announces `aria-busy`, such as `Button`. (spinner#decorative-inside-busy-control)
- **SHOULD** · Name what is loading, not the fact of loading: ‘Loading field kits’, not ‘Loading’. (spinner#name-what-loads)
- **SHOULD NOT** · Use it for progress with a known amount, because that is `Progress`. (spinner#no-spinner-for-known-amount)
- **SHOULD NOT** · Scale it past `lg`, because a page-level wait needs a skeleton, not a bigger spinner. (spinner#no-size-past-lg)
- **SHOULD NOT** · Bevel it, because it is the one round shape in the system and a cut corner on something that rotates would travel around the edge instead of marking one spot. (spinner#no-bevel)

## Anatomy

- **span**: The root. It gets role="status" only when it's labelled.
- **Ring (ring)**: An SVG (Scalable Vector Graphics) track at 20% of currentColor, which is the surrounding text colour, plus an arc in currentColor. That's accent.signal.indicator by default.
- **Blocks (conveyor)**: Three block glyphs, from full to half shade, running over a ten-cell track in border.control.
- **sr-only label**: The text a screen reader announces. sr-only means it's hidden on screen but still read aloud. It's only there when label is passed.
