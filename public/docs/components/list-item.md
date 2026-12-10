# ListItem

> One row of a list: something at the start (a picture or icon), a title and description, extra details on the right, and actions at the end. A row that goes somewhere is one real link or button stretched over the whole row. Its actions sit beside it, never inside it.

- **Other names:** List row
- **Also on this page:** `List`
- Molecule. Source: `src/components/molecules/list-item/ListItem.tsx`
- Rendered docs page: `/components/list-item`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A row people scan in a List, with media, a title, meta and one or two actions.
- **SHOULD NOT** · Data people compare across columns. Use [DataTable](data-table.md) instead when people compare or sort values across columns.

### Similar components

- Use [LogFeed](log-feed.md) instead when the entries are a read-only stream of recent events, each with its time.

## Import

```tsx
import { List, ListItem } from 'src/components/molecules/list-item/ListItem'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- A <List> around the rows (a ul with role="list"), or as="div" on a row that stands alone.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `ReactNode` |  | Required. The main line, and the name screen readers give the row’s link or button. |
| `description` | `ReactNode` |  | A second line under the title, in secondary text. |
| `media` | `ReactNode` |  | Something at the start of the row: an Avatar, an icon (hidden from screen readers with aria-hidden), a thumbnail. |
| `meta` | `ReactNode` |  | Right-aligned text in the data font (mono, tabular figures): a time, a price, a count. |
| `actions` | `ReactNode` |  | Controls at the end. Each one can still be focused and clicked on its own. |
| `bar` | `{ value: number; max: number; color?: CategoryColor; scale?: 'linear' \| 'log' }` |  | A 2px bar along the bottom of the row (the MeterRow bar), for a value against a max. Decorative: say the value in meta too. |
| `href` | `string` |  | Makes the row one link to this address, named by the title. |
| `renderLink` | `(props: LinkRenderProps) => ReactNode` | `a plain <a>` | Draws the row link when href is set. Pass your router's link here. It has to pass className through. |
| `onActivate` | `() => void` |  | Makes the row one button, named by the title. Ignored when href is set. |
| `as` | `'li' \| 'div'` | `'li'` | li inside a List. div for a row on its own. |
| `dividers (List)` | `boolean` | `true` | A thin line between rows. |
| `className` | `string` |  | Extra CSS classes, merged with the outer element's own classes on List or ListItem. |
| `ref` | `Ref<HTMLElement>` |  | Passed through to the ul (List) or the row element (ListItem). |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `as`

Which element it renders as its root. The look stays the same; the element is for the page structure.

| Value | Meaning | Use when |
|---|---|---|
| `li` (default) | A list item, so assistive tech counts it as one of the rows in the List. | The row sits inside a List, which is the usual case. |
| `div` | A plain container with no list meaning, so the row can stand outside a list. | A single row on its own, not inside a List. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `dividers` on `List` | A thin hairline between rows. On by default. | Keep it on for most lists. Turn it off when the rows already have their own borders or spacing that separates them. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the row's title (a link with href, a button with onActivate), then to each of its actions, then on to the next row. A row with neither has no stop of its own; only its actions are stops. |
| `Enter` | On a link row: follows the link. On a button row: runs onActivate as the key goes down, and focus stays on the title. Actions keep their own keys, and pressing one never activates the row. |
| `Space` | On a button row: runs onActivate when the key is released, and focus stays on the title. On a link row, Space scrolls the page instead, as on any link. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Sessions: plain rows with one action each

```tsx
function DeviceIcon({ icon: Icon }: { icon: typeof Monitor }) {
  return (
    <span className="flex size-9 items-center justify-center border border-[var(--color-border-hairline-strong)] text-[var(--color-text-secondary)]">
      <Icon aria-hidden="true" className="size-4" />
    </span>
  )
}

function SessionsExample() {
  const [sessions, setSessions] = useState([
    { id: 'win', device: 'Chrome on Windows', where: 'Brasov, Romania', when: 'Now', icon: Monitor },
    { id: 'ios', device: 'Safari on iPhone', where: 'Brasov, Romania', when: '2 h ago', icon: Smartphone },
    { id: 'tab', device: 'Firefox on Android tablet', where: 'Cluj-Napoca, Romania', when: '3 d ago', icon: Tablet },
  ])
  return (
    <div className="w-full max-w-xl">
      <List aria-label="Signed-in sessions">
        {sessions.map(session => (
          <ListItem
            key={session.id}
            media={<DeviceIcon icon={session.icon} />}
            title={session.device}
            description={session.where}
            meta={session.when}
            actions={
              session.id === 'win' ? (
                <Badge tone="ok">This device</Badge>
              ) : (
                <Button
                  size="sm"
                  variant="secondary"
                  aria-label={`Sign out of ${session.device}`}
                  onClick={() => setSessions(all => all.filter(s => s.id !== session.id))}
                >
                  Sign out
                </Button>
              )
            }
          />
        ))}
      </List>
    </div>
  )
}

