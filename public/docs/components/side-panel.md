# SidePanel

> A wide panel docked beside the page's content, for reading or editing one item while the list or board it came from stays in view. It is not modal: there is no scrim (the dimmed layer a Sheet puts over the page), the page keeps working, and opening another item swaps what the panel shows. Its leading edge can be dragged, or moved with the arrow keys, to make it wider or narrower.

- **Other names:** Detail panel, Inspector
- Organism. Source: `src/components/organisms/side-panel/SidePanel.tsx`
- Rendered docs page: `/components/side-panel`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · The details of one item from a board, list or table, read and edited while that board or list stays visible and usable beside it.
- **SHOULD NOT** · A task that must be finished or cancelled before anything else. Use [Dialog](dialog.md) instead when the task must be finished or cancelled before the person goes on.
- **SHOULD NOT** · Filters or navigation on a narrow screen. Use [Sheet](sheet.md) instead when the panel holds filters or navigation and may cover the page.

### Similar components

- Use [AlertDialog](alert-dialog.md) instead when the person must confirm a destructive action before anything else.

## Import

```tsx
import { SIDE_PANEL_WIDTH, SidePanel } from 'src/components/organisms/side-panel/SidePanel'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- A flex row: put the page content (with min-w-0 flex-1) and the panel side by side, so the panel pushes the content aside instead of covering it. With minPageWidth the row must get its width from outside (a block or flex row that fills its container, not a shrink-to-fit one) and must not clip overflow where the panel paints.
- A height when the page scrolls inside a container: it is sticky at the top and h-dvh by default. In a padded scroll area, pass className="md:h-[calc(100dvh-4rem)]" or whatever fits.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` |  | Required. Whether the panel is shown. Closed, it renders nothing. |
| `onOpenChange` | `(open: boolean) => void` |  | Required. Called with false by the close button and by Escape inside the panel. |
| `title` | `string` |  | Required. The visible heading and the panel's accessible name. |
| `eyebrow` | `ReactNode` |  | A short line above the title: the item's key, its type, its column. |
| `description` | `string` |  | Shown under the title. Screen readers read it as the accessible description. |
| `actions` | `ReactNode` |  | Controls in the header, before the close button, such as Run or a DropdownMenu. Keep it to two or three. |
| `footer` | `ReactNode` |  | Pinned under the body, outside the scroll: a form's Cancel and Save. Laid out as a right-aligned row with a gap. |
| `width` | `number` |  | The width in pixels, when your code controls it. Pass it together with onWidthChange. |
| `defaultWidth` | `number` | `560` | The width it opens at, when it keeps track of the width itself. SIDE_PANEL_WIDTH, exported beside the component, holds the three defaults and the 32px keyboard step. |
| `minWidth` | `number` | `360` | The narrowest the handle can make it. |
| `maxWidth` | `number` | `960` | The widest the handle can make it. |
| `onWidthChange` | `(width: number) => void` |  | Called as the width changes, from a drag or a key. Store the value (in localStorage, say) to open at the same width next time. |
| `minPageWidth` | `number` |  | The pixels the panel's parent row keeps for its other children. When width would leave them less, the panel's box in the row stays that much narrower (never under minWidth) and its surface keeps growing to the full width over the page, with a shadow on its leading edge. The row is measured live, so a window resize, a sidebar drag or a collapse moves the line. Unset, the panel always pushes the page. The parent's width must not depend on its children's. While it overlaps, the panel sets --side-panel-overlap on that row, for the row's other children: the pixels of the page it covers (0px when it covers none), removed when it closes; the panel resets it to 0px for its own content. KanbanBoard and DataTable pad the end of their horizontal scroll by it, so their last column can scroll out from under the panel. |
| `resizeLabel` | `string` | `'Resize panel'` | The resize handle's accessible name. |
| `closeLabel` | `string` | `'Close'` | The close button's accessible name. |
| `closeOnEscape` | `boolean` | `true` | Whether Escape inside the panel closes it. An Escape that closes a menu or a listbox opened from the panel never does. |
| `headingLevel` | `2 \| 3` | `2` | The title's heading level, so it carries on the page's outline. |
| `className` | `string` |  | Merged with the panel classes. When Tailwind utility classes clash, the later one wins: this is where a height goes. |
| `ref` | `Ref<HTMLElement>` |  | The aside element. |
| `aria-labelledby / aria-describedby` | `—` |  | Left out on purpose. The title and description are the only source of the name and description. |
| `...rest` | `Omit<HTMLAttributes<HTMLElement>, 'title'>` |  | Every other native attribute, onto the aside. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `headingLevel`

Which heading element the panel title renders, so it carries on the page's outline. The look stays the same.

