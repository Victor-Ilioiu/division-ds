# Panel

> The system's framed surface: a thin border around a fill, with the crosshair corner marks and the cut corner as options. Card is a Panel with a title, body and footer; Panel is the frame alone, for a feature tile, a demo frame or a tile that is one link.

- **Other names:** Surface, Frame
- Atom. Source: `src/components/atoms/panel/Panel.tsx`
- Rendered docs page: `/components/panel`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Framing content that has no title, body and footer, such as a feature tile, a demo area or a tile that is one link.
- **SHOULD NOT** · Content with a title, a body and actions. Use [Card](card.md) instead when the content has a title, a body or actions of its own.
- **SHOULD NOT** · A page-width layout wrapper, which is a plain div with `max-w-*`.

## Import

```tsx
import { Panel } from 'src/components/atoms/panel/Panel'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Inner spacing: 0, 12px, 20px or 32px. |
| `tone` | `'base' \| 'raised' \| 'signal'` | `'raised'` | base sits flush with the page, raised is one step up, signal is the brand wash for the one panel in a group that leads. |
| `crosshair` | `boolean` | `false` | Draws the crosshair marks at the corners. |
| `cut` | `boolean` | `false` | Cuts the bottom-right corner, with the border following the cut. |
| `interactive` | `boolean` | `false` | Hover and focus states for a panel that is one link or button. Use it with asChild; it adds no behaviour of its own. |
| `asChild` | `boolean` | `false` | Renders the single child element (an a, a router Link, a button) with the panel classes merged onto it, instead of a div. |
| `className` | `string` |  | Merged with the component's classes. Use it for layout (a grid span, flex, gap), not for the fill or the border. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the div, or to the child with asChild. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` |  | Every native attribute, passed onto the element. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `padding`

The inner spacing between the border and the content.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | 20px on every side: the everyday spacing. | A feature tile or a demo area with ordinary content. |
| `none` | No inner spacing, so the content runs to the border. | The content brings its own spacing or must touch the edges, like an image, a chart or a table. |
| `sm` | 12px on every side. | A small tile in a dense grid, or a panel inside another panel. |
| `lg` | 32px on every side. | A large panel that frames one thing on a sparse page, like a hero demo. |

### `tone`

The fill and border, which say how the panel sits against the page.

| Value | Meaning | Use when |
|---|---|---|
| `raised` (default) | The raised surface, one step up from the page, with a hairline border. | Most panels: content that should read as a tile on the page. |
| `base` | The page surface itself, with a hairline border, so the panel sits flush with the page. | The panel already sits on a raised surface, or only its border should frame the content. |
| `signal` | The orange signal wash with the selection border. | The one panel in a group that leads, like the recommended plan. At most one per group. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `crosshair` | Draws muted crosshair marks at the four corners, 5px outside the border. | The panel should carry the corner-mark motif, as a demo area or a feature tile can. Leave 8px around it so a parent that clips does not cut the marks off. |
| `cut` | Cuts the bottom-right corner off the fill, with the border following the diagonal. | The panel should carry the cut-corner shape. Keep buttons away from that corner, where the cut can clip them. |
| `interactive` | Adds a pointer cursor, a focus ring, and a signal-coloured border on hover and keyboard focus. It adds no behaviour of its own. | The whole panel is one link or button, rendered with asChild around it. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | A plain Panel is never a stop: Tab moves through the controls you put inside it. With asChild on a link or button, the panel is that element and takes focus as one stop; interactive adds the focus ring around it. |
| `Enter` | With asChild on a link, follows the link. With asChild on a button, presses it as the key goes down, and focus stays on the panel. A plain Panel adds nothing: the control inside it that has focus handles Enter. |
| `Space` | With asChild on a button, presses it when the key is released, and focus stays on the panel. On a link, Space scrolls the page and does not follow it. A plain Panel adds nothing. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Tones

