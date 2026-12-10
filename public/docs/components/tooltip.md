# Tooltip

> Extra text that shows on hover or focus. It never holds information people can only get there. It doesn't appear on touch screens, it goes away, and someone may never trigger it.

- Atom. Source: `src/components/atoms/tooltip/Tooltip.tsx`
- Rendered docs page: `/components/tooltip`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Extra detail on hover or focus for an element that can take focus, such as an IconButton.
- **SHOULD NOT** · The only label of a control, which belongs in its `label` prop or visible text.
- **SHOULD NOT** · The only explanation of an error, which belongs in visible text next to it.

## Import

```tsx
import { Tooltip, TooltipProvider } from 'src/components/atoms/tooltip/Tooltip'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- One <TooltipProvider> near the root of the app. AppShell and the demo layout each mount one, so a screen doesn't add its own.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `content` | `string` |  | Required. The extra text. |
| `children` | `ReactElement` |  | A single element that can take focus. |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'top'` | Which side of the trigger the content opens on. |
| `className` | `string` |  | Merged with the content’s classes. Later Tailwind utilities (the small styling classes this system uses) win. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `side`

Which side of the trigger the tooltip opens on, 2px away. It moves to the opposite side when there is no room.

| Value | Meaning | Use when |
|---|---|---|
| `top` (default) | Above the trigger, and flips below it when there is no room up there. | A hint on a control, where the content under it must stay visible. |
| `right` | To the right of the trigger, and flips to the left when there is no room there. | The trigger sits in a left-hand sidebar or rail, where a hint above or below would cover its neighbours. |
| `bottom` | Below the trigger, and flips above it when there is no room down there. | The trigger sits at the top of the page, where a hint above would be cut off. |
| `left` | To the left of the trigger, and flips to the right when there is no room there. | The trigger sits at the right-hand edge of the page, like the last control in a toolbar. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the trigger, the element you wrap, and the tooltip shows at once, with no hover delay. Moving focus on hides it again. The tooltip itself never takes focus. |
| `Escape` | Hides the tooltip without moving the pointer, as WCAG success criterion 1.4.13 requires; focus stays on the trigger. Inside a Dialog, the first Escape hides only the tooltip and the dialog stays open. |
| `Enter` | Hides the tooltip and runs the trigger’s own action (a button clicks, a link is followed). Focus stays on the trigger unless that action moves it. |
| `Space` | On a button trigger, hides the tooltip and clicks the button when the key is released. Focus stays on the trigger. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### On a button

```tsx
<Tooltip content="Sends the manifest to the depot; can't be undone once confirmed.">
  <Button>Dispatch</Button>
</Tooltip>
```

### On an icon button

```tsx
<Tooltip content="Uses the last known GPS fix, not live signal.">
  <IconButton label="Recalculate route">
    <Compass aria-hidden="true" className="w-4 h-4" />
  </IconButton>
</Tooltip>
```

### Sides

```tsx
<Tooltip content="Opens above the trigger." side="top">
  <Button variant="secondary">Top</Button>
</Tooltip>
<Tooltip content="Opens right of the trigger." side="right">
  <Button variant="secondary">Right</Button>
</Tooltip>
<Tooltip content="Opens below the trigger." side="bottom">
  <Button variant="secondary">Bottom</Button>
</Tooltip>
<Tooltip content="Opens left of the trigger." side="left">
  <Button variant="secondary">Left</Button>
</Tooltip>
```

### Keyboard

```tsx
<p className="text-sm text-[var(--color-text-secondary)] max-w-md">
  Press Tab to move to the trigger and the tooltip appears. Press Escape and it goes away,
  without you moving the pointer. That's a rule in WCAG 2.2 (the Web Content Accessibility
  Guidelines, the public rulebook for making websites usable by people with disabilities).
  Its success criterion (SC) 1.4.13 says this kind of content has to stay dismissible (you
  can close it), hoverable (you can move the pointer onto it) and persistent (it stays
  until you do).
</p>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Use it for the extra detail, never the essential one. (tooltip#extra-detail-only)
- **MUST** · Put it on an element that can take focus, because a tooltip on a `<div>` doesn't reach anyone using a keyboard. (tooltip#focusable-trigger)
- **SHOULD** · Keep it to one sentence. (tooltip#one-sentence)
- **SHOULD** · Pair it with an `IconButton` whose `label` already names the action, so the tooltip adds detail instead of repeating the name. (tooltip#pair-with-icon-button)
- **MUST NOT** · Put a tooltip on a disabled control, because it can't take focus, so nobody can reach the tooltip. (tooltip#no-tooltip-on-disabled)
- **MUST NOT** · Put interactive content inside one, because a tooltip is text only and never takes focus. (tooltip#no-interactive-content)
  - Checked by: the type checker, on `src/components/atoms/tooltip/Tooltip.tsx` (TypeScript rejects anything but a string in `content`, so a link or a button cannot go inside).
- **MUST NOT** · Use a `Tooltip` in place of that label, because a tooltip adds detail and does not name the button. (division-ds#tooltip-not-label)
  - Checked by: the type checker, on `src/components/atoms/icon-button/IconButton.tsx` (TypeScript rejects an IconButton without `label`, so a Tooltip cannot stand in for it).
- **MUST NOT** · Make it the only place an error is explained. (tooltip#no-error-only-in-tooltip)

## Anatomy

- **Provider**: Mounted once in AppShell. It sets the 300ms (millisecond) delay, and the 150ms skip window for moving between triggers.
- **Trigger**: Uses asChild, so no wrapper element is added and the focus order stays as it was.
- **Content**: Portalled, meaning it's rendered in a separate layer of the page, outside its trigger. It enters with motion token M1, is capped at 260px (pixels) wide and has the cut bottom-right corner. It's a single object with its own fill and holds nothing that takes focus, so the cut doesn't need an unclipped wrapper. The trigger, not the panel, is what takes focus.