| Value | Meaning | Use when |
|---|---|---|
| `2` (default) | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `3` | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `open` (boolean): Whether the panel is shown. Closed, it renders nothing. Required, and paired with onOpenChange, which the close button and Escape call.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | When the panel opens, focus is on its heading, so Tab goes on to the first control in its body, then the footer, then out into the page: the panel traps nothing. The resize handle, the actions you pass and Close come before the heading, so Shift+Tab reaches them. |
| `Shift+Tab` | From the heading, moves focus back to Close, then the actions you pass, then the resize handle on the panel edge, then out into the page before the panel. |
| `Enter` | On Close, closes the panel and returns focus to whatever opened it. On the actions and the controls in the body and footer, does what that control does. |
| `Space` | On Close, closes the panel when the key is released and returns focus to whatever opened it, as Enter does. On the other controls, does what that control does. |
| `Escape` | With focus anywhere inside the panel, closes it and returns focus to whatever opened it. An Escape that closes a menu or list opened from inside the panel closes only that, and with closeOnEscape set to false Escape leaves the panel open and focus where it is. |
| `ArrowLeft` | On the resize handle, widens the panel by 32 pixels, or 128 with Shift, up to maxWidth (960 by default). Focus stays on the handle, whose value gives the new width. In a right-to-left page it narrows the panel instead. |
| `ArrowRight` | On the resize handle, narrows the panel by 32 pixels, or 128 with Shift, down to minWidth (360 by default). Focus stays on the handle, whose value gives the new width. In a right-to-left page it widens the panel instead. |
| `Home` | On the resize handle, sets the panel to its narrowest, minWidth (360 pixels by default). Focus stays on the handle. |
| `End` | On the resize handle, sets the panel to its widest, maxWidth (960 pixels by default). Focus stays on the handle. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
/**
 * A docked, non-modal side panel: the standard side sheet of Material 3, where Sheet is the modal
 * one. It sits beside the content in the page's own layout and pushes it aside, so the page stays
 * visible, scrollable and usable while the panel is open. That is the difference that matters: an
 * item opened from a board or a list can be read and edited while the board is still in view, and
 * another item can be opened from the board without closing anything first.
 *
 * Non-modal means no scrim, no focus trap and no portal. Focus moves to the panel's heading when it
 * opens, Escape inside the panel closes it, and closing returns focus to whatever opened it, when
 * focus was still in the panel.
 *
 * The leading edge is a resize handle: a vertical `separator` with a value, dragged with a pointer
 * or moved with the arrow keys, so the width is never pointer-only (`useEdgeResize`, shared with
 * Sidebar).
 *
 * Past a floor it stops pushing: `minPageWidth` is what the panel's parent row keeps for its other
 * children. When `width` would leave the row's other children less than that, the panel's own
 * box in the row stays `parentWidth - minPageWidth` wide (never under `minWidth`) and its surface
 * keeps growing to the full `width`, anchored to the inline end, over the page: a cast shadow on
 * its start edge, no scrim, and the visible part of the page stays interactive. The row is
 * measured with a ResizeObserver, so the floor follows the window, a sidebar drag and a collapse.
 * The row's own width must not depend on its children's widths (a `flex-1` or block row, not a
 * shrink-to-fit one), or the measurement would feed back into itself. While it overlaps, the row
 * carries `--side-panel-overlap`: the pixels of the page the surface covers, which a horizontal
 * scroller in the row's other children pads its end by. The aside resets it to 0px for its own
 * content.
 *
 * Below the md breakpoint (768px) there is no room to dock, so it covers the screen instead,
 * edge to edge, like a full-screen Dialog.
 *
 * Contrast: the panel paints surface.base, so the title reuses "text.primary on surface.base", the
 * eyebrow, description and close glyph "text.secondary on surface.base", and focus rings "focus.ring
 * on surface.base". The handle's line at rest is the hairline (decorative, the separator's value is
 * announced); hovered, dragged or focused it is accent.signal.indicator, the board's own
 * drop-indicator colour.
 */

export const SIDE_PANEL_WIDTH = { default: 560, min: 360, max: 960, step: 32 } as const …
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Beside a list: open one, then another, without closing

