# Button

> The main control for taking an action. It comes in five variants (one of them a button that looks like a text link) and four sizes, with optional icons on either side of the label. It also draws its own focus ring, the outline that shows which control the keyboard is on. The component places that ring for you, because the bevel (the cut corners) would clip one placed anywhere else.

- Atom. Source: `src/components/atoms/button/Button.tsx`
- Rendered docs page: `/components/button`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · An action on this page, such as Save, Submit or opening a dialog.
- **SHOULD** · A form or a dialog with one main action and a few secondary ones.
- **SHOULD NOT** · Going to another page, a section or another site. Use [Link](link.md) instead when activating it changes the URL; a Button with `asChild` around an anchor is the exception, for a link that must look like a button.
- **SHOULD NOT** · An action shown as an icon with no visible word. Use [IconButton](icon-button.md) instead when there is no room for a word and the icon is the whole control.
- **SHOULD NOT** · Several related actions that would crowd a toolbar. Use [DropdownMenu](dropdown-menu.md) instead when there are more actions than room, so they sit behind one button.

## Import

```tsx
import { Button, buttonVariants, pressedButtonClasses } from 'src/components/atoms/button/Button'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'ghost' \| 'link'` | `'primary'` | Which fill/border treatment to use. link looks like a Link (signal text, underline, no fill, no bevel, no fixed height) but it's still a button. Use it for an action inside a sentence, not for going to another page. |
| `tone` | `'signal' \| 'neutral'` | `'signal'` | Only the link variant reads it. signal is the signal-coloured, underlined link. neutral is primary text with no underline until hover or keyboard focus: use it for a clickable title on a kanban card or a list row, where a column of signal links would be too loud. A link-variant label wraps onto more lines rather than overflowing its column. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | 24 / 32 / 40 / 48px (pixels). xs is exactly the 24px minimum target, the smallest area people can reliably click or tap. It isn't a token step (there is no xs control-height token) and it's meant for dense toolbars and table rows. Size has no effect on the link variant, which takes the size of the text around it. |
| `fullWidth` | `boolean` | `false` | Stretches the wrapper as well as the button. |
| `loading` | `boolean` | `false` | Sets aria-busy and aria-disabled, blocks the click and the form submit, and shows the spinner. The button stays focusable. |
| `loadingLabel` | `string` | `'Working'` | Text that's hidden on screen but read aloud while loading. |
| `iconStart` | `ReactNode` |  | An icon before the label, rendered aria-hidden and sized to the button. The spinner replaces it while loading. It isn't available with asChild: put the icon inside the child element instead. |
| `iconEnd` | `ReactNode` |  | An icon after the label, rendered aria-hidden. It stays while loading. Not available with asChild. |
| `asChild` | `boolean` | `false` | Renders the child element with the button's classes. Use it for links that look like buttons. Combining it with disabled, loading or loadingLabel is a type error, so the code won't compile, instead of quietly doing nothing. A link can't really be disabled or made busy, so those props are removed from the types rather than ignored when the page runs. |
| `wrapperClassName` | `string` |  | Classes for the focus wrapper, not the button. |
| `className` | `string` |  | Merged with the component's classes. When Tailwind utility classes clash, the later one wins. |
| `ref` | `Ref<HTMLButtonElement>` |  | Passed through to the button element. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | A Button never submits a form by accident. Ask for submit on the one that should. |
| `...rest` | `Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-busy' \| 'children'>` |  | Every native button prop except aria-busy. aria-busy is removed from the types rather than quietly overwritten when the page runs. loading is the only thing that sets it, and a loading button saying aria-busy="false" would be a spinning, aria-disabled control telling assistive tech (screen readers and other tools people with disabilities use) that it's idle. children is its own declared prop above, not part of rest. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `variant`

The fill and border treatment, which says how much the action matters and whether it destroys something.

| Value | Meaning | Use when |
|---|---|---|
| `primary` (default) | Filled with the orange signal colour, with a cut corner. | The one main action on the page, like Save or Dispatch team. At most one per page. |
| `secondary` | No fill, with a 1px control border that follows the cut corner. | An action beside the primary one, like Cancel or Export. |
| `danger` | Filled with the hostile colour, with a cut corner. | An action that destroys something and cannot be undone, like Delete project. |
| `ghost` | No fill and no border, in secondary text that turns primary on hover. | A low-priority action in a toolbar or a row, where a border on every button would be noise. |
| `link` | Looks like a text link: underlined text, no fill, no cut corner and no fixed height. It is still a button. | An action inside a sentence or next to a heading, like Reset filters, that stays on this page. |

