# IconButton

> A square button with one icon. It uses exactly the same variants as Button (same source code, so the two can't drift apart). It requires a label, because an icon on its own tells a screen reader nothing.

- **Other names:** Icon-only button
- Atom. Source: `src/components/atoms/icon-button/IconButton.tsx`
- Rendered docs page: `/components/icon-button`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · An action shown as a single icon, such as close, edit or more, with a `label` that names it.
- **SHOULD** · A row of tools in a toolbar or a table row, where words would not fit.
- **SHOULD NOT** · An action with room for a visible word. Use [Button](button.md) instead when the action has room for a word, or is the main action on the page.
- **SHOULD NOT** · An icon that takes the person to another page. Use [Link](link.md) instead when activating it goes to another page, which makes it a link even when it shows an icon.

## Import

```tsx
import { IconButton } from 'src/components/atoms/icon-button/IconButton'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. It becomes aria-label. It's required in the types, so an icon button with no name won't compile. |
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'ghost'` | `'primary'` | Which fill/border treatment to use. These are Button’s variants minus link, since an icon has no text to underline. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32 / 40 / 48px (pixels), all above the 24px minimum target size, the smallest area people can reliably click or tap, with a 16 / 18 / 20px icon. Button’s xs isn't offered: 32px is the smallest this control goes. |
| `count` | `number` |  | A number in a corner badge, like items in a cart or unread notifications. It's added to the accessible name, the name screen readers announce (‘Notifications, 3 unread’). It shows as 99+ past 99 and is hidden at 0 unless showZero is set. |
| `countLabel` | `(count: number) => string` | `String` | Formats the spoken part of the name that comes after the label and a comma: count => `${count} unread`. It always gets the real number, never 99+. |
| `showZero` | `boolean` | `false` | Shows the badge when the count is 0. |
| `asChild` | `boolean` | `false` | Renders the child element with the button's classes. Use it for links that look like icon buttons. Combining it with disabled is a type error, so the code won't compile, instead of quietly doing nothing. A link can't really be disabled, so the prop is removed from the types rather than ignored when the page runs. |
| `fullWidth` | `—` |  | Left out on purpose. An icon button is always square, and stretching it would break that. |
| `wrapperClassName` | `string` |  | Classes for the focus wrapper, not the button. |
| `className` | `string` |  | Merged with the component's classes. When Tailwind utility classes clash, the later one wins. |
| `ref` | `Ref<HTMLButtonElement>` |  | Passed through to the button element. |
| `...rest` | `Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' \| 'children'>` |  | Every native button prop except aria-label. aria-label is removed from the types rather than quietly overwritten when the page runs. label is the only source of the accessible name, and an aria-label in rest would beat it. children is its own declared prop above, not part of rest. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `variant`

The fill and border treatment, Button's variants without link.

| Value | Meaning | Use when |
|---|---|---|
| `primary` (default) | Filled with the orange signal colour, with a cut corner. | The icon action is the main action in its area, like the send button of a message field. |
| `secondary` | No fill, a 1px control border, and the icon in body text that turns primary on hover, when open or when pressed. | An icon action that needs a visible edge, like a toolbar control beside a field. |
| `danger` | Filled with the hostile colour, with a cut corner. | An icon action that destroys something and cannot be undone, like a delete in a row. |
| `ghost` | No fill and no border; the icon is body text that turns primary on hover, when open or when pressed. | Toolbars, table rows and panel headers, where a border on every icon would be noise. |

### `size`

The square's side, on the shared control heights so it lines up with Button and Input. There is no xs.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | A 40px square with an 18px icon: the everyday size. | Forms, dialogs and most page content. |
| `sm` | A 32px square with a 16px icon: the smallest size this control goes. | Filter bars, toolbars, table rows and other dense layouts. |
| `lg` | A 48px square with a 20px icon. | A single main task on a sparse page, like a sign-in form or a hero search. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `showZero` | Keeps the corner count badge on screen, reading 0, when count is 0. Without it the badge hides at 0. | Zero is news in itself, like an empty queue someone is watching. Leave it off for unread counts, where no badge already means none. |
| `asChild` | Renders the one child element, such as an anchor or a router link, with the icon button’s look in place of a `<button>`, so what goes somewhere stays a real link. | An icon that goes to another page or address, like a settings link in a toolbar. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `disabled` (boolean): Turned off: it can not be used, and assistive tech says it is unavailable. Say why in text nearby.

## Combinations

Props that must not be passed together, or that only work together. Under MUST NOT and SHOULD NOT, the first prop with any prop after "with" is wrong; under MUST and SHOULD, the first prop needs one of them beside it. The same list is `combos` in `manifest/components.json`, and in a project that uses the components `npx division-ds check` reports every one held by the types or by the check.

### MUST NOT · `asChild` with `disabled`

A link cannot be disabled, so the `asChild` path removes `disabled` from the types rather than letting it do nothing. Held by the types: the wrong code does not compile.

Wrong:

```tsx
<IconButton asChild disabled label="Settings">
  <a href="/settings">
    <Settings aria-hidden="true" />
  </a>
</IconButton>
```

Right:

```tsx
<IconButton asChild label="Settings">
  <a href="/settings">
    <Settings aria-hidden="true" />
  </a>
</IconButton>
```

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the button in page order, and the focus ring appears on its unclipped wrapper; screen readers announce the label, since the icon is hidden from them. A disabled button is skipped. |
| `Shift+Tab` | Moves focus back to the stop before the button. |
| `Enter` | Clicks the button as the key goes down and runs onClick; focus stays on the button, so a toggle (aria-pressed) or a menu trigger (aria-expanded) announces its new state there. With asChild around a link it follows the link instead. |
| `Space` | Clicks the button when the key is released, with the same result as Enter; focus stays on the button. With asChild around a link, Space scrolls the page instead, as on any link. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Variants

```tsx
<IconButton label="Dismiss" variant="primary"><X aria-hidden="true" /></IconButton>
<IconButton label="Save" variant="secondary"><Settings aria-hidden="true" /></IconButton>
<IconButton label="Delete" variant="danger"><Trash2 aria-hidden="true" /></IconButton>
<IconButton label="Search" variant="ghost"><Search aria-hidden="true" /></IconButton>
```

### Sizes

```tsx
<IconButton label="Dismiss" size="sm"><X aria-hidden="true" /></IconButton>
<IconButton label="Dismiss" size="md"><X aria-hidden="true" /></IconButton>
<IconButton label="Dismiss" size="lg"><X aria-hidden="true" /></IconButton>
```

### In context

```tsx
<div className="flex items-center justify-between w-full max-w-sm">
  <p className="font-display text-sm font-semibold uppercase tracking-wide">
    Field kit checklist
  </p>
  <IconButton label="Dismiss panel" variant="ghost" size="sm">
    <X aria-hidden="true" />
  </IconButton>
</div>
```

### With a count

```tsx
<div className="flex flex-wrap items-center gap-6">
  <IconButton label="Cart" variant="secondary" count={3} countLabel={n => `${n} replicas`}>
    <ShoppingCart aria-hidden="true" />
  </IconButton>
  <IconButton label="Notifications" variant="ghost" count={128} countLabel={n => `${n} unread`}>
    <Bell aria-hidden="true" />
  </IconButton>
  <IconButton label="Notifications" variant="primary" count={7} countLabel={n => `${n} unread`}>
    <Bell aria-hidden="true" />
  </IconButton>
  <IconButton label="Cart" variant="secondary" count={0} showZero>
    <ShoppingCart aria-hidden="true" />
  </IconButton>
</div>
```

### Disabled

```tsx
<IconButton label="Next step" disabled>
  <ChevronRight aria-hidden="true" />
</IconButton>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Take icons from `lucide-react` with `aria-hidden="true"` unless the icon is the only content, so a screen reader does not read a picture name beside the label. (division-ds#icons-aria-hidden)
- **SHOULD** · Make the `label` describe the action, not the icon: ‘Dismiss alert’, not ‘X’. (icon-button#label-names-action)
- **SHOULD** · Pair it with a `Tooltip` when the icon's meaning is not obvious. (icon-button#tooltip-when-unclear)
- **SHOULD** · Stick to one icon, because two icons in a square is a dropdown, not a button. (icon-button#one-icon)
- **SHOULD** · Give a count a `countLabel` that says what is being counted, so the name reads ‘Notifications, 3 unread’ and not just a number. (icon-button#count-label-says-what)
- **SHOULD NOT** · Ship an icon button that only regular users understand. (icon-button#no-insider-icons)
- **SHOULD NOT** · Go smaller than `sm`, because 32px is already close to the 24px floor. (icon-button#no-smaller-than-sm)
- **SHOULD NOT** · Use a count for a status (online, error), because a count is a number and a status is a `Badge` with a word. (icon-button#no-count-for-status)
- **MUST NOT** · Use `variant="danger"` for a dismiss, because dismissing can be undone. (icon-button#no-danger-for-dismiss)
- **MUST NOT** · Put the count in the `label` yourself, because only `count` keeps the badge and the name always matching. (icon-button#no-count-in-label)
- **MUST NOT** · Try to disable an `asChild` link, because a link cannot be disabled; render the state you want directly instead (a plain span, or a real disabled icon button) rather than fighting the type error. (icon-button#no-disabled-as-child-link)
  - Checked by: the type checker, on `src/components/atoms/icon-button/IconButton.tsx` (TypeScript rejects it: the `asChild` props have no `disabled`, and `scripts/lib/combos.test.mjs` proves the wrong code does not compile); then lint rule `scripts/lib/props-validator.mjs` (`combination` in `division-ds check` and `validate_code`: `<IconButton asChild disabled>`, for plain JavaScript).

## Anatomy

- **Focus wrapper**: A span that isn't clipped, carrying .bevel-focus-wrap. It draws the focus ring (the outline that shows which control the keyboard is on) on :has(:focus-visible), so a mouse click doesn't show it, plus the reticle brackets (corner marks like a targeting sight) that close in on hover. It's always there and never optional.
- **Square button**: Its width is pinned to the height token, and the padding is removed.
- **Icon**: Always aria-hidden, an ARIA attribute (Accessible Rich Internet Applications, the labels that tell screen readers what things are) that hides it from screen readers. The label gives the button its name. It is 16px at sm, 18px at md and 20px at lg, unless the icon sets its own size class. On secondary and ghost it rests in text.body (a step dimmer in dark mode; in light mode text.body equals text.primary) and turns text.primary on hover, while the button is expanded (aria-expanded) or pressed (aria-pressed).
- **aria-label**: Comes from the required label prop, with the count added when there is one.
- **Count badge**: Optional. It sits on the unclipped wrapper at the top-right corner, so the bevel (the cut corners) can't slice it. Square, mono, accent.signal.fill with its ink, and ringed in the page colour so it stays visible on a primary button. It's aria-hidden because the name already says the number. Past 99 it reads 99+.
