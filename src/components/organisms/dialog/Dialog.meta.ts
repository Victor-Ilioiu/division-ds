import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Dialog',
  title: 'Dialog',
  aliases: ['Modal', 'Modal dialog'],
  tier: 'organisms',
  slug: 'dialog',
  summary:
    "A panel for one focused task, shown on top of the page. The page dims and goes inert, meaning it can't be clicked or focused. Keyboard focus moves inside the dialog and stays there. Escape or the close button hands focus back to whatever opened the dialog.",
  anatomy: [
    {
      part: 'Scrim',
      description:
        "The dimmed layer over the page, coloured surface.scrim. The page under it is hidden from screen readers and can't take focus. Clicking the scrim closes the dialog.",
    },
    {
      part: 'Surface',
      description:
        "surface.base, a strong hairline border and the corner crosshair. It's opaque, so every colour on it is measured against the page. Its motion is M7: it settles in with M1, and when it closes it shrinks slightly as it fades while the scrim fades behind it.",
    },
    {
      part: 'Title',
      description:
        "Required. An h2 (a second-level heading), and the dialog's accessible name, the name screen readers say for it.",
    },
    { part: 'Description', description: 'Optional. The accessible description, which screen readers read after the name.' },
    { part: 'Body', description: 'Anything: fields, text, a list.' },
    { part: 'Footer', description: 'The actions, with the safe one first.' },
    {
      part: 'Close',
      description: 'A ghost icon button (no fill, just the icon) in the top right. It comes last when you move through with Tab.',
    },
  ],
  props: [
    { name: 'open (Dialog)', type: 'boolean', description: 'Whether it is open, when your code controls that (controlled mode).' },
    {
      name: 'defaultOpen (Dialog)',
      type: 'boolean',
      default: 'false',
      description: 'Whether it starts open, when the component tracks its own state (uncontrolled mode).',
    },
    {
      name: 'onOpenChange (Dialog)',
      type: '(open: boolean) => void',
      description: 'Called on every open and close, including Escape and a click on the scrim.',
    },
    {
      name: 'asChild (Trigger)',
      type: 'boolean',
      description: 'Uses its single child as the trigger instead of adding its own button. Pass a Button.',
    },
    {
      name: 'title (Content)',
      type: 'string',
      description: 'Required. The visible heading, and the name screen readers say.',
    },
    {
      name: 'description (Content)',
      type: 'string',
      description: 'Shown under the title. Screen readers read it as the accessible description.',
    },
    {
      name: 'size (Content)',
      type: "'xs' | 'sm' | 'md' | 'lg'",
      default: "'sm'",
      description:
        "Responsive. On a wide screen: xs is 20rem, sm 32rem, md 42rem (rem is a unit based on the root text size, usually 16 pixels), and lg takes 90% of the window width. On a phone (below 640 pixels), xs and sm stay floating cards, md fills the width inside a 16-pixel margin, and lg fills the whole screen. Pick xs for a one-line confirm, sm for a short form or decision, md for a longer form, lg for wide content such as a table.",
    },
    {
      name: 'closeLabel (Content)',
      type: 'string',
      default: "'Close'",
      description: 'What screen readers call the close button.',
    },
    {
      name: 'className (Content)',
      type: 'string',
      description: 'Added to the root classes. Where two Tailwind utility classes clash, the later one wins.',
    },
    { name: 'ref (Content)', type: 'Ref<HTMLDivElement>', description: 'The element with the role dialog.' },
    { name: 'ref (Trigger)', type: 'Ref<HTMLButtonElement>', description: 'The trigger button.' },
    {
      name: 'asChild (Close)',
      type: 'boolean',
      description: 'Uses its single child as a control that closes the dialog.',
    },
    {
      name: 'className (Footer)',
      type: 'string',
      description: 'Added to the root classes. Where two Tailwind utility classes clash, the later one wins.',
    },
  ],
  traits: [
    { id: 'open', traitType: 'state', kind: 'boolean', vocabulary: 'open' },
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      appliesTo: ['DialogContent'],
      description:
        'The panel\'s width on a wide screen, and how it behaves on a phone (below 640 pixels). Not the control heights: these are dialog widths.',
      values: [
        {
          id: 'sm',
          description: 'Up to 32rem wide. On a phone, a floating card inside a 16-pixel margin.',
          useWhen: 'A short form or a decision with a few lines of context.',
        },
        {
          id: 'xs',
          description: 'Up to 20rem wide. On a phone, a floating card inside a 16-pixel margin.',
          useWhen: 'A one-line confirm or a single field.',
        },
        {
          id: 'md',
          description: 'Up to 42rem wide. On a phone, it fills the width inside a 16-pixel margin.',
          useWhen: 'A longer form, or one with fields side by side.',
        },
        {
          id: 'lg',
          description: '90% of the window width with no cap. On a phone, it fills the whole screen, edge to edge.',
          useWhen: 'Wide content such as a table or a side-by-side comparison.',
        },
      ],
    },
  ],
  keyboard: [
    {
      key: 'Tab',
      does: 'On the trigger, the trigger takes focus like any button. Once open, focus is already inside the dialog, on its first field or button, and Tab moves to the next control in it, looping from the last back to the first; the page behind is inert and never takes focus.',
    },
    {
      key: 'Shift+Tab',
      does: 'Moves focus to the previous control inside the open dialog, looping from the first to the last.',
    },
    {
      key: 'Enter',
      does: 'On the trigger, opens the dialog and moves focus to its first field or button. Inside the dialog it acts on the focused control: it presses a button (the close button closes the dialog and returns focus to the opener) or, in a form field, submits the form.',
    },
    {
      key: 'Space',
      does: 'On the trigger, opens the dialog and moves focus to its first field or button, as Enter does. Inside, it presses the focused button or ticks the focused checkbox; in a text field it types a space.',
    },
    {
      key: 'Escape',
      does: 'Closes the dialog and returns focus to whatever opened it: the trigger, or the control that held focus when the dialog opened (a shortcut or another button). If that control is gone, focus goes to the trigger, else to the page toasts or the main region, never to the page body.',
    },
  ],
  whenToUse: [
    { level: 'should', statement: 'A focused task on top of the page, such as an edit form.' },
    {
      level: 'should-not',
      statement: 'Confirming a destructive action.',
      alternatives: [
        { to: 'AlertDialog', note: 'the person must confirm a destructive action before anything else.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A message that needs no decision.',
      alternatives: [
        { to: 'Toast', note: 'the message confirms what just happened and needs no answer.' },
      ],
    },
  ],
  alternatives: [
    { to: 'SidePanel', note: 'the person works on one item while the board or list it came from stays usable beside it.' },
    { to: 'Sheet', note: 'the overlay holds filters, navigation on a narrow screen or one item’s details, sliding in from the side.' },
  ],
  rules: [
    {
      id: 'open-from-a-control',
      level: 'must',
      statement: 'Open it from a button, a trigger or a shortcut, so focus goes back to that control when it closes.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Focus" line: an overlay hands focus back to what opened it',
        },
      ],
    },
    { sameAs: 'dialog-footer', level: 'should' },
    {
      id: 'plain-body-elements',
      level: 'should',
      statement:
        'Write the body as plain elements inside `DialogContent`, which adds the padding and sets the body text (14px, in `text.primary`), so a bare paragraph already looks right.',
    },
    {
      id: 'title-is-the-task',
      level: 'should',
      statement: "Write the title as the task: 'Edit depot', not 'Edit'.",
    },
    {
      id: 'safe-action-first',
      level: 'should',
      statement: 'Put the safe action first in the footer.',
    },
    {
      id: 'focus-panel-for-long-content',
      level: 'should',
      statement:
        'Focus the panel itself when it opens (`onOpenAutoFocus`, `tabIndex={-1}`) for long content with no field at the top, not whatever button happens to come first.',
    },
    {
      id: 'no-dialog-for-plain-message',
      level: 'should-not',
      statement: "Use one for a message that doesn't need a decision, because that's a toast.",
    },
    { sameAs: 'no-stacked-overlays', level: 'must-not' },
    { sameAs: 'no-overlay-from-menu', level: 'must-not' },
    {
      id: 'no-early-validation',
      level: 'must-not',
      statement:
        "Check an untouched field on blur, or show `ErrorSummary` before a submit, in a dialog's form, because pressing Cancel first blurs the field that has focus, and an error appearing then pushes the footer down mid-click so Cancel never closes the dialog.",
    },
  ],
}
