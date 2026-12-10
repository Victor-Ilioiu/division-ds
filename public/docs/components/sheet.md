# Sheet

> A dialog that slides in from the side and runs the full height of the screen. Use it for filters, a menu on a narrow screen, or the details of one item next to a list.

- **Other names:** Drawer, Side sheet, Offcanvas
- Organism. Source: `src/components/organisms/sheet/Sheet.tsx`
- Rendered docs page: `/components/sheet`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Filters, navigation on a narrow screen, or one item’s details next to a list, sliding in from the side.
- **SHOULD NOT** · A short confirmation. Use [Dialog](dialog.md) instead when the overlay asks a short question or holds a small task, in the middle of the screen.

### Similar components

- Use [SidePanel](side-panel.md) instead when the details stay open beside a board or list that remains usable, rather than sliding over it.

## Import

```tsx
import { Sheet, SheetClose, SheetContent, SheetTrigger } from 'src/components/organisms/sheet/Sheet'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open (Sheet)` | `boolean` |  | Whether it is open, when your code controls that (controlled mode). |
| `defaultOpen (Sheet)` | `boolean` | `false` | Whether it starts open, when the component tracks its own state (uncontrolled mode). |
| `onOpenChange (Sheet)` | `(open: boolean) => void` |  | Called on every open and close, including Escape and a click on the scrim. |
| `asChild (Trigger)` | `boolean` |  | Uses its single child as the trigger instead of adding its own button. Pass a Button. |
| `title (Content)` | `string` |  | Required. The visible heading, and the name screen readers say. |
| `description (Content)` | `string` |  | Shown under the title. Screen readers read it as the accessible description. |
| `side (Content)` | `'left' \| 'right'` | `'right'` | Which edge the sheet slides in from and stays attached to. |
| `closeLabel (Content)` | `string` | `'Close'` | What screen readers call the close button. |
| `className (Content)` | `string` |  | Added to the root classes. Where two Tailwind utility classes clash, the later one wins. |
| `ref (Content)` | `Ref<HTMLDivElement>` |  | The element with the role dialog. |
| `ref (Trigger)` | `Ref<HTMLButtonElement>` |  | The trigger button. |
| `asChild (Close)` | `boolean` |  | Uses its single child as a control that closes the sheet. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `side` on `SheetContent`

Which edge of the screen it slides in from and stays attached to.

| Value | Meaning | Use when |
|---|---|---|
| `right` (default) | Slides in from the right-hand edge of the screen and stays attached to it. | Tools that act on the page, such as filters, or one item’s details beside a list. |
| `left` | Slides in from the left-hand edge of the screen, where a sidebar would sit. | Navigation on a narrow screen. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `open` (boolean): Whether it is showing, when the page controls it. Pair it with onOpenChange.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | On the trigger, the trigger takes focus like any button. Once open, focus is already inside the sheet, on the first control in its body (or on Close when the body has none), and Tab moves to the next control, ending on Close and then looping back to the first; the page behind is inert and never takes focus. |
| `Shift+Tab` | Moves focus to the previous control inside the open sheet, looping from the first back to Close. |
| `Enter` | On the trigger, opens the sheet from its side of the screen and moves focus to its first control. Inside the sheet it acts on the focused control: on Close it closes the sheet and returns focus to whatever opened it; in a form field it submits the form. |
| `Space` | On the trigger, opens the sheet and moves focus inside, as Enter does. Inside, it presses the focused button or ticks the focused checkbox; in a text field it types a space. |
| `Escape` | Closes the sheet and returns focus to whatever opened it: the trigger, or the control that held focus when the sheet opened. If that control is gone, focus goes to the trigger, else to the page toasts or the main region, never to the page body. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Filters on the right

```tsx
function FiltersOnTheRightExample() {
  const { toast } = useToast()
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary">Filter depots</Button>
      </SheetTrigger>
      <SheetContent title="Filters" description="Narrow the depot list.">
        <fieldset className="flex flex-col gap-3">
          <legend className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--color-text-label)] mb-2">
            Region
          </legend>
          <label className="flex items-center gap-2 min-h-6">
            <Checkbox /> North
          </label>
          <label className="flex items-center gap-2 min-h-6">
            <Checkbox /> South
          </label>
          <label className="flex items-center gap-2 min-h-6">
            <Checkbox /> East
          </label>
          <label className="flex items-center gap-2 min-h-6">
            <Checkbox /> West
          </label>
        </fieldset>
        <div className="flex flex-wrap gap-3 mt-6">
          <Button
            variant="secondary"
            onClick={() =>
              toast({
                title: 'Filters saved',
                description: 'New depot lists open with these regions.',
                tone: 'ok',
              })
            }
          >
            Save as default
          </Button>
          <SheetClose asChild>
            <Button>Apply</Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  )
}

<FiltersOnTheRightExample />
```

### From the left

```tsx
const DEPOTS = ['Brasov north', 'Brasov south', 'Sibiu', 'Cluj', 'Timisoara', 'Oradea']

function FromTheLeftExample() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary">Open depot list</Button>
      </SheetTrigger>
      <SheetContent side="left" title="Depots">
        <ul role="list" className="flex flex-col gap-2">
          {DEPOTS.map(depot => (
            <li key={depot}>{depot}</li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  )
}

<FromTheLeftExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Use the right side for tools that act on the page, and the left for navigation. (sheet#right-for-tools-left-for-nav)
- **SHOULD** · Keep the apply action at the end of the body, which is where a keyboard user gets to last. (sheet#apply-at-the-end)
- **SHOULD** · Close it after a choice that goes to another page. (sheet#close-on-navigation)
- **MAY** · Show a toast from inside a sheet when it helps, because it appears inside the sheet, screen readers can reach it, and Escape still closes the sheet. (sheet#toast-inside-sheet)
- **SHOULD NOT** · Use a sheet for a two-line confirmation, because that's a dialog. (sheet#no-sheet-for-confirmation)
- **SHOULD NOT** · Hide the only way to reach a page inside a sheet on wide screens. (sheet#no-sheet-only-route)
- **MUST NOT** · Open a dialog from a dialog or a sheet from a sheet. (division-ds#no-stacked-overlays)

## Anatomy

- **Scrim**: The dimmed layer over the page, coloured surface.scrim. The page under it is hidden from screen readers and can't take focus. Clicking the scrim closes the sheet.
- **Surface**: surface.base with a strong hairline border on its inner edge. It's full height, and 24rem wide or the width of the viewport (the visible browser area) minus 2rem. A rem is a unit based on the root text size, usually 16 pixels. Its motion is M7: when it closes, it slides back off its own edge while the scrim fades.
- **Title**: Required. An h2 (a second-level heading), and the sheet's accessible name, the name screen readers say for it.
- **Description**: Optional. The accessible description, which screen readers read after the name.
- **Body**: The part that scrolls. When it is taller than the screen it scrolls on its own, while the title and close button stay put.
- **Close**: A ghost icon button (no fill, just the icon) in the top right. It comes last when you move through with Tab.