<SessionsExample />
```

### Notifications: each row one link, with an archive action beside it

```tsx
<div className="w-full max-w-xl">
  <List aria-label="Notifications">
    <ListItem
      className="px-2"
      title="Order 1042 shipped"
      description="Your carbine replica left the depot."
      meta="09:14"
      href="#order-1042"
      actions={
        <IconButton label="Archive: Order 1042 shipped" variant="ghost" size="sm">
          <Archive />
        </IconButton>
      }
    />
    <ListItem
      className="px-2"
      title="Back in stock"
      description="The holo sight on your wishlist is available again."
      meta="Yesterday"
      href="#wishlist"
      actions={
        <IconButton label="Archive: Back in stock" variant="ghost" size="sm">
          <Archive />
        </IconButton>
      }
    />
    <ListItem
      className="px-2"
      title="Training moved"
      description="Saturday’s training starts at 10:00, not 09:00."
      meta="Mon"
      href="#events"
      actions={
        <IconButton label="Archive: Training moved" variant="ghost" size="sm">
          <Archive />
        </IconButton>
      }
    />
  </List>
</div>
```

### Team members: avatars, the whole row a button

```tsx
function TeamExample() {
  const [chosen, setChosen] = useState<string | null>(null)
  const team = [
    { name: 'Ilse Varga', email: 'ilse@hexline.example', role: 'Captain' },
    { name: 'Tomas Reyes', email: 'tomas@hexline.example', role: 'Medic' },
    { name: 'Ana Popescu', email: 'ana@hexline.example', role: 'Scout' },
  ]
  return (
    <div className="w-full max-w-xl">
      <List aria-label="Squad members">
        {team.map(member => (
          <ListItem
            key={member.email}
            className="px-2"
            media={<Avatar name={member.name} />}
            title={member.name}
            description={member.email}
            meta={member.role}
            onActivate={() => setChosen(member.name)}
          />
        ))}
      </List>
      <p className="mt-3 text-sm text-[var(--color-text-secondary)]" aria-live="polite">
        {chosen ? `Opened ${chosen}.` : 'Choose a member to open their profile.'}
      </p>
    </div>
  )
}

<TeamExample />
```

### Rows with a bar: storage used per warehouse

```tsx
<List className="w-full max-w-xl">
  <ListItem title="North depot" meta="82%" bar={{ value: 82, max: 100, color: 'blue' }} />
  <ListItem title="Harbour store" meta="47%" bar={{ value: 47, max: 100, color: 'blue' }} />
  <ListItem title="East yard" meta="12%" bar={{ value: 12, max: 100, color: 'blue' }} />
</List>
```

### A standalone row, outside a List

```tsx
<div className="w-full max-w-xl">
  <ListItem as="div" title="Spare magazine, 120 rounds" description="Mid-cap, steel" meta="€14.90" />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Put rows in a `List`. (list-item#rows-in-a-list)
- **MUST** · Use `href` when the row opens a page, and `onActivate` when it does something right there. (list-item#href-or-on-activate)
- **SHOULD** · Give the `List` an `aria-label` (a name only screen readers hear) when no heading names it. (list-item#name-the-list)
- **SHOULD** · Keep actions to one or two, and put the rest in a `DropdownMenu`. (list-item#one-or-two-actions)
- **SHOULD** · Name an action that repeats on every row after its row ("Sign out of Chrome on Windows"), with `aria-label` or the `IconButton` label. (list-item#name-repeated-actions)
- **SHOULD NOT** · Use it for data people compare across columns, because that is what `DataTable` is for. (list-item#no-columns)
- **SHOULD NOT** · Put long paragraphs in `description`, because people scan a row, they don't read it. (list-item#no-long-description)
- **MUST NOT** · Make a row clickable with `onClick` on the row, because a clickable `li` is not a control: it cannot take keyboard focus, and screen readers read it as plain text. (list-item#no-clickable-row)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Focus" line: a clickable row is not reached by Tab).
- **MUST NOT** · Wrap a `ListItem` in a link or a button, because a button inside a link is invalid HTML and screen readers announce the two as one merged control. (list-item#no-wrapping-link)

### Example: list-item#no-clickable-row

MUST NOT · Make a row clickable with `onClick` on the row, because a clickable `li` is not a control: it cannot take keyboard focus, and screen readers read it as plain text.

Wrong:

```tsx
<li onClick={open}>…<Button>Remove</Button></li>
```

Right:

```tsx
<ListItem title="Ilse Varga" onActivate={open} actions={<Button>Remove</Button>} />
```

### Example: list-item#no-wrapping-link

MUST NOT · Wrap a `ListItem` in a link or a button, because a button inside a link is invalid HTML and screen readers announce the two as one merged control.

Wrong:

```tsx
<a href="/orders/1"><ListItem title="Order shipped" actions={<Button>Archive</Button>} /></a>
```

Right:

```tsx
<ListItem title="Order shipped" href="/orders/1" actions={<Button>Archive</Button>} />
```

## Anatomy

- **List**: A ul with role="list" written out, so screen readers announce how many items there are even without bullets. Thin dividers between rows by default.
- **Media**: Optional, at the start: an Avatar, an icon, a thumbnail. Centred against the text.
- **Title and description**: The title is primary text, semibold. With href or onActivate it becomes the row’s one link or button, stretched over the row and underlined on hover. The description is secondary text, 14px (pixels).
- **Meta**: Optional, right-aligned monospaced text with tabular figures (digits all the same width, so numbers line up): a time, a price, a count.
- **Actions**: Optional controls at the end, layered above the stretched link, each with its own tab stop. On a narrow screen, meta and actions wrap under the text.
