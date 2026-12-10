# Dialog

> A panel for one focused task, shown on top of the page. The page dims and goes inert, meaning it can't be clicked or focused. Keyboard focus moves inside the dialog and stays there. Escape or the close button hands focus back to whatever opened the dialog.

- **Other names:** Modal, Modal dialog
- Organism. Source: `src/components/organisms/dialog/Dialog.tsx`
- Rendered docs page: `/components/dialog`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A focused task on top of the page, such as an edit form.
- **SHOULD NOT** · Confirming a destructive action. Use [AlertDialog](alert-dialog.md) instead when the person must confirm a destructive action before anything else.
- **SHOULD NOT** · A message that needs no decision. Use [Toast](toast.md) instead when the message confirms what just happened and needs no answer.

### Similar components

- Use [SidePanel](side-panel.md) instead when the person works on one item while the board or list it came from stays usable beside it.
- Use [Sheet](sheet.md) instead when the overlay holds filters, navigation on a narrow screen or one item’s details, sliding in from the side.

## Import

```tsx
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogTrigger } from 'src/components/organisms/dialog/Dialog'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open (Dialog)` | `boolean` |  | Whether it is open, when your code controls that (controlled mode). |
| `defaultOpen (Dialog)` | `boolean` | `false` | Whether it starts open, when the component tracks its own state (uncontrolled mode). |
| `onOpenChange (Dialog)` | `(open: boolean) => void` |  | Called on every open and close, including Escape and a click on the scrim. |
| `asChild (Trigger)` | `boolean` |  | Uses its single child as the trigger instead of adding its own button. Pass a Button. |
| `title (Content)` | `string` |  | Required. The visible heading, and the name screen readers say. |
| `description (Content)` | `string` |  | Shown under the title. Screen readers read it as the accessible description. |
| `size (Content)` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'sm'` | Responsive. On a wide screen: xs is 20rem, sm 32rem, md 42rem (rem is a unit based on the root text size, usually 16 pixels), and lg takes 90% of the window width. On a phone (below 640 pixels), xs and sm stay floating cards, md fills the width inside a 16-pixel margin, and lg fills the whole screen. Pick xs for a one-line confirm, sm for a short form or decision, md for a longer form, lg for wide content such as a table. |
| `closeLabel (Content)` | `string` | `'Close'` | What screen readers call the close button. |
| `className (Content)` | `string` |  | Added to the root classes. Where two Tailwind utility classes clash, the later one wins. |
| `ref (Content)` | `Ref<HTMLDivElement>` |  | The element with the role dialog. |
| `ref (Trigger)` | `Ref<HTMLButtonElement>` |  | The trigger button. |
| `asChild (Close)` | `boolean` |  | Uses its single child as a control that closes the dialog. |
| `className (Footer)` | `string` |  | Added to the root classes. Where two Tailwind utility classes clash, the later one wins. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `size` on `DialogContent`

The panel's width on a wide screen, and how it behaves on a phone (below 640 pixels). Not the control heights: these are dialog widths.

| Value | Meaning | Use when |
|---|---|---|
| `sm` (default) | Up to 32rem wide. On a phone, a floating card inside a 16-pixel margin. | A short form or a decision with a few lines of context. |
| `xs` | Up to 20rem wide. On a phone, a floating card inside a 16-pixel margin. | A one-line confirm or a single field. |
| `md` | Up to 42rem wide. On a phone, it fills the width inside a 16-pixel margin. | A longer form, or one with fields side by side. |
| `lg` | 90% of the window width with no cap. On a phone, it fills the whole screen, edge to edge. | Wide content such as a table or a side-by-side comparison. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `open` (boolean): Whether it is showing, when the page controls it. Pair it with onOpenChange.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | On the trigger, the trigger takes focus like any button. Once open, focus is already inside the dialog, on its first field or button, and Tab moves to the next control in it, looping from the last back to the first; the page behind is inert and never takes focus. |
| `Shift+Tab` | Moves focus to the previous control inside the open dialog, looping from the first to the last. |
| `Enter` | On the trigger, opens the dialog and moves focus to its first field or button. Inside the dialog it acts on the focused control: it presses a button (the close button closes the dialog and returns focus to the opener) or, in a form field, submits the form. |
| `Space` | On the trigger, opens the dialog and moves focus to its first field or button, as Enter does. Inside, it presses the focused button or ticks the focused checkbox; in a text field it types a space. |
| `Escape` | Closes the dialog and returns focus to whatever opened it: the trigger, or the control that held focus when the dialog opened (a shortcut or another button). If that control is gone, focus goes to the trigger, else to the page toasts or the main region, never to the page body. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### A form in a dialog

```tsx
function FormInDialogExample() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Edit depot</Button>
      </DialogTrigger>
      <DialogContent title="Edit depot" description="Changes apply to every open manifest.">
        <div className="flex flex-col gap-4">
          <FormField label="Depot name">
            <Input defaultValue="Brasov north" />
          </FormField>
          <FormField label="Notes">
            <Textarea placeholder="Anything the driver should know." />
          </FormField>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Save</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