### `tone`

The colour of a link-variant button. The other variants ignore it.

| Value | Meaning | Use when |
|---|---|---|
| `signal` (default) | Orange signal text, underlined at rest, with a thicker underline on hover. | An action in running text that should read as a link. |
| `neutral` | Primary text with no underline until hover or keyboard focus. | A clickable title on a kanban card or a list row, where a column of orange links would be too loud. |

### `size`

The button height, shared with the form controls so a row lines up. The link variant ignores it and takes the size of the text around it.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | 40px tall with 14px text: the everyday height. | Forms, dialogs and most page content. |
| `xs` | 24px tall, exactly the minimum target people can reliably click or tap. Not a token step. | A dense toolbar or a table row where 32px is too tall. |
| `sm` | 32px tall with 12px text: the compact height. | Filter bars, toolbars, table rows and other dense layouts. |
| `lg` | 48px tall with 16px text: the prominent height. | A single main task on a sparse page, like a sign-in form or a hero search. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `fullWidth` | Stretches the button and its focus wrapper across the width of their container. | A narrow column or a phone layout where the button is the only action in its row, like a sign-in form. |
| `asChild` | Renders the one child element, such as an anchor or a router link, with the button’s look in place of a `<button>`, so what goes somewhere stays a real link. | The control goes to another page or address but should look like a button, like a Get started link. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `loading` (boolean): Waiting for the action to finish: a spinner replaces the start icon, aria-busy and aria-disabled are set, and the click and form submit are blocked. The button stays focusable.
- `disabled` (boolean): Turned off: it can not be used, and assistive tech says it is unavailable. Say why in text nearby.

## Combinations

Props that must not be passed together, or that only work together. Under MUST NOT and SHOULD NOT, the first prop with any prop after "with" is wrong; under MUST and SHOULD, the first prop needs one of them beside it. The same list is `combos` in `manifest/components.json`, and in a project that uses the components `npx division-ds check` reports every one held by the types or by the check.

### MUST NOT · `asChild` with `loading` or `disabled`

A link cannot be busy or disabled, so the `asChild` path removes `loading`, `disabled` and `loadingLabel` from the types rather than letting them do nothing. Held by the types: the wrong code does not compile.

Wrong:

```tsx
<Button asChild loading>
  <a href="/reports">Open reports</a>
</Button>
```

Right:

```tsx
<Button asChild>
  <a href="/reports">Open reports</a>
</Button>
```

### MUST · `tone` with `variant="link"`

Only the link variant reads `tone`, so on any other variant it changes nothing and the button stays orange or grey. Not held by the types: `npx division-ds check` and the MCP tool `validate_code` report it.

Wrong:

```tsx
<Button tone="neutral">Fuel cell order</Button>
```

Right:

```tsx
<Button variant="link" tone="neutral">Fuel cell order</Button>
```

### SHOULD NOT · `loading` with `disabled`

`disabled` takes the button out of the tab order, which is what `loading` exists to avoid: a busy button keeps focus and says it is busy. Not held by the types: `npx division-ds check` and the MCP tool `validate_code` report it.

Wrong:

```tsx
<Button loading disabled>Save</Button>
```

Right:

```tsx
<Button loading>Save</Button>
```

### SHOULD NOT · `size` with `variant="link"`

The link variant takes the size of the text around it, so a `size` on it does nothing and reads as if it did. Not held by the types: `npx division-ds check` and the MCP tool `validate_code` report it.

Wrong:

```tsx
<Button variant="link" size="sm">Reset filters</Button>
```

Right:

```tsx
<Button variant="link">Reset filters</Button>
```

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the button in page order, and the focus ring appears on its unclipped wrapper. A disabled button is skipped; a loading one stays a stop, so focus never drops to the page. |
| `Shift+Tab` | Moves focus back to the stop before the button. |
| `Enter` | Clicks the button as the key goes down: it runs onClick, or submits the form when type is submit. Focus stays on the button. With asChild around a link it follows the link instead. While loading, nothing runs and the form is not submitted. |
| `Space` | Clicks the button when the key is released, not when it goes down, with the same result as Enter; focus stays on the button. With asChild around a link, Space scrolls the page instead, as on any link, so a link-like Button never runs on Space. While loading, nothing runs. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export const buttonVariants = cva( …
```

```ts
/** The pressed, current or open look of a Button that toggles (a filter tag, a page number, a panel
 *  toggle): pass it as `className` while the state is on, with `aria-pressed` or `aria-current`.
 *  Primary text on the neutral `surface.selected` (held on hover, which would otherwise turn it to
 *  the raised surface) and a 2px signal underline as an inset shadow, so it stays one element.
 *  A state is not the page's one primary action, so it is never the orange fill. */
export const pressedButtonClasses = cn( …
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Variants

```tsx
<Button variant="primary">Dispatch team</Button>
<Button variant="secondary">Save draft</Button>
<Button variant="danger">Abort</Button>
<Button variant="ghost">Cancel</Button>
```

### Sizes

```tsx
<Button size="xs">Dispatch team</Button>
<Button size="sm">Dispatch team</Button>
<Button size="md">Dispatch team</Button>
<Button size="lg">Dispatch team</Button>
```

### States

```tsx
<Button>Dispatch team</Button>
<Button loading loadingLabel="Dispatching">
  Dispatch team
</Button>
<Button disabled>Dispatch team</Button>
```

### With icons

```tsx
<Button iconStart={<Plus />}>Add to loadout</Button>
<Button variant="secondary" iconEnd={<ArrowRight />}>
  Continue
</Button>
<Button variant="ghost" size="sm" iconStart={<Download />}>
  Export
</Button>
<Button loading loadingLabel="Adding" iconStart={<Plus />}>
  Add to loadout
</Button>
```

### Link variant

```tsx
<p className="text-sm text-[var(--color-text-secondary)] max-w-md">
  No replicas match these filters.{' '}
  <Button variant="link">
    Reset filters
  </Button>{' '}
  to see the full catalogue.
</p>
```

### Neutral link: a kanban card title

```tsx
<div className="w-64 flex items-start gap-2 p-3 border border-[var(--color-border-hairline)] bg-[var(--color-surface-raised)]">
  <div className="min-w-0 flex-1 text-sm">
    <Button variant="link" tone="neutral">
      Replace the hop-up bucking on the second-line support rifles before Saturday
    </Button>
  </div>
  <Button variant="ghost" size="xs">
    Move
  </Button>
</div>
```

### Beside a field

```tsx
<div data-testid="field-row" className="flex flex-wrap items-center gap-2">
  <Input inputSize="sm" aria-label="Call sign" placeholder="Call sign" className="w-48" />
  <Button size="sm" variant="secondary">
    Save draft
  </Button>
  <Button size="sm" variant="ghost">
    Cancel
  </Button>
  <IconButton label="Search" size="sm" variant="ghost">
    <Search aria-hidden="true" />
  </IconButton>
</div>
```

### Full width

```tsx
<div className="w-80">
  <Button fullWidth>Dispatch team</Button>
</div>
```

### As a link

```tsx
<Button asChild>
  <a href="/kits">Browse kits</a>
</Button>
```

### Focus ring is never clipped

```tsx
<div className="flex flex-col gap-4">
  <p className="text-sm text-[var(--color-text-secondary)] max-w-md">
    Press Tab to focus the button below, in either theme. The focus ring (the outline
    that shows which element the keyboard is on) draws a clean rectangle around the whole
    bevelled shape. You'll never see it cut off, because the component draws it on the
    outer wrapper, which isn't clipped, and not on the bevelled button itself.
  </p>
  <Button variant="primary">Dispatch team</Button>
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Give two or more buttons side by side a parent with a gap (`flex flex-wrap gap-3`), because buttons render inline-flex and touch without one; `DialogFooter` and `CardFooter` already are one. (division-ds#button-gap)
  - Checked by: lint rule `scripts/check-button-spacing.mjs` (`touching-buttons`, in this repository and through `division-ds check` and `validate_code`; buttons rendered from a map or by another component are invisible to it); then a person, with `skills/division-ds/commands/review.md` (the review checklist's "Buttons" line, for the rows the gate cannot see); then a model, with `scripts/agent-battery.mjs` (job S1, before a release: agents build nine screens from the docs alone, and it fails on any pair of touching buttons that `validate_code` finds in them).
- **MUST** · Give a busy button `loading`, not `disabled`, so it stays focusable and says it is busy. (division-ds#busy-loading)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Buttons" line).
- **MUST** · Make a button that is only an icon an `IconButton` with its required `label`. (division-ds#icon-button-label)
  - Checked by: the type checker, on `src/components/atoms/icon-button/IconButton.tsx` (TypeScript rejects an IconButton without `label`; a plain button holding only an icon still compiles); then a person, with `skills/division-ds/commands/review.md` (the review checklist's "Buttons" line, for an icon-only action that is not an IconButton).
- **SHOULD** · Label the button with what it does, such as ‘Dispatch team’ rather than ‘Submit’. (button#label-names-action)
- **SHOULD** · Show a toggle button as pressed (a filter tag, a page number, an open panel) by passing `pressedButtonClasses` as its className together with `aria-pressed` or `aria-current`, so it gets the neutral selected surface and a 2px signal underline rather than the orange fill. (button#pressed-state-classes)
- **SHOULD** · Use `asChild` for a link that should look like a button, so it stays a real link. (button#as-child-for-links)
- **SHOULD** · Pass icons through `iconStart` and `iconEnd` rather than as children, so they stay hidden from assistive tech and are sized with the button. (button#icons-through-props)
- **SHOULD** · Use `variant="link"` for an action that sits in running text or next to a heading (‘Reset filters’), and `Link` for anything that goes somewhere. (button#link-variant-in-text)
- **SHOULD** · Use `variant="link" tone="neutral"` for a card or row title that opens something on this page, such as the detail panel of a kanban card. (button#neutral-link-for-titles)
- **SHOULD** · Say in text near a disabled button why its action is not available. (division-ds#say-why-disabled)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Buttons" line).
- **SHOULD NOT** · Put a ghost button next to a secondary one, because people can no longer tell which matters more. (button#no-ghost-beside-secondary)
- **SHOULD NOT** · Use size `xs` for a page's main actions, because it is the minimum target size and meant for dense rows only. (button#no-xs-for-main-actions)
- **MUST NOT** · Put more than one primary (filled orange) button on a page, because the signal colour only means something when it is rare. (division-ds#one-primary)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Buttons" line).
- **MUST NOT** · Show a selected or current item in orange, because those use the neutral selected surface (`surface.selected`). (division-ds#selected-not-orange)
- **MUST NOT** · Add a `bevel-*` or an outline class to a Button yourself, because it clips the focus ring off. (button#no-own-bevel-or-outline)
- **MUST NOT** · Use `variant="danger"` for an action that can be undone. (button#no-danger-for-undoable)
- **MUST NOT** · Use the link variant to go to another page, because a control that goes somewhere is a `Link` or a Button with `asChild` around an anchor. (button#no-link-variant-to-navigate)
- **MUST NOT** · Give an `asChild` link `disabled` or `loading`, because a link cannot be disabled or busy; render the state you want directly instead (a plain span, or a real disabled button). (button#no-disabled-as-child-link)
  - Checked by: the type checker, on `src/components/atoms/button/Button.tsx` (TypeScript rejects it: the `asChild` props have no `disabled` or `loading`, and `scripts/lib/combos.test.mjs` proves the wrong code does not compile); then lint rule `scripts/lib/props-validator.mjs` (`combination` in `division-ds check` and `validate_code`, for plain JavaScript).

### Example: division-ds#button-gap

MUST · Give two or more buttons side by side a parent with a gap (`flex flex-wrap gap-3`), because buttons render inline-flex and touch without one; `DialogFooter` and `CardFooter` already are one.

Wrong:

```tsx
<div>
  <Button variant="secondary">Cancel</Button>
  <Button>Save</Button>
</div>
```

Right:

```tsx
<div className="flex flex-wrap gap-3">
  <Button variant="secondary">Cancel</Button>
  <Button>Save</Button>
</div>
```

### Example: division-ds#busy-loading

MUST · Give a busy button `loading`, not `disabled`, so it stays focusable and says it is busy.

Wrong:

```tsx
<Button disabled={saving}>Save</Button>
```

Right:

```tsx
<Button loading={saving}>Save</Button>
```

## Anatomy

- **Focus wrapper**: A span that isn't clipped, carrying .bevel-focus-wrap. It is inline-flex, so it is exactly the button's height and the button lines up with an Input beside it without an align-top. It draws the ring on :has(:focus-visible), so a mouse click doesn't show it, plus the reticle brackets (corner marks like a targeting sight) that close in on hover. It's always there and never optional.
- **Button**: The clipped, bevelled control. It never carries its own outline.
- **Spinner**: Decoration only, shown while loading. The hidden label is what screen readers announce.
- **Label**: Oxanium semibold, uppercase: the display type role. The link variant switches to the body role, in the signal text colour, underlined (or primary text, underlined on hover and focus, with tone="neutral"), and wraps instead of staying on one line.
- **Icons**: Optional, before and after the label. Each sits in an aria-hidden slot sized to the button (14px at xs and sm, 16px at md, 20px at lg). aria-hidden is an ARIA attribute (Accessible Rich Internet Applications, the labels that tell screen readers what things are) that hides the icon from screen readers. While loading, the spinner takes the leading slot.
