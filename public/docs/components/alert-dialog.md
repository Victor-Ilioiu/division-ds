# AlertDialog

> Asks for confirmation before something with real consequences. It shows a question, says what will happen, and offers Cancel and the action. Screen readers announce it as an alert, a click outside won't dismiss it, and focus starts on Cancel. If the action returns a promise (a value that finishes later, such as a server call), the dialog stays open and shows it's busy until that work is done.

- **Other names:** Confirm dialog, Confirmation dialog
- Organism. Source: `src/components/organisms/alert-dialog/AlertDialog.tsx`
- Rendered docs page: `/components/alert-dialog`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Confirming an action that matters and cannot be undone, such as a delete.
- **SHOULD NOT** · Something that can be undone. Use [Toast](toast.md) instead when the action can be undone: do it, and offer Undo in a toast.
- **SHOULD NOT** · A form or a task. Use [Dialog](dialog.md) instead when the overlay holds a task or a form, not a yes-or-no question.

### Similar components

- Use [Alert](alert.md) instead when the message only informs, and the person can carry on.
- Use [ApprovalRequest](approval-request.md) instead when an assistant, not the person, is about to act outside the conversation.
- Use [SidePanel](side-panel.md) instead when the person reads or edits one item while the list it came from stays usable beside it.

## Import

```tsx
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogFooter, AlertDialogTrigger } from 'src/components/organisms/alert-dialog/AlertDialog'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open (AlertDialog)` | `boolean` |  | Whether it is open, when your code controls that (controlled mode). |
| `defaultOpen (AlertDialog)` | `boolean` | `false` | Whether it starts open, when the component tracks its own state (uncontrolled mode). |
| `onOpenChange (AlertDialog)` | `(open: boolean) => void` |  | Called on every open and close. It isn't called when someone tries to close it while the action is busy. |
| `asChild (Trigger)` | `boolean` |  | Uses its single child as the trigger instead of adding its own button. Pass a Button. |
| `ref (Trigger)` | `Ref<HTMLButtonElement>` |  | The trigger button. |
| `title (Content)` | `string` |  | Required. The question, and the name screen readers say. |
| `description (Content)` | `string` |  | Required. What confirming does. Screen readers read it as the accessible description. |
| `size (Content)` | `'sm' \| 'md'` | `'md'` | Maximum width: 24rem or 32rem (rem is a unit based on the root text size, usually 16 pixels). |
| `className (Content)` | `string` |  | Added to the panel classes. Where two Tailwind utility classes clash, the later one wins. |
| `ref (Content)` | `Ref<HTMLDivElement>` |  | The element with the role alertdialog. |
| `onPointerDownOutside / onInteractOutside (Content)` | `—` |  | Not available: a click outside never dismisses an alert dialog. |
| `className (Footer)` | `string` |  | Added to the button row classes. |
| `children (Cancel)` | `ReactNode` | `'Cancel'` | The label. Name what the person keeps, for example Keep editing. |
| `ref (Cancel)` | `Ref<HTMLButtonElement>` |  | The Cancel button, which gets focus when the dialog opens. |
| `tone (Action)` | `'hostile' \| 'default'` | `'hostile'` | hostile (the danger button) for something that can't be undone. default (the primary button) for a confirm that's safe but still matters. |
| `onClick (Action)` | `(event) => void \| Promise<unknown>` |  | Runs on confirm, then closes the dialog. If it returns a promise, the dialog stays open and busy until the promise settles: success closes it, failure keeps it open. Calling event.preventDefault() also keeps it open. |
| `loading (Action)` | `boolean` | `false` | Marks it busy from outside, for work you track yourself. It holds the dialog open the same way a pending promise does. |
| `loadingLabel (Action)` | `string` | `'Working'` | Text you can't see that screen readers announce while it's busy. |
| `ref (Action)` | `Ref<HTMLButtonElement>` |  | The action button. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `size` on `AlertDialogContent`

The panel’s maximum width. It still shrinks to fit a narrow screen.

| Value | Meaning | Use when |
|---|---|---|
| `md` (default) | Up to 32rem wide: room for a short list of what will be lost, or a field to type into. | Most confirms, and any that carry a body below the description. |
| `sm` | Up to 24rem wide: a question, one line of description and the two buttons. | The question and its description are all there is, with no body. |

### `tone` on `AlertDialogAction`

Whether the action destroys something.