```tsx
const ORDERS = [
  { id: 'R-1042', title: 'Restock the north depot', status: 'Open' },
  { id: 'R-1043', title: 'Replace the scanner at gate 2', status: 'In review' },
  { id: 'R-1044', title: 'Count the replica shelf', status: 'Open' },
]

function BesideAListExample({ minPageWidth, initialWidth = 420, maxWidth = 640 }: { minPageWidth?: number; initialWidth?: number; maxWidth?: number }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const [width, setWidth] = useState(initialWidth)
  const open = ORDERS.find(order => order.id === openId)
  return (
    <div className="flex h-[28rem] w-full overflow-hidden border border-[var(--color-border-hairline)]">
      <ul role="list" className="m-0 flex min-w-0 flex-1 list-none flex-col gap-2 overflow-y-auto p-4">
        {ORDERS.map(order => (
          <li
            key={order.id}
            aria-current={order.id === openId ? 'true' : undefined}
            className="flex items-center justify-between gap-3 border border-[var(--color-border-hairline)] p-3"
            style={order.id === openId ? { border: '2px solid var(--color-accent-signal-fill)' } : undefined}
          >
            <Button variant="link" tone="neutral" className="font-semibold" onClick={() => setOpenId(order.id)}>
              {order.title}
            </Button>
            <Badge tone={order.status === 'Open' ? 'info' : 'warning'}>{order.status}</Badge>
          </li>
        ))}
      </ul>
      <SidePanel
        key={openId ?? ''}
        open={open !== undefined}
        onOpenChange={next => { if (!next) setOpenId(null) }}
        title={open?.title ?? ''}
        eyebrow={open?.id}
        description={open?.status}
        width={width}
        onWidthChange={setWidth}
        minWidth={320}
        maxWidth={maxWidth}
        minPageWidth={minPageWidth}
        className="md:h-full"
        footer={<Button size="sm" onClick={() => setOpenId(null)}>Done</Button>}
      >
        <div className="flex flex-col gap-4">
          <FormField label="Title"><Input defaultValue={open?.title} /></FormField>
          <FormField label="Notes" help="Saved when you leave the field."><Textarea rows={4} /></FormField>
        </div>
      </SidePanel>
    </div>
  )
}

<BesideAListExample />
```

### With minPageWidth: past the floor the panel grows over the list instead of squeezing it

```tsx
const ORDERS = [
  { id: 'R-1042', title: 'Restock the north depot', status: 'Open' },
  { id: 'R-1043', title: 'Replace the scanner at gate 2', status: 'In review' },
  { id: 'R-1044', title: 'Count the replica shelf', status: 'Open' },
]

function BesideAListExample({ minPageWidth, initialWidth = 420, maxWidth = 640 }: { minPageWidth?: number; initialWidth?: number; maxWidth?: number }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const [width, setWidth] = useState(initialWidth)
  const open = ORDERS.find(order => order.id === openId)
  return (
    <div className="flex h-[28rem] w-full overflow-hidden border border-[var(--color-border-hairline)]">
      <ul role="list" className="m-0 flex min-w-0 flex-1 list-none flex-col gap-2 overflow-y-auto p-4">
        {ORDERS.map(order => (
          <li
            key={order.id}
            aria-current={order.id === openId ? 'true' : undefined}
            className="flex items-center justify-between gap-3 border border-[var(--color-border-hairline)] p-3"
            style={order.id === openId ? { border: '2px solid var(--color-accent-signal-fill)' } : undefined}
          >
            <Button variant="link" tone="neutral" className="font-semibold" onClick={() => setOpenId(order.id)}>
              {order.title}
            </Button>
            <Badge tone={order.status === 'Open' ? 'info' : 'warning'}>{order.status}</Badge>
          </li>
        ))}
      </ul>
      <SidePanel
        key={openId ?? ''}
        open={open !== undefined}
        onOpenChange={next => { if (!next) setOpenId(null) }}
        title={open?.title ?? ''}
        eyebrow={open?.id}
        description={open?.status}
        width={width}
        onWidthChange={setWidth}
        minWidth={320}
        maxWidth={maxWidth}
        minPageWidth={minPageWidth}
        className="md:h-full"
        footer={<Button size="sm" onClick={() => setOpenId(null)}>Done</Button>}
      >
        <div className="flex flex-col gap-4">
          <FormField label="Title"><Input defaultValue={open?.title} /></FormField>
          <FormField label="Notes" help="Saved when you leave the field."><Textarea rows={4} /></FormField>
        </div>
      </SidePanel>
    </div>
  )
}

<BesideAListExample minPageWidth={360} initialWidth={600} maxWidth={720} />
```

### Beside a board: the board pads its end by the part the panel covers, so its last column can scroll clear