<FormInDialogExample />
```

### Confirm a destructive action, opened without a trigger

```tsx
function ArchiveExample() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <Button
        variant="danger"
        onClick={() => {
          setStatus('')
          setOpen(true)
        }}
      >
        Archive manifest
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent title="Archive manifest?" size="sm">
          {/* token-discipline: allow, a manifest number in copy, not a colour */}
          <p>Manifest #482 moves to the archive. It stays recoverable there for 30 days.</p>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="secondary">Keep it</Button>
            </DialogClose>
            <Button
              variant="danger"
              onClick={() => {
                setStatus('Manifest archived.')
                setOpen(false)
              }}
            >
              Archive
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p role="status" className={docsProse}>
        {status}
      </p>
    </div>
  )
}

<ArchiveExample />
```

### Sizes: xs, sm, md and lg, each responsive

```tsx
const SIZE_DEMOS = [
  { size: 'xs', label: 'Extra small', use: 'A one-line confirm.' },
  { size: 'sm', label: 'Small', use: 'A short decision with a sentence of context.' },
  { size: 'md', label: 'Medium', use: 'A form. Fills the width on a phone.' },
  { size: 'lg', label: 'Large', use: 'Wide content. Goes full screen on a phone.' },
] as const

function SizesExample() {
  return (
    <div className="flex flex-wrap gap-3">
      {SIZE_DEMOS.map(demo => (
        <Dialog key={demo.size}>
          <DialogTrigger asChild>
            <Button variant="secondary">{demo.label}</Button>
          </DialogTrigger>
          <DialogContent title={`${demo.label} dialog`} description={demo.use} size={demo.size}>
            <p>Resize the window to see how this size behaves at each width.</p>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Done</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  )
}

<SizesExample />
```

### Long content

```tsx
function LongContentExample() {
  const contentRef = useRef<HTMLDivElement>(null)
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Read shipping terms</Button>
      </DialogTrigger>
      <DialogContent
        ref={contentRef}
        title="Shipping terms"
        size="lg"
        tabIndex={-1}
        onOpenAutoFocus={event => {
          event.preventDefault()
          contentRef.current?.focus()
        }}
      >
        <div className="flex flex-col gap-4">
          <p>Orders placed before 14:00 local time ship the same day; anything after ships the next business day.</p>
          <p>Every parcel leaves in double-walled board with corner protection; ask for crate packaging on anything over 30kg.</p>
          <p>Photograph the box before opening and report damage within 48 hours; we replace or refund, never both.</p>
          <p>Unopened stock returns within 30 days for a full refund; opened stock returns for store credit only.</p>
          <p>Depots outside the primary freight lanes add one to three business days and a remote-area surcharge.</p>
          <p>A single parcel tops out at 40kg; heavier loads split automatically at checkout.</p>
          <p>Cross-border shipments carry the recipient's own duties and taxes, billed separately by the carrier.</p>
          <p>Reach the shipping desk at shipping@example.com for anything this page does not answer.</p>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

<LongContentExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Open it from a button, a trigger or a shortcut, so focus goes back to that control when it closes. (dialog#open-from-a-control)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Focus" line: an overlay hands focus back to what opened it).
- **SHOULD** · Put a dialog's actions in `DialogFooter`. (division-ds#dialog-footer)
- **SHOULD** · Write the body as plain elements inside `DialogContent`, which adds the padding and sets the body text (14px, in `text.primary`), so a bare paragraph already looks right. (dialog#plain-body-elements)
- **SHOULD** · Write the title as the task: 'Edit depot', not 'Edit'. (dialog#title-is-the-task)
- **SHOULD** · Put the safe action first in the footer. (dialog#safe-action-first)
- **SHOULD** · Focus the panel itself when it opens (`onOpenAutoFocus`, `tabIndex={-1}`) for long content with no field at the top, not whatever button happens to come first. (dialog#focus-panel-for-long-content)
- **SHOULD NOT** · Use one for a message that doesn't need a decision, because that's a toast. (dialog#no-dialog-for-plain-message)
- **MUST NOT** · Open a dialog from a dialog or a sheet from a sheet. (division-ds#no-stacked-overlays)
- **MUST NOT** · Open a dialog or a sheet from a `DropdownMenu` item, because the item is gone by the time the overlay closes, so focus has nowhere to go. (division-ds#no-overlay-from-menu)
- **MUST NOT** · Check an untouched field on blur, or show `ErrorSummary` before a submit, in a dialog's form, because pressing Cancel first blurs the field that has focus, and an error appearing then pushes the footer down mid-click so Cancel never closes the dialog. (dialog#no-early-validation)

## Anatomy

- **Scrim**: The dimmed layer over the page, coloured surface.scrim. The page under it is hidden from screen readers and can't take focus. Clicking the scrim closes the dialog.
- **Surface**: surface.base, a strong hairline border and the corner crosshair. It's opaque, so every colour on it is measured against the page. Its motion is M7: it settles in with M1, and when it closes it shrinks slightly as it fades while the scrim fades behind it.
- **Title**: Required. An h2 (a second-level heading), and the dialog's accessible name, the name screen readers say for it.
- **Description**: Optional. The accessible description, which screen readers read after the name.
- **Body**: Anything: fields, text, a list.
- **Footer**: The actions, with the safe one first.
- **Close**: A ghost icon button (no fill, just the icon) in the top right. It comes last when you move through with Tab.
