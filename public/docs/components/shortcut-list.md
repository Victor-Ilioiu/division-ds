# ShortcutList

> Keyboard shortcuts in named groups. Each row is a label and its keys as Kbd caps: "G then W" for keys pressed one after another, "Ctrl + K" for keys pressed together. With onEdit, every row gets an Edit button, for a settings page where shortcuts can be changed.

- **Other names:** Keyboard shortcuts
- Molecule. Source: `src/components/molecules/shortcut-list/ShortcutList.tsx`
- Rendered docs page: `/components/shortcut-list`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Listing an app's shortcuts, in a help overlay or on a settings page.
- **SHOULD NOT** · One shortcut beside its action. Use [Kbd](kbd.md) instead when the shortcut sits next to the one action it triggers.

## Import

```tsx
import { ShortcutList } from 'src/components/molecules/shortcut-list/ShortcutList'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `groups` | `ShortcutGroup[]` |  | Required. The groups in order. Each group has title (its heading, unique within the list) and shortcuts. Each shortcut has id (unique across the list; onEdit gets it), label (what it does: "Go to Work"), keys and, optionally, description (one more line under the label). keys is a list of steps, each a chord of keys pressed together: [['G'], ['W']] is G then W, [['Ctrl', 'K']] is Ctrl + K, and an empty list shows 'Not set' in text.secondary. |
| `onEdit` | `(id: string) => void` |  | Adds an Edit button to every row. Open your own key recorder from it, and pass back the new keys. |
| `headingLevel` | `2 \| 3 \| 4` | `3` | The level of the group titles: 3 under a dialog title, 2 under a page title. |
| `className` | `string` |  | Merged with the root's classes. When Tailwind utility classes clash, the later one wins. |
| `ref` | `Ref<HTMLDivElement>` |  | The root div. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `headingLevel`

Which heading element each group title renders. The look stays the same at every level; pick the one below the title the list sits under.

| Value | Meaning | Use when |
|---|---|---|
| `3` (default) | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | The list sits under a dialog title or a section heading. The usual case. |
| `2` | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | The list sits directly under a page title, such as a PageHeader. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through the Edit buttons, one per row in list order, when onEdit is set. Without onEdit there are none, and the list, its headings and its keys are never stops. |
| `Enter` | On an Edit button, runs onEdit with that row's id as the key goes down. Focus stays on the button until your edit UI moves it. |
| `Space` | On an Edit button, runs onEdit with that row's id when the key is released. Focus stays on the button until your edit UI moves it. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type Shortcut = {
  /** Handed to onEdit. Unique across the whole list. */
  id: string
  /** What the shortcut does: "Go to Work". */
  label: string
  /** One line more, when the label needs it. */
  description?: string
  /** Steps pressed one after another, each a chord of keys pressed together.
   *  `[['G'], ['W']]` is "G then W"; `[['Ctrl', 'K']]` is "Ctrl + K". Empty, the row says "Not set". */
  keys: string[][]
}
```

```ts
export type ShortcutGroup = {
  /** The group's heading, and its React key: unique within the list. */
  title: string
  shortcuts: Shortcut[]
}
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Sequences and chords, in groups

```tsx
const GROUPS: ShortcutListProps['groups'] = [
  {
    title: 'Go to',
    shortcuts: [
      { id: 'go-work', label: 'Work', keys: [['G'], ['W']] },
      { id: 'go-agents', label: 'Agents', keys: [['G'], ['A']] },
      { id: 'go-docs', label: 'Docs', description: 'Project notes, specs and commands', keys: [['G'], ['D']] },
    ],
  },
  {
    title: 'Anywhere',
    shortcuts: [
      { id: 'palette', label: 'Open the command palette', keys: [['Ctrl', 'K']] },
      { id: 'chat', label: 'Open the chat', keys: [['Ctrl', 'Shift', 'L']] },
      { id: 'help', label: 'Show these shortcuts', keys: [['?']] },
    ],
  },
]

<ShortcutList groups={GROUPS} className="w-full max-w-xl" />
```

### With onEdit: an Edit button on every row

```tsx
const GROUPS: ShortcutListProps['groups'] = [
  {
    title: 'Go to',
    shortcuts: [
      { id: 'go-work', label: 'Work', keys: [['G'], ['W']] },
      { id: 'go-agents', label: 'Agents', keys: [['G'], ['A']] },
      { id: 'go-docs', label: 'Docs', description: 'Project notes, specs and commands', keys: [['G'], ['D']] },
    ],
  },
  {
    title: 'Anywhere',
    shortcuts: [
      { id: 'palette', label: 'Open the command palette', keys: [['Ctrl', 'K']] },
      { id: 'chat', label: 'Open the chat', keys: [['Ctrl', 'Shift', 'L']] },
      { id: 'help', label: 'Show these shortcuts', keys: [['?']] },
    ],
  },
]

function EditableExample() {
  const [editing, setEditing] = useState<string | null>(null)
  const label = GROUPS.flatMap(group => group.shortcuts).find(shortcut => shortcut.id === editing)?.label
  return (
    <div className="flex flex-col gap-3 w-full max-w-xl">
      <ShortcutList groups={GROUPS} onEdit={setEditing} />
      <p role="status" className="min-h-6 text-sm text-[var(--color-text-secondary)]">
        {label ? `Press the new keys for “${label}”.` : ''}
      </p>
    </div>
  )
}

<EditableExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Write each key the way the keyboard prints it: Ctrl, Shift, Esc, K. (shortcut-list#keys-as-printed)
- **SHOULD** · Group by where the shortcut works or what it does: "Go to", "Anywhere", "In a list". (shortcut-list#group-by-scope)
- **SHOULD** · Set `headingLevel` to fit the page: 3 inside a `Dialog`, 2 under a `PageHeader`. (shortcut-list#heading-level-fits-page)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line: section headings continue the outline, no level skipped).
- **SHOULD NOT** · Put a whole chord in one key string (`['Ctrl+K']`); give each key its own entry, so each gets a cap. (shortcut-list#no-chord-in-one-key)
- **SHOULD NOT** · List shortcuts that only work on another screen without saying where, in the group title or the description. (shortcut-list#no-unscoped-shortcuts)

## Anatomy

- **Group title**: A heading (h3 by default) in the label role: mono, uppercase, 11px, text.secondary.
- **List**: One dl per group. Each row is a div holding a dt and its dd elements, with a hairline above it.
- **Label**: The dt, body text in text.primary. An optional description sits under it in text.secondary, as a second dd.
- **Keys**: A dd on the right: a Kbd per key, "+" between keys pressed together and "then" between steps, both as real text. With no keys, "Not set" in text.secondary.
- **Edit button**: With onEdit, a small ghost Button after the keys, named "Edit shortcut for <label>".
