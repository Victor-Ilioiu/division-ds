# Toast

> A short message that pops up, stays a few seconds and goes away. Hostile toasts (errors) interrupt and stay longer. Everything else waits its turn.

- **Other names:** Snackbar
- Molecule. Source: `src/components/molecules/toast/Toast.tsx`
- Rendered docs page: `/components/toast`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Confirming something the person just did, for a few seconds, such as Saved or Copied.
- **SHOULD NOT** · The only copy of important information. Use [Alert](alert.md) instead when the message has to stay on the page until it is dealt with.
- **SHOULD NOT** · A change the page already shows, where a toast would say it twice.

### Similar components

- Use [Dialog](dialog.md) instead when the person has to answer or finish a task before going on.
- Use [AlertDialog](alert-dialog.md) instead when the action cannot be undone and needs a yes first.

## Import

```tsx
import { Toaster, useToast } from 'src/components/molecules/toast/Toast'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- One <Toaster> near the root of the app, wrapped around everything that calls useToast(). AppShell and the demo layout each mount one. Outside it, useToast() throws an error.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title (ToastOptions)` | `string` |  | Required. Screen readers hear the tone word before it. |
| `description (ToastOptions)` | `string` |  | Optional body text. |
| `tone (ToastOptions)` | `'info' \| 'ok' \| 'warning' \| 'hostile'` | `'info'` | Which colour, icon and word the toast has. |
| `duration (ToastOptions)` | `number` | `5000` | How many milliseconds before it goes away on its own. 8000 for hostile. |
| `action (ToastOptions)` | `{ label: string; altText: string; onAction: () => void }` |  | Optional. Radix (the library the toast is built on) requires altText: what to do somewhere else if someone can't reach the toast in time. |
| `replace (ToastOptions)` | `string` |  | Optional. Closes any open toast raised with the same string as this one opens, so an action repeated quickly ("Alert acknowledged" three times) shows one toast instead of a stack. |
| `useToast()` | `{ toast: (options: ToastOptions) => string; dismiss: (id: string) => void }` |  | Shows a toast (and returns its id) or closes one. Throws an error outside a Toaster. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `tone` on `ToastOptions`

The status of what just happened: the toast’s border, icon and spoken word. A hostile toast stays longer (8 seconds against 5) and interrupts a screen reader.

| Value | Meaning | Use when |
|---|---|---|
| `info` (default) | In progress, or neutral news: syncing, scheduled, a tip. | Something is happening or worth knowing, and it is neither good nor bad. |
| `ok` | Done or healthy: paid, delivered, passing, connected. | A task finished, or a system is working as it should. |
| `warning` | Degraded or needs attention, while still working: payment due soon, slow sync, low stock. | Someone should look soon, and nothing has failed yet. |
| `hostile` | Failed or destructive: a declined payment, a failed deploy, a delete that cannot be undone. | Something broke or was refused, or the action destroys data. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `F8` | From anywhere on the page, moves focus to the notification region in the corner, which pauses every toast timer there while focus stays in it. The next Tab goes to the newest toast. |
| `Tab` | Moves into the toasts newest first: each toast itself is a stop, then its action, then its Dismiss notification button, then the next older toast. Past the oldest, focus leaves the region. A toast with focus in it does not time out. Toasts shown inside a dialog or sheet sit inside its focus loop. |
| `Shift+Tab` | Moves back through the toasts in the opposite order, oldest towards newest, and out of the region before the newest. |
| `Enter` | On the action, runs onAction and closes the toast; on Dismiss notification, closes it. Either way focus goes back to the element that had it before it entered the toasts; if that element is gone, focus falls back to the page itself. |
| `Space` | On the action or Dismiss notification, does what Enter does when the key is released, with the same return of focus. |
| `Escape` | With focus in a toast, closes that toast and sends focus back to the element that had it before it entered the toasts, or to the page itself if that element is gone. With focus elsewhere on the page, closes the newest toast and focus stays where it is; a held Escape that repeats after closing a dialog closes no toast. While a dialog or sheet is open with focus inside it, Escape closes the dialog or sheet and the toast stays. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type ToastOptions = {
  title: string
  description?: string
  tone?: Tone
  /** ms before it leaves on its own. Default 5000; 8000 for hostile. */
  duration?: number
  /** Radix requires altText: the way to do the same thing for someone who cannot reach the toast
   *  before it leaves. */
  action?: { label: string; altText: string; onAction: () => void }
  /** Any open toast raised with the same string closes as this one opens, so a repeated action
   *  ("Alert acknowledged" three times) shows one toast, not a stack over the page. */
  replace?: string
}
```

```ts
export function useToast(): ToastApi
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Tones

