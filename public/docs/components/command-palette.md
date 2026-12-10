# CommandPalette

> Every action in one place. Press Ctrl+K anywhere, type a few letters, move with the arrow keys and press Enter. Focus (where keyboard input goes) returns to where it was, and then the command runs.

- **Other names:** Command menu, Command bar, Spotlight
- Organism. Source: `src/components/organisms/command-palette/CommandPalette.tsx`
- Rendered docs page: `/components/command-palette`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Every action in one place behind Ctrl+K, with a visible button that opens it too.
- **SHOULD NOT** · Searching page content. Use [Search](search.md) instead when the query searches the content of this page and shows the results here.
- **SHOULD NOT** · A few actions on one control. Use [DropdownMenu](dropdown-menu.md) instead when the actions belong to one control and are few.

## Import

```tsx
import { CommandPalette, filterCommands, groupCommands } from 'src/components/organisms/command-palette/CommandPalette'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `commands` | `Command[]` |  | Required. Each has id, label, description (a quieter second line), group, keywords, shortcut, icon and onSelect. |
| `open` | `boolean` |  | Open state when controlled, meaning your code decides whether it is open. |
| `defaultOpen` | `boolean` | `false` | Starting open state when uncontrolled, meaning the palette keeps track of it itself. |
| `onOpenChange` | `(open: boolean) => void` |  | Called on every open and close, including Escape and a click on the scrim (the dimmed backdrop). If you refuse the close, the chosen command stays ready to run until the user does anything else in the palette. Closing it yourself later counts as accepting it. |
| `shortcut` | `boolean` | `true` | Ctrl+K or Cmd+K opens and closes the palette from anywhere. |
| `label` | `string` | `'Command palette'` | The dialog's accessible name (what a screen reader announces), hidden from view. |
| `searchLabel` | `string` | `'Search commands'` | The search field's accessible name. |
| `placeholder` | `string` | `'Type a command or search'` | Shown in the empty search field. |
| `emptyMessage` | `string` | `'No matching commands'` | Shown when nothing matches the search. |
| `filter` | `(commands: readonly Command[], query: string) => Command[]` | `filterCommands` | Your own matching and ranking. Gets every command and the query, returns the ones to show in order; groups follow that order. The docs site search uses it to rank with the same scorer as the MCP server. |
| `ref` | `Ref<HTMLInputElement>` |  | The search field, while the palette is open. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `open` (boolean): Whether it is showing, when the page controls it. Pair it with onOpenChange.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | With the palette open, focus is in the search field and Tab keeps it there: the field is the only stop, the commands are reached with the arrow keys, and the page behind is inert. The palette has no trigger of its own; Ctrl+K or your own button opens it. |
| `Ctrl+K` | Opens the palette from anywhere on the page, with focus in an empty search field. Pressed again while it is open, closes it without running anything, and focus returns to where it was before the palette opened. A field whose own handler already used the key keeps it, and shortcut set to false turns it off. Cmd+K on a Mac. |
| `A–Z` | Typed into the search field, narrows the list to commands whose label, group or keywords hold every word typed, and highlights the first match. The number of commands left is announced; focus stays in the field. |
| `ArrowDown` | Highlights the next command, wrapping from the last to the first, and scrolls it into view. Focus stays in the search field, and a screen reader reads the highlighted command. |
| `ArrowUp` | Highlights the previous command, wrapping from the first to the last, and scrolls it into view. Focus stays in the search field, and a screen reader reads the highlighted command. |
| `Home` | Highlights the first command in the list, while there is one; focus stays in the search field, and the text cursor does not move. |
| `End` | Highlights the last command in the list, while there is one; focus stays in the search field, and the text cursor does not move. |
| `Enter` | Runs the highlighted command: the palette closes, focus goes back to where it was before the palette opened, and only then does the command run, so a command that moves focus keeps that move. With no matching commands, nothing happens. |
| `Escape` | Closes the palette without running anything and returns focus to whatever opened it: your button, or the control that held focus when Ctrl+K was pressed. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type Command = {
  id: string
  label: string
  /** A second, quieter line under the label, e.g. what a search result is for. */
  description?: string
  /** Commands with the same group are drawn together under its heading. */
  group?: string
  /** Extra words a search matches on. */
  keywords?: string[]
  /** A hint shown on the option, e.g. "N". Display only: the palette does not bind it. */
  shortcut?: string
  /** Drawn aria-hidden; the label carries the meaning. */
  icon?: ReactNode
  onSelect: () => void
}
```

