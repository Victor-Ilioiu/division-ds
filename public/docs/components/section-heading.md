# SectionHeading

> The heading that opens a section of a page: a title under a hairline, with an optional description and an optional action. The page tells it which heading level to use, because only the page knows its own outline.

- **Other names:** Section title
- Molecule. Source: `src/components/molecules/section-heading/SectionHeading.tsx`
- Rendered docs page: `/components/section-heading`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Opening a section of a page, at the heading level that carries on the outline.
- **SHOULD NOT** · The page title. Use [PageHeader](page-header.md) instead when the heading is the title of the page.

## Import

```tsx
import { SectionHeading } from 'src/components/molecules/section-heading/SectionHeading'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` |  | Required. The heading text. |
| `level` | `2 \| 3 \| 4` |  | Required, with no default. The heading level the page outline needs at this point. Leave it out and the code won't compile. |
| `description` | `ReactNode` |  | One or two sentences under the title. |
| `action` | `ReactNode` |  | A single control at the end of the row, usually a link to the full list. |
| `index` | `number` |  | The section's position in a numbered run of sections, drawn above the title. It's decoration and never part of the heading's name. |
| `id` | `string` |  | Goes on the heading element, not the wrapper, so a section can point aria-labelledby at it (that's how the section gets its name for screen readers). |
| `className` | `string` |  | Added to the root. Where Tailwind utility classes clash, the later one wins. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the root element. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `level`

Which heading element the title renders. Required, with no default: only the page knows where the heading sits in its outline. The look is the same at every level.

| Value | Meaning | Use when |
|---|---|---|
| `2` | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `3` | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves to the action you pass, after anything focusable in the description. The heading, its number and the description text are never stops, so a heading with no action is passed over. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Title only

```tsx
<SectionHeading level={4} title="Top-rated replicas" />
```

### With a description and an action

```tsx
<SectionHeading
  level={4}
  title="Top-rated accessories"
  description="Optics and parts, ordered by what the reviews say."
  action={<Link href="#accessories">All accessories</Link>}
/>
```

### Numbered, in a run

```tsx
<div className="flex flex-col gap-10">
  <SectionHeading level={4} index={1} title="Replicas" description="Three lengths on one receiver." />
  <SectionHeading level={4} index={2} title="Optics" description="A tube sight and a holo sight." />
  <SectionHeading
    level={4}
    index={3}
    title="Parts and accessories"
    action={
      <Button asChild variant="secondary" size="sm">
        <a href="#parts">All parts</a>
      </Button>
    }
  />
</div>
```

### Naming its section

```tsx
<section aria-labelledby="section-heading-docs-care">
  <SectionHeading
    level={4}
    id="section-heading-docs-care"
    title="Care plans"
    description="The section below is a region named “Care plans”. It takes that name from this heading, which carries the id."
  />
  <p className="mt-4 font-body text-sm text-[var(--color-text-primary)]">
    A chrono check, a tune and upgrade fitting, billed monthly.
  </p>
</section>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Pass the `level` that carries on the page outline (`h2` under the page `h1`, `h3` inside an `h2` section), not one picked for its size, because the size is the same at every level. (section-heading#level-continues-outline)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line).
- **SHOULD** · Give the heading an `id` and point the section at it with `aria-labelledby`, so the region has a name. (section-heading#labelled-section)
- **SHOULD** · Name the action after where it goes: "All replicas", not "View all" four times on one page. (section-heading#action-names-destination)
- **SHOULD** · Number every section in a run, or none of them. (section-heading#number-all-or-none)
- **SHOULD NOT** · Use it as the page title, because a page has one `h1`, and that isn't a section opener. (section-heading#no-page-title)
  - Checked by: the type checker, on `src/components/molecules/section-heading/SectionHeading.tsx` (TypeScript rejects `level={1}`: `level` is 2, 3 or 4; a SectionHeading at the top of a page that has no `h1` still compiles); then a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line: one PageHeader, so one `h1`).
- **SHOULD NOT** · Put more than one control in the action slot, because a second one belongs in the section body. (section-heading#no-second-action)
- **SHOULD NOT** · Stack one straight under another, because a section heading opens content, not a second heading. (section-heading#no-stacked-headings)

## Anatomy

- **Rule**: A hairline along the top, in border.hairline-strong. It marks where the section starts.
- **Index**: Optional. A two-digit number in monospace type, on its own line above the title, and aria-hidden so screen readers skip it. The leading zero is in numeral.pad and the digit in accent.signal.text. It sits above the title, not in front, so the title keeps the same left edge as its description and its section.
- **Title**: The heading element, h2 to h4 (heading levels 2 to 4). Oxanium, uppercase, 20px (pixels), going up to 24px when the heading has 42rem or more of width.
- **Description**: Optional. Body text in text.secondary, at most 60 characters a line.
- **Action**: Optional. One control at the far end of the row. It drops under the text when there isn't room.