```tsx
<Panel tone="base">
  <p className="font-display font-semibold">Base</p>
  <p className="text-sm text-[var(--color-text-secondary)]">Flush with the page.</p>
</Panel>
<Panel tone="raised">
  <p className="font-display font-semibold">Raised</p>
  <p className="text-sm text-[var(--color-text-secondary)]">One step up.</p>
</Panel>
<Panel tone="signal">
  <p className="font-display font-semibold">Signal</p>
  <p className="text-sm text-[var(--color-text-secondary)]">The one that leads.</p>
</Panel>
```

### Padding

```tsx
<Panel padding="none">none</Panel>
<Panel padding="sm">sm</Panel>
<Panel padding="md">md</Panel>
<Panel padding="lg">lg</Panel>
```

### Crosshair and cut corner

```tsx
<Panel crosshair>Crosshair</Panel>
<Panel cut>Cut corner</Panel>
<Panel crosshair cut tone="signal">Both</Panel>
```

### Interactive, as a router link

```tsx
<Panel interactive cut padding="lg" asChild>
  <RouterLink to="/components/card" className="flex flex-col gap-3">
    <span className="font-display text-lg font-semibold">Card</span>
    <span className="text-sm text-[var(--color-text-secondary)]">A panel with a title, a body and a footer.</span>
    <span className="inline-flex items-center gap-2 font-semibold text-[var(--color-accent-signal-text)]">
      Open <ArrowRight aria-hidden="true" className="size-4" />
    </span>
  </RouterLink>
</Panel>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Give a clickable panel `interactive` and `asChild` with a real link or button as the child, because a div with a click handler cannot be reached by keyboard and is not announced as a link. (panel#clickable-with-as-child)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Focus" line: a panel that is a div with a click handler is not reached by Tab; TypeScript allows `onClick` on a `Panel`).
- **SHOULD** · Use `tone="signal"` on at most one panel in a group, the one that leads. (panel#one-signal-panel)
- **SHOULD** · Leave 8px around a panel with the `crosshair`, so a parent that clips does not cut the marks off. (panel#crosshair-room)
- **SHOULD NOT** · Put a button near the bottom-right corner of a `cut` panel, because the cut can clip it. (panel#no-button-in-cut-corner)
- **MUST NOT** · Set a panel's fill or border colour with a class, because both come from its `tone` through CSS outside Tailwind's layers, so a `bg-` or `border-` class never wins. (panel#no-fill-or-border-class)
- **MUST NOT** · Put a second link or button inside an `interactive` panel. (panel#no-second-action)

### Example: panel#clickable-with-as-child

MUST · Give a clickable panel `interactive` and `asChild` with a real link or button as the child, because a div with a click handler cannot be reached by keyboard and is not announced as a link.

Wrong:

```tsx
<Panel interactive onClick={open}>Replicas</Panel>
```

Right:

```tsx
<Panel interactive asChild><Link to="/replicas">Replicas</Link></Panel>
```

### Example: panel#no-fill-or-border-class

MUST NOT · Set a panel's fill or border colour with a class, because both come from its `tone` through CSS outside Tailwind's layers, so a `bg-` or `border-` class never wins.

Wrong:

```tsx
<Panel className="bg-[var(--color-surface-base)] border-[var(--color-border-selection)]">
```

Right:

```tsx
<Panel tone="base">
```

## Anatomy

- **Frame**: A div (or, with asChild, your element) with the .panel class: a one-pixel border and a fill, both set by the tone.
- **Tone**: base: surface.base fill, border.hairline border. raised: surface.raised fill, border.hairline border. signal: accent.signal.wash fill, border.selection border. All tokens, so each one is right in both themes.
- **Crosshair**: Optional. Short marks drawn 5px outside each corner, in text.muted. The parent must not clip its overflow.
- **Cut corner**: Optional. The bottom-right corner cut at 45 degrees (14px), with the border drawn along the cut, so the outline does not break at that corner. With the crosshair on, the bottom-right marks fall inside the cut and are not drawn.
- **Interactive state**: Optional. On hover and on keyboard focus the border, diagonal included, turns accent.signal.indicator; keyboard focus also draws the focus ring 2px outside. Nothing moves.