```tsx
const TASK_COLUMNS = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'todo', title: 'To do' },
  { id: 'doing', title: 'In progress' },
  { id: 'done', title: 'Done' },
]

type Task = { id: string; number: number; title: string; status: string }

const TASKS: Task[] = [
  { id: 't-8', number: 8, title: 'Reprint pallet labels', status: 'backlog' },
  { id: 't-9', number: 9, title: 'Move spare parts to bay 3', status: 'todo' },
  { id: 't-10', number: 10, title: 'Check the dock door sensor', status: 'doing' },
  { id: 't-11', number: 11, title: 'Count the returns crate', status: 'done' },
  { id: 't-12', number: 12, title: 'File the scanner warranty', status: 'done' },
]

const taskAccessors = {
  getItemId: (task: Task) => task.id,
  getColumnId: (task: Task) => task.status,
  setColumnId: (task: Task, status: string) => ({ ...task, status }),
}

function BesideABoardExample() {
  const [tasks, setTasks] = useState(TASKS)
  const [openId, setOpenId] = useState<string | null>(null)
  const [width, setWidth] = useState(560)
  const open = tasks.find(task => task.id === openId)
  const column = TASK_COLUMNS.find(item => item.id === open?.status)
  return (
    <div className="flex h-[30rem] w-full overflow-hidden border border-[var(--color-border-hairline)]">
      <div className="min-w-0 flex-1 overflow-y-auto p-4">
        <KanbanBoard
          label="Depot tasks"
          columns={TASK_COLUMNS}
          items={tasks}
          getItemId={taskAccessors.getItemId}
          getColumnId={taskAccessors.getColumnId}
          getItemLabel={task => task.title}
          renderCard={task => (
            <Button variant="link" tone="neutral" className="font-semibold" onClick={() => setOpenId(task.id)}>
              {task.title}
            </Button>
          )}
          onMove={(id, status, index) => setTasks(current => applyKanbanMove(current, id, status, index, taskAccessors))}
          selectedItemId={openId}
          columnHeadingLevel={4}
        />
      </div>
      <SidePanel
        key={openId ?? ''}
        open={open !== undefined}
        onOpenChange={next => { if (!next) setOpenId(null) }}
        title={open?.title ?? ''}
        eyebrow={open ? `#${open.number} · ${column?.title ?? ''}` : undefined}
        actions={
          <>
            <Button size="sm" variant="secondary">Assign to me</Button>
            <IconButton label="Pin" variant="ghost" size="sm"><Pin aria-hidden="true" className="h-4 w-4" /></IconButton>
            <IconButton label="Copy link" variant="ghost" size="sm"><Copy aria-hidden="true" className="h-4 w-4" /></IconButton>
          </>
        }
        width={width}
        onWidthChange={setWidth}
        maxWidth={720}
        minPageWidth={480}
        className="md:h-full"
      >
        <FormField label="Notes" help="Saved when you leave the field."><Textarea rows={4} /></FormField>
      </SidePanel>
    </div>
  )
}

<BesideABoardExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Save a field as it is changed or left, as an issue tracker does, so closing the panel never loses work. (side-panel#save-as-you-go)
- **MUST** · Give a horizontal scroller you make yourself among the row's other children `padding-inline-end` and `scroll-padding-inline-end` of `var(--side-panel-overlap, 0px)`, so its end can scroll clear of an overlapping panel. (side-panel#scroller-clears-panel)
- **SHOULD** · Open it from the item itself (a card title, a row) and swap its content when another item is opened, without closing it first. (side-panel#open-from-item)
- **SHOULD** · Mark the open item in the list; `KanbanBoard`'s `selectedItemId` does it for a board. (side-panel#mark-open-item)
- **SHOULD** · Remember the width people drag it to. (side-panel#remember-width)
- **SHOULD** · Pass `minPageWidth` (480, say) next to a board or a table, so a wide panel never leaves the page a sliver. (side-panel#min-page-width)
- **MAY** · Open a `Dialog` or `AlertDialog` from inside it. (side-panel#dialog-from-panel)
- **SHOULD NOT** · Use it for a choice the page has to wait for, because that is a `Dialog`. (side-panel#no-blocking-choice)
- **SHOULD NOT** · Put it over the content with `position: fixed` on a wide screen, because docked beside the content is the point; `minPageWidth` is the one place it overlaps, and the component does that itself. (side-panel#no-fixed-overlay)
- **MUST NOT** · Open a `Sheet` or a second `SidePanel` from it. (side-panel#no-sheet-or-second-panel)

## Anatomy

- **Panel**: An aside (a complementary landmark, which screen readers can jump to) named by the title. Its box in the row is full height, sticky and as wide as the row can spare. Its surface is surface.base with a strong hairline on its leading edge, and paints at the full width, over the page when the row cannot spare it (minPageWidth).
- **Resize handle**: The leading edge: a vertical separator with the width as its value. The line turns accent.signal.indicator on hover, on focus and while dragging.
- **Eyebrow**: Optional, on the header's first row, in the data font: the item's key, type or column. One line: when the actions need the room it ends in an ellipsis.
- **Actions**: Optional controls at the end of the header's first row, before the close button.
- **Close**: A ghost icon button at the end of the first row.
- **Title**: Required. An h2 by default, and the panel's accessible name. It takes focus when the panel opens. On its own row under the eyebrow and actions, so it has the header's full width and breaks only a word longer than that.
- **Body**: The part that scrolls. The header and the footer stay put.
- **Footer**: Optional, under the body: the buttons of a form, right-aligned.