| Value | Meaning | Use when |
|---|---|---|
| `hostile` (default) | The danger button: the action destroys something that cannot be undone. | Delete, remove, revoke: the item or the data is gone afterwards. |
| `default` | The primary button: the confirm matters but nothing is lost for good. | A consequential step that is safe, like publishing or sending, that still deserves a pause. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `open` (boolean): Whether it is showing, when the page controls it. Pair it with onOpenChange.
- `loading` on `AlertDialogAction` (boolean): Busy with work tracked outside the dialog: the action shows its spinner, Cancel is turned off, and the dialog stays open, as with a pending promise.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Opening puts focus on Cancel, not on the action, so a stray key cannot confirm; Tab then moves to the action and any field, and from the last one back to Cancel, never out to the page behind. |
| `Shift+Tab` | Moves focus to the previous button or field, and from Cancel round to the last one, staying inside the dialog. |
| `Enter` | Presses the focused button as the key goes down. On Cancel, the dialog closes and focus returns to whatever opened it. On the action, its onClick runs: a returned promise keeps the dialog open with the action busy and focused until it settles, then the dialog closes and focus returns to the opener, or stays on the action if the promise rejects. |
| `Space` | Presses the focused button when the key is released, with the same result as Enter on that button. |
| `Escape` | Cancels: the dialog closes without acting and focus returns to whatever opened it, the trigger or the control that held focus when it opened. While the action is busy, Escape does nothing and focus stays on the action. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Delete while the request is still running: the action button shows it's busy and the dialog waits

```tsx
const request = (fail = false) =>
  new Promise<void>((resolve, reject) =>
    window.setTimeout(() => (fail ? reject(new Error('The server did not answer.')) : resolve()), 1000)
  )

function DeleteExample() {
  const { toast } = useToast()
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="danger">Delete depot</Button>
      </AlertDialogTrigger>
      <AlertDialogContent
        title="Delete Brasov north?"
        description="Its 12 open manifests move to the unassigned queue. The depot cannot be restored."
      >
        <AlertDialogFooter>
          <AlertDialogCancel />
          <AlertDialogAction
            loadingLabel="Deleting depot"
            onClick={() => request().then(() => toast({ tone: 'ok', title: 'Depot deleted' }))}
          >
            Delete depot
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

<DeleteExample />
```

### A failed request: the dialog stays open and a toast says why

```tsx
const request = (fail = false) =>
  new Promise<void>((resolve, reject) =>
    window.setTimeout(() => (fail ? reject(new Error('The server did not answer.')) : resolve()), 1000)
  )

function FailureExample() {
  const { toast } = useToast()
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="secondary">Revoke API key</Button>
      </AlertDialogTrigger>
      <AlertDialogContent
        title="Revoke the warehouse key?"
        description="Scripts that use it stop working at once. This demo always fails, to show the dialog staying open."
        size="sm"
      >
        <AlertDialogFooter>
          <AlertDialogCancel>Keep key</AlertDialogCancel>
          <AlertDialogAction
            loadingLabel="Revoking key"
            onClick={() =>
              request(true).catch((error: Error) => {
                toast({ tone: 'hostile', title: 'Key not revoked', description: error.message })
                throw error
              })
            }
          >
            Revoke key
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

<FailureExample />
```

### A safe confirm that still has consequences, with the default tone

```tsx
function DefaultToneExample() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Publish prices</Button>
      </AlertDialogTrigger>
      <AlertDialogContent
        title="Publish the autumn prices?"
        description="Customers see them on every replica page as soon as you publish."
        size="sm"
      >
        <AlertDialogFooter>
          <AlertDialogCancel>Not yet</AlertDialogCancel>
          <AlertDialogAction tone="default">Publish</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

<DefaultToneExample />
```

### Type the name to confirm, for the costliest actions

