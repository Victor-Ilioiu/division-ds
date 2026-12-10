# LoadingAnimation

> A loading state that fills a whole panel, drawn as an animated instrument dial in WebGL (the browser's graphics engine for drawing with the graphics card). The three dials follow the same rules. They draw themselves from the outside in, and their structure drifts. One mechanism clicks to its next detent using the system's snap easing (the motion where things arrive a little large and settle), and the signal accent colour only appears on the part that shows progress.

- Atom. Source: `src/components/atoms/loading-animation/LoadingAnimation.tsx`
- Rendered docs page: `/components/loading-animation`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A wait that takes over a whole panel or page, such as a route loading, a report building or a first sync.
- **SHOULD NOT** · A wait inside a button or a line of text. Use [Spinner](spinner.md) instead when the wait sits inside a control or a line of text.
- **SHOULD NOT** · A wait with a known end. Use [Progress](progress.md) instead when the work is measurable, so a bar can show how far it has got.

### Similar components

- Use [Skeleton](skeleton.md) instead when the layout of the coming content is known, so placeholders in its shape can stand in for it.

## Import

```tsx
import { LoadingAnimation } from 'src/components/atoms/loading-animation/LoadingAnimation'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'aperture' \| 'gyro' \| 'reticle'` | `'aperture'` | Aperture: shaded blades stepping round a spinning core. Gyro: nested rings turning against each other. Reticle: a progress ring filling up from a marker at 12 o’clock. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | A 96px, 160px or 240px square (px means pixels). It shrinks with its container below that size, but never grows. |
| `label` | `string` |  | Status text that is hidden on screen. Passing it turns the loader into a live region, an area screen readers announce when it changes. |
| `className` | `string` |  | Merged with the component classes. If two clash, the later Tailwind utility wins (Tailwind is the CSS framework this system styles with). |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the root div. |
| `...rest` | `Omit<HTMLAttributes<HTMLDivElement>, 'role'>` |  | Every native div prop except role, for the same reason as Spinner: label is the only thing that sets role="status". |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `variant`

Which of the three dials it draws. They share one set of rules, so they read as a family; pick one per product surface.

| Value | Meaning | Use when |
|---|---|---|
| `aperture` (default) | Shaded blades stepping round a spinning core, like a lens stopping down. | The product surface has not chosen a dial yet, or has chosen this one. |
| `gyro` | Nested rings turning against each other. | The product surface has chosen the gyro dial. Use it for every full-panel wait there. |
| `reticle` | A progress ring filling up from a marker at 12 o’clock. | The product surface has chosen the reticle dial. Use it for every full-panel wait there. |

### `size`

The largest square the dial draws in. It shrinks with a smaller container but never grows past this.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | Up to a 160px square: the everyday size. | A panel or a card that is waiting on its content. |
| `sm` | Up to a 96px square: the smallest dial. | A small panel or a narrow column where 160px would crowd the space. |
| `lg` | Up to a 240px square: the largest dial. | A whole page or route that is loading, with nothing else on screen. |

## Keyboard

Takes no keyboard input. Not focusable: it only shows that a panel is loading, so focus stays wherever it was.

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Three dials, md

```tsx
<LoadingAnimation variant="aperture" label="Loading field kits" />
<LoadingAnimation variant="gyro" label="Syncing manifest" />
<LoadingAnimation variant="reticle" label="Acquiring position" />
```

### Aperture, three sizes

```tsx
<LoadingAnimation variant="aperture" size="sm" label="Loading field kits" />
<LoadingAnimation variant="aperture" size="md" label="Loading field kits" />
<LoadingAnimation variant="aperture" size="lg" label="Loading field kits" />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Use it for a wait that takes over a panel or a page, like a route loading, a report building or a first sync. (loading-animation#panel-or-page-waits)
- **SHOULD** · Pass `label`, and say what is loading: ‘Loading field kits’, not ‘Loading’. (loading-animation#label-says-what)
- **SHOULD** · Pick one dial for each product surface and stick with it, because the three are a family and are not meant to rotate. (loading-animation#one-dial-per-surface)
- **SHOULD NOT** · Put it in a button or a line of text, because that is `Spinner`, which does not use up a WebGL context. (loading-animation#no-inline-use)
- **SHOULD NOT** · Use it for a wait with a known end, because that is `Progress`. (loading-animation#no-known-end)
- **MUST NOT** · Show more than a handful at once, because each one uses a WebGL context (one slot of the browser's graphics engine), and browsers cap how many you get. (loading-animation#no-many-at-once)
- **MUST NOT** · Rely on the motion, because when someone has reduced motion turned on it shows one still frame, so the label has to carry the meaning. (loading-animation#no-meaning-in-motion)

## Anatomy

- **div**: The root: a square box at the size you pick. It gets role="status", which makes screen readers announce it, only when it has a label.
- **Stage**: A layer that holds the WebGL canvas, hidden from screen readers with aria-hidden (an ARIA attribute, from Accessible Rich Internet Applications). It fades in once the first frame is drawn.
- **Dial**: Rings, tick crowns and arcs in text.primary, text.secondary, border.control and border.hairline.strong. One moving part is in accent.signal.fill.
- **Fallback**: If WebGL isn't available, the Conveyor spinner shows in the same box. It's aria-hidden, so the label is still read only once.
- **sr-only label**: The text screen readers announce (sr-only means it's for screen readers only). It's only there when you pass label.
