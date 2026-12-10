import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Sheet',
  title: 'Sheet',
  aliases: ['Drawer', 'Side sheet', 'Offcanvas'],
  tier: 'organisms',
  slug: 'sheet',
  summary:
    "A dialog that slides in from the side and runs the full height of the screen. Use it for filters, a menu on a narrow screen, or the details of one item next to a list.",
  anatomy: [
    {
      part: 'Scrim',
      description:
        "The dimmed layer over the page, coloured surface.scrim. The page under it is hidden from screen readers and can't take focus. Clicking the scrim closes the sheet.",
    },
    {
      part: 'Surface',
      description:
        "surface.base with a strong hairline border on its inner edge. It's full height, and 24rem wide or the width of the viewport (the visible browser area) minus 2rem. A rem is a unit based on the root text size, usually 16 pixels. Its motion is M7: when it closes, it slides back off its own edge while the scrim fades.",
    },
    {
      part: 'Title',
      description:
        "Required. An h2 (a second-level heading), and the sheet's accessible name, the name screen readers say for it.",
    },
    { part: 'Description', description: 'Optional. The accessible description, which screen readers read after the name.' },
    {
      part: 'Body',
      description:
        'The part that scrolls. When it is taller than the screen it scrolls on its own, while the title and close button stay put.',
    },
    {
      part: 'Close',
      description: 'A ghost icon button (no fill, just the icon) in the top right. It comes last when you move through with Tab.',
    },
  ],
  props: [
    { name: 'open (Sheet)', type: 'boolean', description: 'Whether it is open, when your code controls that (controlled mode).' },
    {
      name: 'defaultOpen (Sheet)',
      type: 'boolean',
      default: 'false',
      description: 'Whether it starts open, when the component tracks its own state (uncontrolled mode).',
    },
    {
      name: 'onOpenChange (Sheet)',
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
      name: 'side (Content)',
      type: "'left' | 'right'",
      default: "'right'",
      description: 'Which edge the sheet slides in from and stays attached to.',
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
      description: 'Uses its single child as a control that closes the sheet.',
    },
  ],
  traits: [
    { id: 'open', traitType: 'state', kind: 'boolean', vocabulary: 'open' },
    {
      id: 'side',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'edge',
      appliesTo: ['SheetContent'],
      values: ['right', 'left'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'On the trigger, the trigger takes focus like any button. Once open, focus is already inside the sheet, on the first control in its body (or on Close when the body has none), and Tab moves to the next control, ending on Close and then looping back to the first; the page behind is inert and never takes focus.' },
    { key: 'Shift+Tab', does: 'Moves focus to the previous control inside the open sheet, looping from the first back to Close.' },
    { key: 'Enter', does: 'On the trigger, opens the sheet from its side of the screen and moves focus to its first control. Inside the sheet it acts on the focused control: on Close it closes the sheet and returns focus to whatever opened it; in a form field it submits the form.' },
    { key: 'Space', does: 'On the trigger, opens the sheet and moves focus inside, as Enter does. Inside, it presses the focused button or ticks the focused checkbox; in a text field it types a space.' },
    { key: 'Escape', does: 'Closes the sheet and returns focus to whatever opened it: the trigger, or the control that held focus when the sheet opened. If that control is gone, focus goes to the trigger, else to the page toasts or the main region, never to the page body.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'Filters, navigation on a narrow screen, or one item’s details next to a list, sliding in from the side.',
    },
    {
      level: 'should-not',
      statement: 'A short confirmation.',
      alternatives: [
        { to: 'Dialog', note: 'the overlay asks a short question or holds a small task, in the middle of the screen.' },
      ],
    },
  ],
  alternatives: [
    { to: 'SidePanel', note: 'the details stay open beside a board or list that remains usable, rather than sliding over it.' },
  ],
  rules: [
    {
      id: 'right-for-tools-left-for-nav',
      level: 'should',
      statement: 'Use the right side for tools that act on the page, and the left for navigation.',
    },
    {
      id: 'apply-at-the-end',
      level: 'should',
      statement: 'Keep the apply action at the end of the body, which is where a keyboard user gets to last.',
    },
    {
      id: 'close-on-navigation',
      level: 'should',
      statement: 'Close it after a choice that goes to another page.',
    },
    {
      id: 'toast-inside-sheet',
      level: 'may',
      statement:
        'Show a toast from inside a sheet when it helps, because it appears inside the sheet, screen readers can reach it, and Escape still closes the sheet.',
    },
    {
      id: 'no-sheet-for-confirmation',
      level: 'should-not',
      statement: "Use a sheet for a two-line confirmation, because that's a dialog.",
    },
    {
      id: 'no-sheet-only-route',
      level: 'should-not',
      statement: 'Hide the only way to reach a page inside a sheet on wide screens.',
    },
    { sameAs: 'no-stacked-overlays', level: 'must-not' },
  ],
}