```tsx
const request = (fail = false) =>
  new Promise<void>((resolve, reject) =>
    window.setTimeout(() => (fail ? reject(new Error('The server did not answer.')) : resolve()), 1000)
  )

const ACCOUNT = 'northfield-supply'

function TypeToConfirmExample() {
  const [typed, setTyped] = useState('')
  const matches = typed.trim() === ACCOUNT
  return (
    <AlertDialog onOpenChange={() => setTyped('')}>
      <AlertDialogTrigger asChild>
        <Button variant="danger">Delete account</Button>
      </AlertDialogTrigger>
      <AlertDialogContent
        title="Delete the account?"
        description="Its 212 orders, saved kit lists and team access are removed for good."
      >
        <FormField label="Account name" help={`Type ${ACCOUNT} to enable Delete account.`}>
          <Input
            value={typed}
            onChange={event => setTyped(event.target.value)}
            autoComplete="off"
            spellCheck={false}
            className="font-mono"
          />
        </FormField>
        <AlertDialogFooter>
          <AlertDialogCancel />
          <AlertDialogAction disabled={!matches} loadingLabel="Deleting account" onClick={() => request()}>
            Delete account
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

<TypeToConfirmExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Confirm a destructive action in an `AlertDialog`, not a `Dialog`. (division-ds#destructive-alert-dialog)
- **MUST** · Report a failed action yourself and then throw the error again, because the dialog stays open but shows nothing on its own, and the throw keeps it open for a retry or a Cancel. (alert-dialog#report-failure-and-rethrow)
- **SHOULD** · Write the title as the question, with the thing it's about: 'Delete Brasov north?', not 'Are you sure?'. (alert-dialog#title-as-question)
- **SHOULD** · Say in the description exactly what will be lost or changed, with numbers where you have them. (alert-dialog#describe-what-is-lost)
- **SHOULD** · Label the action with the verb and the thing: 'Delete depot', never 'OK' or 'Yes'. (alert-dialog#verb-and-thing-label)
- **SHOULD** · Return the promise from `onClick` for anything that calls a server, so the action goes busy, Cancel and Escape wait, and the dialog closes when the work succeeds or stays open when it fails, with no state of your own. (alert-dialog#return-the-promise)
- **SHOULD** · For something very costly, add a field asking for the name and disable the action until it matches, as in the last example. (alert-dialog#type-name-to-confirm)
- **SHOULD NOT** · Use it for something that can be undone; do the thing and offer Undo in a toast instead. (alert-dialog#no-undoable-actions)
- **SHOULD NOT** · Use it for a form or a task, because that's a `Dialog`. (alert-dialog#no-form-or-task)
- **MUST NOT** · Add a close button or close it on a click outside, because the only choices are Cancel or the action. (alert-dialog#no-close-button-or-outside-click)
  - Checked by: the type checker, on `src/components/organisms/alert-dialog/AlertDialog.tsx` (TypeScript rejects `onPointerDownOutside` and `onInteractOutside` on AlertDialogContent, so a click outside cannot be wired to close it; a close button added by hand still compiles).
- **MUST NOT** · Open a dialog or a sheet from a `DropdownMenu` item, because the item is gone by the time the overlay closes, so focus has nowhere to go. (division-ds#no-overlay-from-menu)

### Example: division-ds#destructive-alert-dialog

MUST · Confirm a destructive action in an `AlertDialog`, not a `Dialog`.

Wrong:

```tsx
<Dialog>
  <DialogContent title="Delete depot?">
    <DialogFooter>
      <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
      <Button variant="danger" onClick={remove}>Delete</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

Right:

```tsx
<AlertDialog>
  <AlertDialogContent title="Delete depot?" description="Its open manifests move to the unassigned queue.">
    <AlertDialogFooter>
      <AlertDialogCancel />
      <AlertDialogAction onClick={remove}>Delete depot</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

### Example: alert-dialog#report-failure-and-rethrow

MUST · Report a failed action yourself and then throw the error again, because the dialog stays open but shows nothing on its own, and the throw keeps it open for a retry or a Cancel.

Wrong:

```tsx
<AlertDialogAction onClick={() => remove()}>Delete</AlertDialogAction>
// remove() rejects, and nothing tells the person
```

Right:

```tsx
<AlertDialogAction onClick={() => remove().catch(error => {
  toast({ tone: 'hostile', title: 'Not deleted', description: error.message })
  throw error
})}>Delete</AlertDialogAction>
```

### Example: alert-dialog#return-the-promise

SHOULD · Return the promise from `onClick` for anything that calls a server, so the action goes busy, Cancel and Escape wait, and the dialog closes when the work succeeds or stays open when it fails, with no state of your own.

Wrong:

```tsx
const [busy, setBusy] = useState(false)
<AlertDialog open={open} onOpenChange={next => { if (!busy) setOpen(next) }}>
  ...
  <AlertDialogAction loading={busy} onClick={async event => {
    event.preventDefault(); setBusy(true); await remove(); setBusy(false); setOpen(false)
  }}>Delete</AlertDialogAction>
```

Right:

```tsx
<AlertDialogAction onClick={() => remove()}>Delete</AlertDialogAction>
```

## Anatomy

- **Scrim**: The dimmed layer over the page, coloured surface.scrim. The page under it is inert (it can't be clicked or focused) and hidden from screen readers. Unlike Dialog, clicking it does nothing: the person has to choose.
- **Surface**: The same panel as Dialog: surface.base, a strong hairline border, the corner crosshair and the M7 motion for opening and closing. Its role is alertdialog.
- **Title**: Required. The question. It's an h2 (a second-level heading) and the dialog's accessible name, the name screen readers say for it.
- **Description**: Required. What confirming does. Screen readers announce it with the title.
- **Body**: Optional. A list of what will be lost, or a field to type a name into.
- **Footer**: Cancel first, then the action. There's no close button.
