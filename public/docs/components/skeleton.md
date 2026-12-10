# Skeleton

> A loading placeholder shaped like the content it stands in for: lines of text, a cut-corner block, or an Avatar’s footprint. The shapes themselves are silent. SkeletonGroup is what tells people the region is loading.

- **Other names:** Shimmer, Loading placeholder
- Atom. Source: `src/components/atoms/skeleton/Skeleton.tsx`
- Rendered docs page: `/components/skeleton`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A region whose content is loading, shown as placeholders in its shape inside one SkeletonGroup.
- **SHOULD NOT** · A busy button or a wait inside a line of text. Use [Spinner](spinner.md) instead when the wait sits inside a control or a line of text; a busy Button takes `loading`, which shows one.
- **SHOULD NOT** · A wait under a few hundred milliseconds, which shows nothing at all.

### Similar components

- Use [LoadingAnimation](loading-animation.md) instead when the wait takes over a whole panel or page and the layout of what comes is not known yet.
- Use [Progress](progress.md) instead when the work is measurable and the person waits for it to finish.
- Use [EmptyState](empty-state.md) instead when the load has finished and there is nothing to show.

## Import

```tsx
import { Skeleton, SkeletonGroup } from 'src/components/atoms/skeleton/Skeleton'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `shape` | `'text' \| 'block' \| 'avatar'` | `'text'` | What the placeholder stands in for. |
| `lines` | `number` | `1` | Text only. The number of lines. Anything below 1 counts as 1. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Avatar only. Matches Avatar’s size prop. |
| `className` | `string` |  | Merged with the component classes. A block takes its width and height from here. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the root element. |
| `...rest` | `Omit<HTMLAttributes<HTMLDivElement>, 'children'>` |  | Every native div prop except children, because a skeleton draws its own shapes. |
| `label (SkeletonGroup)` | `string` | `'Loading…'` | The hidden words a screen reader hears instead of the shapes. |
| `className (SkeletonGroup)` | `string` |  | Lay the placeholders out here, the way the real content will be laid out. |
| `ref (SkeletonGroup)` | `Ref<HTMLDivElement>` |  | Passed through to the container. |
| `...rest (SkeletonGroup)` | `HTMLAttributes<HTMLDivElement>` |  | Every native div prop. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `shape`

Which kind of content the placeholder stands in for.

| Value | Meaning | Use when |
|---|---|---|
| `text` (default) | 12px bars, 8px apart and full width, one per line; with several, the last is three fifths wide. | A heading, a sentence or a paragraph is loading. Set lines to match. |
| `block` | A rectangle with the 8px cut corner, sized by className, at least 24px tall. | An image, a chart, a card or any other box is loading. |
| `avatar` | An Avatar's exact square footprint, at the size set by size. | An Avatar is loading. Give it the size the real Avatar will have. |

### `size`

The avatar shape's size, matching Avatar's size prop. The other shapes ignore it.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | A 36px square with a cut corner, like a md Avatar. | The real Avatar is md: a list row, a comment or a card header. |
| `sm` | A 24px square with no cut corner, like a sm Avatar. | The real Avatar is sm: inline with text or in a table cell. |
| `lg` | A 48px square with a cut corner, like a lg Avatar. | The real Avatar is lg: a profile header. |

## Keyboard

Takes no keyboard input. Not focusable: a placeholder with nothing to operate, which SkeletonGroup announces as loading.

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Shapes: text lines, a block, the Avatar footprints

```tsx
<div className="flex w-full flex-col gap-6">
  <Skeleton shape="text" lines={3} className="max-w-md" />
  <Skeleton shape="block" className="h-24 w-full max-w-md" />
  <div className="flex items-center gap-3">
    <Skeleton shape="avatar" size="sm" />
    <Skeleton shape="avatar" size="md" />
    <Skeleton shape="avatar" size="lg" />
  </div>
</div>
```

### A card loading: image, title, two lines of copy

```tsx
<SkeletonGroup label="Loading replicas" className="grid w-full max-w-md gap-4 sm:grid-cols-2">
  {[0, 1].map(i => (
    <Card key={i}>
      <CardBody className="flex flex-col gap-4">
        <Skeleton shape="block" className="aspect-[4/3] w-full" />
        <Skeleton shape="text" className="w-2/3" />
        <Skeleton shape="text" lines={2} />
      </CardBody>
    </Card>
  ))}
