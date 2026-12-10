import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'AlertDialog',
  title: 'Alert dialog',
  aliases: ['Confirm dialog', 'Confirmation dialog'],
  tier: 'organisms',
  slug: 'alert-dialog',
  summary:
    "Asks for confirmation before something with real consequences. It shows a question, says what will happen, and offers Cancel and the action. Screen readers announce it as an alert, a click outside won't dismiss it, and focus starts on Cancel. If the action returns a promise (a value that finishes later, such as a server call), the dialog stays open and shows it's busy until that work is done.",
  anatomy: [
    {
      part: 'Scrim',
      description:
        "The dimmed layer over the page, coloured surface.scrim. The page under it is inert (it can't be clicked or focused) and hidden from screen readers. Unlike Dialog, clicking it does nothing: the person has to choose.",
    },
    {
      part: 'Surface',
      description:
        'The same panel as Dialog: surface.base, a strong hairline border, the corner crosshair and the M7 motion for opening and closing. Its role is alertdialog.',
    },
    {
      part: 'Title',
      description:
        "Required. The question. It's an h2 (a second-level heading) and the dialog's accessible name, the name screen readers say for it.",
    },
    { part: 'Description', description: 'Required. What confirming does. Screen readers announce it with the title.' },
    { part: 'Body', description: 'Optional. A list of what will be lost, or a field to type a name into.' },
    { part: 'Footer', description: "Cancel first, then the action. There's no close button." },
  ],
  props: [
    {
      name: 'open (AlertDialog)',
      type: 'boolean',
      description: 'Whether it is open, when your code controls that (controlled mode).',
    },
    {
      name: 'defaultOpen (AlertDialog)',
      type: 'boolean',
      default: 'false',
      description: 'Whether it starts open, when the component tracks its own state (uncontrolled mode).',
    },
    {
      name: 'onOpenChange (AlertDialog)',
      type: '(open: boolean) => void',
      description: "Called on every open and close. It isn't called when someone tries to close it while the action is busy.",
    },
    {
      name: 'asChild (Trigger)',
      type: 'boolean',
      description: 'Uses its single child as the trigger instead of adding its own button. Pass a Button.',
    },
    { name: 'ref (Trigger)', type: 'Ref<HTMLButtonElement>', description: 'The trigger button.' },
    { name: 'title (Content)', type: 'string', description: 'Required. The question, and the name screen readers say.' },
    {
      name: 'description (Content)',
      type: 'string',
      description: 'Required. What confirming does. Screen readers read it as the accessible description.',
    },
    {
      name: 'size (Content)',
      type: "'sm' | 'md'",
      default: "'md'",
      description: 'Maximum width: 24rem or 32rem (rem is a unit based on the root text size, usually 16 pixels).',
    },
    {
      name: 'className (Content)',
      type: 'string',
      description: 'Added to the panel classes. Where two Tailwind utility classes clash, the later one wins.',
    },
    { name: 'ref (Content)', type: 'Ref<HTMLDivElement>', description: 'The element with the role alertdialog.' },
    {
      name: 'onPointerDownOutside / onInteractOutside (Content)',
      type: '—',
      description: "Not available: a click outside never dismisses an alert dialog.",
    },
    { name: 'className (Footer)', type: 'string', description: 'Added to the button row classes.' },
    {
      name: 'children (Cancel)',
      type: 'ReactNode',
      default: "'Cancel'",
      description: 'The label. Name what the person keeps, for example Keep editing.',
    },
    { name: 'ref (Cancel)', type: 'Ref<HTMLButtonElement>', description: 'The Cancel button, which gets focus when the dialog opens.' },
    {
      name: 'tone (Action)',
      type: "'hostile' | 'default'",
      default: "'hostile'",
      description:
        "hostile (the danger button) for something that can't be undone. default (the primary button) for a confirm that's safe but still matters.",
    },
    {
      name: 'onClick (Action)',
      type: '(event) => void | Promise<unknown>',
      description:
        "Runs on confirm, then closes the dialog. If it returns a promise, the dialog stays open and busy until the promise settles: success closes it, failure keeps it open. Calling event.preventDefault() also keeps it open.",
    },
    {
      name: 'loading (Action)',
      type: 'boolean',
      default: 'false',
      description: "Marks it busy from outside, for work you track yourself. It holds the dialog open the same way a pending promise does.",
    },
    {
      name: 'loadingLabel (Action)',
      type: 'string',
      default: "'Working'",
      description: "Text you can't see that screen readers announce while it's busy.",
    },
    { name: 'ref (Action)', type: 'Ref<HTMLButtonElement>', description: 'The action button.' },
  ],
  traits: [
    { id: 'open', traitType: 'state', kind: 'boolean', vocabulary: 'open' },
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      appliesTo: ['AlertDialogContent'],
      description: 'The panel’s maximum width. It still shrinks to fit a narrow screen.',
      values: [
        {
          id: 'md',
          description: 'Up to 32rem wide: room for a short list of what will be lost, or a field to type into.',
          useWhen: 'Most confirms, and any that carry a body below the description.',
        },
        {
          id: 'sm',
          description: 'Up to 24rem wide: a question, one line of description and the two buttons.',
          useWhen: 'The question and its description are all there is, with no body.',
        },
      ],
    },
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'action-tone',
      appliesTo: ['AlertDialogAction'],
      values: [
        {
          id: 'hostile',
          description: 'The danger button: the action destroys something that cannot be undone.',
          useWhen: 'Delete, remove, revoke: the item or the data is gone afterwards.',
        },
        {
          id: 'default',
          description: 'The primary button: the confirm matters but nothing is lost for good.',
          useWhen: 'A consequential step that is safe, like publishing or sending, that still deserves a pause.',
        },
      ],
    },
    {
      id: 'loading',
      traitType: 'state',
      kind: 'boolean',
      appliesTo: ['AlertDialogAction'],
      description:
        'Busy with work tracked outside the dialog: the action shows its spinner, Cancel is turned off, and the dialog stays open, as with a pending promise.',
    },
  ],
  keyboard: [
    {
      key: 'Tab',
      does: 'Opening puts focus on Cancel, not on the action, so a stray key cannot confirm; Tab then moves to the action and any field, and from the last one back to Cancel, never out to the page behind.',
    },
    {
      key: 'Shift+Tab',
      does: 'Moves focus to the previous button or field, and from Cancel round to the last one, staying inside the dialog.',
    },
    {
      key: 'Enter',
      does: 'Presses the focused button as the key goes down. On Cancel, the dialog closes and focus returns to whatever opened it. On the action, its onClick runs: a returned promise keeps the dialog open with the action busy and focused until it settles, then the dialog closes and focus returns to the opener, or stays on the action if the promise rejects.',
    },
    {
      key: 'Space',
      does: 'Presses the focused button when the key is released, with the same result as Enter on that button.',
    },
    {
      key: 'Escape',
      does: 'Cancels: the dialog closes without acting and focus returns to whatever opened it, the trigger or the control that held focus when it opened. While the action is busy, Escape does nothing and focus stays on the action.',
    },
  ],
  whenToUse: [
    { level: 'should', statement: 'Confirming an action that matters and cannot be undone, such as a delete.' },
    {
      level: 'should-not',
      statement: 'Something that can be undone.',
      alternatives: [
        { to: 'Toast', note: 'the action can be undone: do it, and offer Undo in a toast.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A form or a task.',
      alternatives: [
        { to: 'Dialog', note: 'the overlay holds a task or a form, not a yes-or-no question.' },
      ],
    },
  ],
  alternatives: [
    { to: 'Alert', note: 'the message only informs, and the person can carry on.' },
    { to: 'ApprovalRequest', note: 'an assistant, not the person, is about to act outside the conversation.' },
    { to: 'SidePanel', note: 'the person reads or edits one item while the list it came from stays usable beside it.' },
  ],
  rules: [
    {
      sameAs: 'destructive-alert-dialog',
      level: 'must',
      example: {
        wrong: `<Dialog>
  <DialogContent title="Delete depot?">
    <DialogFooter>
      <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
      <Button variant="danger" onClick={remove}>Delete</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
        right: `<AlertDialog>
  <AlertDialogContent title="Delete depot?" description="Its open manifests move to the unassigned queue.">
    <AlertDialogFooter>
      <AlertDialogCancel />
      <AlertDialogAction onClick={remove}>Delete depot</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
      },
    },
    {
      id: 'report-failure-and-rethrow',
      level: 'must',
      statement:
        'Report a failed action yourself and then throw the error again, because the dialog stays open but shows nothing on its own, and the throw keeps it open for a retry or a Cancel.',
      example: {
        wrong: `<AlertDialogAction onClick={() => remove()}>Delete</AlertDialogAction>
// remove() rejects, and nothing tells the person`,
        right: `<AlertDialogAction onClick={() => remove().catch(error => {
  toast({ tone: 'hostile', title: 'Not deleted', description: error.message })
  throw error
})}>Delete</AlertDialogAction>`,
      },
    },
    {
      id: 'title-as-question',
      level: 'should',
      statement:
        "Write the title as the question, with the thing it's about: 'Delete Brasov north?', not 'Are you sure?'.",
    },
    {
      id: 'describe-what-is-lost',
      level: 'should',
      statement:
        'Say in the description exactly what will be lost or changed, with numbers where you have them.',
    },
    {
      id: 'verb-and-thing-label',
      level: 'should',
      statement: "Label the action with the verb and the thing: 'Delete depot', never 'OK' or 'Yes'.",
    },
    {
      id: 'return-the-promise',
      level: 'should',
      statement:
        'Return the promise from `onClick` for anything that calls a server, so the action goes busy, Cancel and Escape wait, and the dialog closes when the work succeeds or stays open when it fails, with no state of your own.',
      example: {
        wrong: `const [busy, setBusy] = useState(false)
<AlertDialog open={open} onOpenChange={next => { if (!busy) setOpen(next) }}>
  ...
  <AlertDialogAction loading={busy} onClick={async event => {
    event.preventDefault(); setBusy(true); await remove(); setBusy(false); setOpen(false)
  }}>Delete</AlertDialogAction>`,
        right: `<AlertDialogAction onClick={() => remove()}>Delete</AlertDialogAction>`,
      },
    },
    {
      id: 'type-name-to-confirm',
      level: 'should',
      statement:
        'For something very costly, add a field asking for the name and disable the action until it matches, as in the last example.',
    },
    {
      id: 'no-undoable-actions',
      level: 'should-not',
      statement: 'Use it for something that can be undone; do the thing and offer Undo in a toast instead.',
    },
    {
      id: 'no-form-or-task',
      level: 'should-not',
      statement: "Use it for a form or a task, because that's a `Dialog`.",
    },
    {
      id: 'no-close-button-or-outside-click',
      level: 'must-not',
      statement:
        'Add a close button or close it on a click outside, because the only choices are Cancel or the action.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/organisms/alert-dialog/AlertDialog.tsx',
          note: 'TypeScript rejects `onPointerDownOutside` and `onInteractOutside` on AlertDialogContent, so a click outside cannot be wired to close it; a close button added by hand still compiles',
        },
      ],
    },
    { sameAs: 'no-overlay-from-menu', level: 'must-not' },
  ],
}