```tsx
function TonesExample() {
  const { toast } = useToast()

  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="secondary" size="sm" onClick={() => toast({ title: 'Depot hours changed', tone: 'info' })}>
        Info
      </Button>
      <Button variant="secondary" size="sm" onClick={() => toast({ title: 'Manifest saved', tone: 'ok' })}>
        Ok
      </Button>
      <Button variant="secondary" size="sm" onClick={() => toast({ title: 'Depot closes early', tone: 'warning' })}>
        Warning
      </Button>
      <Button variant="secondary" size="sm" onClick={() => toast({ title: 'Sync failed', tone: 'hostile' })}>
        Hostile
      </Button>
    </div>
  )
}

<TonesExample />
```

### With a description

```tsx
function WithDescriptionExample() {
  const { toast } = useToast()

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={() => toast({ title: 'Manifest saved', description: 'Twelve items, filed to Brasov north.', tone: 'ok' })}
    >
      Save manifest
    </Button>
  )
}

<WithDescriptionExample />
```

### With an action

```tsx
function WithActionExample() {
  const { toast } = useToast()

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={() =>
        toast({
          title: 'Item removed',
          action: {
            label: 'Undo',
            altText: 'Undo from the manifest history',
            onAction: () => toast({ title: 'Item restored', tone: 'ok' }),
          },
        })
      }
    >
      Remove item
    </Button>
  )
}

<WithActionExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Give every action an `altText` that says where else it can be done. (toast#action-alt-text)
  - Checked by: the type checker, on `src/components/molecules/toast/Toast.tsx` (TypeScript rejects an `action` with no `altText`; it does not read whether the text says where else it can be done).
- **MUST** · Move focus to what changed yourself when an action changes the page (Undo puts a row back), because after an action runs focus goes back to where it was before it entered the toast. (toast#focus-to-change)
- **SHOULD** · Use a toast to confirm something the person just did. (toast#confirm-what-they-did)
- **SHOULD** · Keep the title under about six words. (toast#short-title)
- **MAY** · Raise a toast while a dialog or panel is open, because it shows inside the innermost open overlay and moves back to the page corner when that closes, except under an `AlertDialog`, whose toasts always show in the page corner above the scrim (the dimmed layer behind the dialog). (toast#toast-in-overlay)
- **SHOULD NOT** · Show a toast for a change the page already shows. (toast#no-toast-for-visible-change)
- **SHOULD NOT** · Line up more than three toasts at once. (toast#no-more-than-three)
- **MUST NOT** · Mount a second `Toaster` or `TooltipProvider`. (division-ds#one-provider-each)
- **MUST NOT** · Put the only copy of anything in a `Toast`, because it leaves; a message that has to stay is an `Alert` in the page. (division-ds#toast-not-only-copy)

### Example: division-ds#one-provider-each

MUST NOT · Mount a second `Toaster` or `TooltipProvider`.

Wrong:

```tsx
function SettingsForm() {
  return (
    <Toaster>
      <Form />
    </Toaster>
  )
}
```

Right:

```tsx
// once, at the root
<Toaster>
  <App />
</Toaster>

// anywhere below it
const { toast } = useToast()
toast({ title: 'Settings saved', tone: 'ok' })
```

## Anatomy

- **Toaster**: The provider and the viewport, mounted once in the app shell.
- **Viewport**: The area where toasts appear: bottom right, 360px (pixels) wide, full width on a phone. Pressing F8 moves focus into it.
- **Toast**: Built like Alert, on the sunken surface: icon, tone word, title, description, action and a close button. Hovering over it pauses its timer too.
- **Action**: Optional. Needs altText, which says how to do the same thing somewhere else.