</SkeletonGroup>
```

### Table rows loading

```tsx
<SkeletonGroup label="Loading orders" className="w-full max-w-xl">
  <div className="flex flex-col divide-y divide-[var(--color-border-hairline)]">
    {[0, 1, 2].map(i => (
      <div key={i} className="grid grid-cols-[1fr_2fr_1fr] items-center gap-4 py-3">
        <Skeleton shape="text" />
        <Skeleton shape="text" className="w-4/5" />
        <Skeleton shape="text" className="w-1/2 justify-self-end" />
      </div>
    ))}
  </div>
</SkeletonGroup>
```

### A profile row loading

```tsx
<SkeletonGroup label="Loading the squad roster" className="flex w-full max-w-sm items-center gap-3">
  <Skeleton shape="avatar" size="md" />
  <div className="flex flex-1 flex-col gap-2">
    <Skeleton shape="text" className="w-1/2" />
    <Skeleton shape="text" className="w-1/3" />
  </div>
</SkeletonGroup>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Wrap one region’s placeholders in one `SkeletonGroup` and remove it when the content arrives, because every shape is `aria-hidden`, so without the group a screen reader hears nothing at all while the region loads. (skeleton#one-group-per-region)
- **SHOULD** · Name what’s loading in the group label: Loading orders, not just Loading. (skeleton#name-what-loads)
- **SHOULD** · Match the layout of the real content, so nothing jumps when it replaces the placeholder. (skeleton#match-real-layout)
- **SHOULD** · Use `shape="avatar"` with the size the real `Avatar` will have. (skeleton#avatar-size)
- **SHOULD** · Show the placeholders through `useDelayedLoading` (`src/lib`), which holds them back for 200ms and keeps them for 300ms once shown. (skeleton#use-delayed-loading)
- **SHOULD** · Fade the content in with `anim-arrive`, or `anim-list-in` on a list, for the first load only. (skeleton#fade-in-first-load)
- **SHOULD NOT** · Round a skeleton or draw a circle, because the system has square corners and `Avatar` is a square too. (skeleton#no-round-shapes)
  - Checked by: the type checker, on `src/components/atoms/skeleton/Skeleton.tsx` (TypeScript rejects `shape="circle"`: the union is text, block and avatar; a `rounded-*` class in `className` still compiles); then lint rule `scripts/lib/props-validator.mjs` (`invalid-value` in `division-ds check` and `validate_code`: a `shape` outside text, block and avatar; a `rounded-*` class is not caught).
- **SHOULD NOT** · Put a skeleton on a busy button or control, because a busy `Button` takes `loading`. (skeleton#no-skeleton-on-busy-control)
- **SHOULD NOT** · Show a skeleton for a wait under a few hundred milliseconds, because the flash is worse than the wait. (skeleton#no-short-wait-skeleton)
- **MUST NOT** · Nest one `SkeletonGroup` inside another, because one busy region gets one announcement. (skeleton#no-nested-groups)

### Example: skeleton#one-group-per-region

MUST · Wrap one region’s placeholders in one `SkeletonGroup` and remove it when the content arrives, because every shape is `aria-hidden`, so without the group a screen reader hears nothing at all while the region loads.

Wrong:

```tsx
<div><Skeleton lines={3} /></div>
```

Right:

```tsx
<SkeletonGroup label="Loading orders"><Skeleton lines={3} /></SkeletonGroup>
```

## Anatomy

- **Shape**: A border.hairline fill with a border.hairline-strong band sweeping across it every 1.6s. It’s see-through, so it reads on the page, a Card or an overlay. aria-hidden.
- **Text lines**: 12px (pixel) bars, 8px apart, full width. When there are several, the last one is three fifths wide.
- **Block**: Any rectangle, sized with className, with the 8px cut corner.
- **Avatar**: An Avatar’s exact footprint: 24, 36 or 48px, with the corner cut at md and lg only.
- **SkeletonGroup**: The container. It has aria-busy="true", which tells assistive tech the region is busy, and a visually hidden label that reads Loading… unless you name what’s loading.