```ts
export type CommandGroup = { group?: string; commands: Command[] }
```

```ts
/** Every whitespace-separated term must appear in the label, the group or a keyword, ignoring case.
 *  A label that starts with the first term ranks first; otherwise the given order holds. */
export function filterCommands(commands: readonly Command[], query: string): Command[]
```

```ts
/** Groups in the order each group first appears; order within a group is kept. */
export function groupCommands(commands: readonly Command[]): CommandGroup[]
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Store commands

```tsx
function StoreCommands() {
  const [open, setOpen] = useState(false)
  const [last, setLast] = useState('none')
  const make = (id: string, label: string, group: string, icon: ReactNode, extra: Partial<Command> = {}): Command => ({
    id,
    label,
    group,
    icon,
    onSelect: () => setLast(label),
    ...extra,
  })
  const commands = [
    make('orders', 'Go to orders', 'Navigate', <Package />, { keywords: ['sales'] }),
    make('shipments', 'Go to shipments', 'Navigate', <Truck />),
    make('returns', 'Go to returns', 'Navigate', <Inbox />),
    make('new-shipment', 'New shipment', 'Create', <Plus />, { shortcut: 'N' }),
    make('new-product', 'New product', 'Create', <Box />),
    make('invite', 'Invite a teammate', 'Account', <Users />, { keywords: ['team', 'people'] }),
    make('settings', 'Open settings', 'Account', <Settings />),
  ]
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" aria-keyshortcuts="Control+K Meta+K" onClick={() => setOpen(true)}>
        Open command palette
      </Button>
      <span aria-hidden="true" className="inline-flex gap-1">
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </span>
      <p role="status" className="font-mono text-xs text-[var(--color-text-secondary)]">
        Last command: {last}
      </p>
      <CommandPalette commands={commands} open={open} onOpenChange={setOpen} />
    </div>
  )
}

<StoreCommands />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Give it a visible button that opens it too, because people won't find a shortcut on its own. (command-palette#visible-open-button)
- **MUST** · Confirm a destructive action in an `AlertDialog`, not a `Dialog`. (division-ds#destructive-alert-dialog)
- **SHOULD** · Name commands as verbs: 'Go to orders', 'New shipment'. (command-palette#verb-commands)
- **SHOULD** · Add keywords for the words people actually type. (command-palette#keywords-people-type)
- **SHOULD NOT** · Show a shortcut hint the app doesn't actually set up. (command-palette#no-fake-shortcut-hint)
- **MUST NOT** · Put more than one palette on a page, because each one listens for the same `Ctrl+K`/`Cmd+K` across the whole page, so a second one fights the first for the shortcut. (command-palette#no-second-palette)

## Anatomy

- **Dialog**: Named 'Command palette', with the name hidden from view. Drawn on surface.base with the corner crosshair.
- **Search field**: A combobox, a text field tied to a list of choices. Focus stays here the whole time.
- **Listbox**: Named 'Commands'. It's not there at all when nothing matches.
- **Group**: Named by its heading.
- **Option**: The active one gets the fill, and the search field points to it as its active descendant, so screen readers announce it while focus stays in the field.
- **Count**: A status line hidden from view but read by screen readers: '2 commands'.
- **Shortcut hint**: A Kbd that's hidden from assistive technology (screen readers and similar tools). It's for display only.
