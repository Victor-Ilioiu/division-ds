# Divider

> A thin line, with an optional legend (a short text label). When it's only decoration, screen readers skip it. When it marks where a section starts, it's a real separator they announce.

- **Other names:** Separator, Horizontal rule
- Atom. Source: `src/components/atoms/divider/Divider.tsx`
- Rendered docs page: `/components/divider`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A thin line between groups of content in one panel or menu.
- **SHOULD** · The start of a new section inside a list, with a label.
- **SHOULD NOT** · Making space between items, which is what the spacing scale is for.
- **SHOULD NOT** · Separating items that already have their own borders, such as cards.

## Import

```tsx
import { Divider } from 'src/components/atoms/divider/Divider'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Which way the line runs. |
| `label` | `string` |  | Adds a legend and makes the divider more than decoration. |
| `className` | `string` |  | Merged with the component's classes. When Tailwind utility classes clash, the later one wins. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the root element. |
| `...rest` | `Omit<HTMLAttributes<HTMLDivElement>, 'role' \| 'children'>` |  | Every native div prop except role and children. role is removed from the types rather than quietly overwritten when the page runs, because label already decides whether the divider is decorative or structural. children is removed because it behaved two different ways: with no label it rendered inside a decorative separator, and with one it disappeared. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `orientation`

Which way the 1px hairline runs. A label sits in the middle of the line either way.

| Value | Meaning | Use when |
|---|---|---|
| `horizontal` (default) | A 1px line across the full width of its container. | Separating stacked sections of a page, a form or a menu. |
| `vertical` | A 1px line that stretches to the height of its row. | Separating items that sit side by side, like groups of buttons in a toolbar. |

## Keyboard

Takes no keyboard input. Not focusable: a line between sections, read in place or skipped, never a stop for Tab.

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Plain rule

```tsx
<div className="w-full max-w-sm">
  <Divider />
</div>
```

### With a legend

```tsx
<div className="w-full max-w-sm">
  <Divider label="Section 02" />
</div>
```

### Vertical, between inline items

```tsx
<span className="flex items-center gap-3 h-6">
  <span className="text-sm">Kit list</span>
  <Divider orientation="vertical" />
  <span className="text-sm">Load-out</span>
</span>
```

### Drawing on

```tsx
<div className="flex flex-col gap-4 w-full max-w-sm">
  {/* The Button atom, not a bare <button>: a hand-rolled one here had no system focus
      ring at all (the UA default, rgb(16, 16, 16) auto 1px) and no type, so it defaulted
      to submit. */}
  <Button variant="secondary" size="sm" wrapperClassName="w-fit" onClick={() => setReplayKey(k => k + 1)}>
    Replay
  </Button>
  <Divider key={replayKey} className="anim-draw-on" />
  <p className="text-xs text-[var(--color-text-muted)]">
    This animation is switched off completely when someone has asked their device for
    less motion (the prefers-reduced-motion: reduce setting).
  </p>
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Leave it decorative when it's only there for visual rhythm. (divider#decorative-for-rhythm)
- **SHOULD** · Label it when it really starts a new section, so screen readers announce the structure. (divider#label-new-sections)
- **SHOULD** · Add `anim-draw-on` when a section animates in; the line drawing itself is motion token M2. (divider#draw-on-with-section)
- **SHOULD NOT** · Stack dividers to make space, because that's what the spacing scale is for. (divider#no-stacked-dividers)
- **SHOULD NOT** · Label every divider, because if everything is a landmark, nothing is. (divider#no-label-every-divider)
- **SHOULD NOT** · Use a vertical divider between items that already have their own borders. (divider#no-divider-between-bordered)
- **MUST NOT** · Pass `role`, because it is removed from the types so nothing can override it, and `label` already decides `none` or `separator`. (divider#no-role-prop)
  - Checked by: the type checker, on `src/components/atoms/divider/Divider.tsx` (TypeScript rejects `role` on a Divider: its props type it `never`); then lint rule `scripts/lib/props-validator.mjs` (`unknown-prop` in `division-ds check` and `validate_code`: `role` is in the Omit of Divider's rest props, so it is reported as typed away on purpose).

## Anatomy

- **Rule**: 1px (one pixel) in border.hairline.
- **Legend**: JetBrains Mono, 10px, muted. Optional.
- **role**: none when decorative, separator when labelled. role tells screen readers what an element is.
