import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'CommandPalette',
  title: 'Command palette',
  aliases: ['Command menu', 'Command bar', 'Spotlight'],
  tier: 'organisms',
  slug: 'command-palette',
  summary:
    "Every action in one place. Press Ctrl+K anywhere, type a few letters, move with the arrow keys and press Enter. Focus (where keyboard input goes) returns to where it was, and then the command runs.",
  anatomy: [
    {
      part: 'Dialog',
      description: "Named 'Command palette', with the name hidden from view. Drawn on surface.base with the corner crosshair.",
    },
    { part: 'Search field', description: 'A combobox, a text field tied to a list of choices. Focus stays here the whole time.' },
    { part: 'Listbox', description: "Named 'Commands'. It's not there at all when nothing matches." },
    { part: 'Group', description: 'Named by its heading.' },
    { part: 'Option', description: "The active one gets the fill, and the search field points to it as its active descendant, so screen readers announce it while focus stays in the field." },
    { part: 'Count', description: "A status line hidden from view but read by screen readers: '2 commands'." },
    { part: 'Shortcut hint', description: "A Kbd that's hidden from assistive technology (screen readers and similar tools). It's for display only." },
  ],
  props: [
    { name: 'commands', type: 'Command[]', description: 'Required. Each has id, label, description (a quieter second line), group, keywords, shortcut, icon and onSelect.' },
    { name: 'open', type: 'boolean', description: 'Open state when controlled, meaning your code decides whether it is open.' },
    { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Starting open state when uncontrolled, meaning the palette keeps track of it itself.' },
    {
      name: 'onOpenChange',
      type: '(open: boolean) => void',
      description:
        "Called on every open and close, including Escape and a click on the scrim (the dimmed backdrop). If you refuse the close, the chosen command stays ready to run until the user does anything else in the palette. Closing it yourself later counts as accepting it.",
    },
    {
      name: 'shortcut',
      type: 'boolean',
      default: 'true',
      description: 'Ctrl+K or Cmd+K opens and closes the palette from anywhere.',
    },
    { name: 'label', type: 'string', default: "'Command palette'", description: "The dialog's accessible name (what a screen reader announces), hidden from view." },
    { name: 'searchLabel', type: 'string', default: "'Search commands'", description: "The search field's accessible name." },
    { name: 'placeholder', type: 'string', default: "'Type a command or search'", description: 'Shown in the empty search field.' },
    { name: 'emptyMessage', type: 'string', default: "'No matching commands'", description: 'Shown when nothing matches the search.' },
    {
      name: 'filter',
      type: '(commands: readonly Command[], query: string) => Command[]',
      default: 'filterCommands',
      description: 'Your own matching and ranking. Gets every command and the query, returns the ones to show in order; groups follow that order. The docs site search uses it to rank with the same scorer as the MCP server.',
    },
    { name: 'ref', type: 'Ref<HTMLInputElement>', description: 'The search field, while the palette is open.' },
  ],
  traits: [{ id: 'open', traitType: 'state', kind: 'boolean', vocabulary: 'open' }],
  keyboard: [
    { key: 'Tab', does: 'With the palette open, focus is in the search field and Tab keeps it there: the field is the only stop, the commands are reached with the arrow keys, and the page behind is inert. The palette has no trigger of its own; Ctrl+K or your own button opens it.' },
    { key: 'Ctrl+K', does: 'Opens the palette from anywhere on the page, with focus in an empty search field. Pressed again while it is open, closes it without running anything, and focus returns to where it was before the palette opened. A field whose own handler already used the key keeps it, and shortcut set to false turns it off. Cmd+K on a Mac.' },
    { key: 'A–Z', does: 'Typed into the search field, narrows the list to commands whose label, group or keywords hold every word typed, and highlights the first match. The number of commands left is announced; focus stays in the field.' },
    { key: 'ArrowDown', does: 'Highlights the next command, wrapping from the last to the first, and scrolls it into view. Focus stays in the search field, and a screen reader reads the highlighted command.' },
    { key: 'ArrowUp', does: 'Highlights the previous command, wrapping from the first to the last, and scrolls it into view. Focus stays in the search field, and a screen reader reads the highlighted command.' },
    { key: 'Home', does: 'Highlights the first command in the list, while there is one; focus stays in the search field, and the text cursor does not move.' },
    { key: 'End', does: 'Highlights the last command in the list, while there is one; focus stays in the search field, and the text cursor does not move.' },
    { key: 'Enter', does: 'Runs the highlighted command: the palette closes, focus goes back to where it was before the palette opened, and only then does the command run, so a command that moves focus keeps that move. With no matching commands, nothing happens.' },
    { key: 'Escape', does: 'Closes the palette without running anything and returns focus to whatever opened it: your button, or the control that held focus when Ctrl+K was pressed.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'Every action in one place behind Ctrl+K, with a visible button that opens it too.' },
    {
      level: 'should-not',
      statement: 'Searching page content.',
      alternatives: [
        { to: 'Search', note: 'the query searches the content of this page and shows the results here.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A few actions on one control.',
      alternatives: [
        { to: 'DropdownMenu', note: 'the actions belong to one control and are few.' },
      ],
    },
  ],
  rules: [
    {
      id: 'visible-open-button',
      level: 'must',
      statement:
        "Give it a visible button that opens it too, because people won't find a shortcut on its own.",
    },
    { sameAs: 'destructive-alert-dialog', level: 'must' },
    {
      id: 'verb-commands',
      level: 'should',
      statement: "Name commands as verbs: 'Go to orders', 'New shipment'.",
    },
    {
      id: 'keywords-people-type',
      level: 'should',
      statement: 'Add keywords for the words people actually type.',
    },
    {
      id: 'no-fake-shortcut-hint',
      level: 'should-not',
      statement: "Show a shortcut hint the app doesn't actually set up.",
    },
    {
      id: 'no-second-palette',
      level: 'must-not',
      statement:
        'Put more than one palette on a page, because each one listens for the same `Ctrl+K`/`Cmd+K` across the whole page, so a second one fights the first for the shortcut.',
    },
  ],
}
