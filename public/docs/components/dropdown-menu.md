# DropdownMenu

> A short list of actions behind a button. It uses the same background as Select, so the system's two pop-ups look like one family. The highlighted item gets a fill, as it does everywhere else.

- **Other names:** Menu, Action menu, Overflow menu, Kebab menu
- Molecule. Source: `src/components/molecules/dropdown-menu/DropdownMenu.tsx`
- Rendered docs page: `/components/dropdown-menu`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A short list of actions, under about eight, behind a button.
- **SHOULD NOT** · Picking a value for a form. Use [Select](select.md) instead when the choice is a value the form keeps, not an action to run.
- **SHOULD NOT** · Every action in the app, found by typing. Use [CommandPalette](command-palette.md) instead when the actions span the whole app and people find them by name.

### Similar components

- Use [Button](button.md) instead when there are only one or two actions and room to show them.

## Import

```tsx
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from 'src/components/molecules/dropdown-menu/DropdownMenu'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open (Root)` | `boolean` |  | Whether the menu is open, when the page keeps track of it (controlled). |
| `defaultOpen (Root)` | `boolean` |  | Whether it starts open, when the menu keeps track itself (uncontrolled). |
| `onOpenChange (Root)` | `(open: boolean) => void` |  | Called when the menu opens or closes. |
| `modal (Root)` | `boolean` | `true` | While open, keyboard focus stays inside the menu and the page behind can't scroll. |
| `align (Content)` | `'start' \| 'center' \| 'end'` | `'center'` | Alignment against the trigger. |
| `side (Content)` | `'top' \| 'right' \| 'bottom' \| 'left'` |  | Preferred side of the trigger. |
| `sideOffset (Content)` | `number` | `4` | Gap between trigger and content, in pixels. |
| `onSelect (Item)` | `(event: Event) => void` |  | Called when the item is chosen. |
| `disabled (Item)` | `boolean` | `false` | The item can't be chosen, and typing letters (typeahead) skips it. |
| `tone (Item)` | `'default' \| 'hostile'` | `'default'` | Use hostile for a destructive action: hostile-coloured text at rest, the hostile fill with ink text when highlighted. |
| `asChild (Item)` | `boolean` | `false` | Makes the one child (a link) the item, for a menu of links. icon and shortcut are ignored then; put the content inside the link. |
| `icon (Item)` | `ReactNode` |  | A small icon before the text, hidden from screen readers (aria-hidden). |
| `shortcut (Item)` | `string` |  | Shown on the right and passed to screen readers as aria-keyshortcuts. It only displays the key: the menu never makes the key work. |
| `checked (Checkbox item)` | `boolean` |  | Whether the tick shows. |
| `onCheckedChange (Checkbox item)` | `(checked: boolean) => void` |  | Called when the checkbox item is toggled. |
| `value (RadioGroup)` | `string` |  | The checked radio item. |
| `onValueChange (RadioGroup)` | `(value: string) => void` |  | Called with the chosen radio item value. |
| `value (RadioItem)` | `string` |  | This radio item's own value. |
| `icon (SubTrigger)` | `ReactNode` |  | A small icon before the text, hidden from screen readers, as on Item. |
| `open / defaultOpen / onOpenChange (Sub)` | `boolean / boolean / (open: boolean) => void` |  | Whether the submenu is open, tracked by the page (controlled) or by the submenu (uncontrolled). You'll usually leave these alone. |
| `alignOffset (SubContent)` | `number` | `-5` | Shifts the submenu so its first row lines up with its trigger. |
| `className` | `string` |  | Extra CSS classes, merged with the part's own. When two Tailwind classes clash, the later one wins. Every part takes it. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the rendered element (the DOM node). On Content, Item, Checkbox item, Radio item, Sub trigger and Sub content. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `tone` on `DropdownMenuItem`

Whether the item destroys something. A hostile item has hostile-coloured text and icon, and a hostile fill when highlighted.

| Value | Meaning | Use when |
|---|---|---|
| `default` (default) | An ordinary action, drawn the same way as the actions beside it. | Anything that can be undone or changes nothing permanent. |
| `hostile` | A destructive action that cannot be undone, drawn in the hostile colour. | Delete, remove, revoke: the item or the data is gone afterwards. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `disabled` on `DropdownMenuItem` (boolean): The item can not be chosen: its text turns to the disabled colour and typing letters to jump through the menu skips it. Say why nearby, or leave the item out.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the trigger in page order. While the menu is open it does nothing: focus stays in the menu until you pick an item or press Escape. |
| `Shift+Tab` | Moves focus from the trigger back to the previous control in page order. While the menu is open it does nothing, the same as Tab: focus stays in the menu. |
| `Enter` | On the trigger: opens the menu with focus on the first item that is not disabled. On an item: runs onSelect, closes the menu and returns focus to the trigger (unless onSelect calls preventDefault, which keeps it open); a checkbox item toggles and a radio item is chosen first, and an item that renders a link follows it. On a sub trigger: opens the submenu with focus on its first item. |
| `Space` | Does what Enter does on the trigger, an item or a sub trigger, with focus ending in the same place. While you are typing ahead, Space is part of the search instead of a pick. |
| `ArrowDown` | On the trigger: opens the menu with focus on the first item. In the menu: moves focus to the next item, skipping disabled ones, and stops at the last (it does not wrap). |
| `ArrowUp` | In the menu: moves focus to the previous item, skipping disabled ones, and stops at the first (it does not wrap). On the trigger it does nothing. |
| `ArrowRight` | On a sub trigger: opens the submenu with focus on its first item. |
| `ArrowLeft` | In a submenu: closes it and returns focus to the sub trigger that opened it. The menu above stays open. |
| `Home` | In the menu: moves focus to the first item that is not disabled. |
| `End` | In the menu: moves focus to the last item that is not disabled. |
| `PageUp` | In the menu: moves focus to the first item that is not disabled, the same as Home. |
| `PageDown` | In the menu: moves focus to the last item that is not disabled, the same as End. |
| `Escape` | Closes the whole menu, from the main menu or any submenu, and returns focus to the trigger. |
| `A–Z` | In the menu: typing a letter moves focus to the next item whose text starts with the letters typed in the last second. Keep typing to narrow it down. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Actions

```tsx
function ActionsExample() {
  const [lastAction, setLastAction] = useState('No action yet.')
  const [pinned, setPinned] = useState(false)

  return (
    <div className="flex flex-col items-start gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Manifest actions</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Manifest</DropdownMenuLabel>
          <DropdownMenuItem shortcut="D" onSelect={() => setLastAction('Duplicated.')}>
            Duplicate
          </DropdownMenuItem>
          <DropdownMenuCheckboxItem
            checked={pinned}
            onCheckedChange={checked => {
              setPinned(checked)
              setLastAction(checked ? 'Pinned to top.' : 'Unpinned.')
            }}
          >
            Pin to top
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem tone="hostile" onSelect={() => setLastAction('Archived.')}>
            Archive
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className={docsProse}>{lastAction}</p>
    </div>
  )
}

<ActionsExample />
```

### With icons and shortcuts

```tsx
function IconsAndShortcutsExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary">Depot manifest</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem icon={<Copy />} shortcut="⌘C">
          Copy
        </DropdownMenuItem>
        <DropdownMenuItem icon={<CopyPlus />} shortcut="⌘D">
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Download />} shortcut="⌘E">
          Export
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

<IconsAndShortcutsExample />
```

### Radio items and a submenu

```tsx
function RadioAndSubmenuExample() {
  const [sort, setSort] = useState('newest')
  const [moved, setMoved] = useState('Not moved.')

  return (
    <div className="flex flex-col items-start gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Replica options</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Sort by</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuRadioItem value="newest">Newest</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="price">Price</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="weight">Weight</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuSub>
            <DropdownMenuSubTrigger icon={<FolderInput />}>Move to</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem onSelect={() => setMoved('Moved to the armoury.')}>Armoury</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setMoved('Moved to the workshop.')}>Workshop</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setMoved('Moved to the depot.')}>Depot</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className={docsProse}>
        Sorted by {sort}. {moved}
      </p>
    </div>
  )
}

<RadioAndSubmenuExample />
```

### From an icon button

```tsx
function IconButtonTriggerExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton label="Depot actions" variant="secondary">
          <MoreHorizontal aria-hidden="true" />
        </IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>View manifest</DropdownMenuItem>
        <DropdownMenuItem>Reassign</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem tone="hostile">Decommission</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

<IconButtonTriggerExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Keep menus under about eight items. (dropdown-menu#under-eight-items)
- **SHOULD** · Put the destructive item last, after a separator, with the hostile tone. (dropdown-menu#destructive-last)
- **SHOULD** · Name an icon-only trigger for what the menu holds, ‘Manifest actions’ rather than ‘More’. (dropdown-menu#name-icon-trigger)
- **SHOULD** · Use a radio group for a setting the menu shows the current value of, such as sort order or density. (dropdown-menu#radio-for-settings)
- **SHOULD** · Name a sub trigger for what it holds, such as ‘Move to’ or ‘Export as’. (dropdown-menu#name-sub-trigger)
- **SHOULD NOT** · Use a menu to pick a value for a form, because that is what `Select` is for. (dropdown-menu#no-menu-for-form-values)
- **SHOULD NOT** · Put a submenu inside a submenu, because a menu goes one level deep at most. (dropdown-menu#no-nested-submenu)
- **SHOULD NOT** · Make every item hostile to add weight, because hostile means it destroys something. (dropdown-menu#no-hostile-for-weight)
- **MUST NOT** · Use radio items to run actions, because a radio item sets a value and the menu keeps showing it. (dropdown-menu#no-radio-for-actions)

## Anatomy

- **Trigger**: A Button or IconButton, passed in through asChild. Radix (the library underneath) adds aria-haspopup and aria-expanded. These are ARIA (Accessible Rich Internet Applications) attributes that tell screen readers the button opens a menu and whether it's open.
- **Content**: Rendered in a portal, at the end of the page, so nothing clips it. Sunken surface, a strong thin border, crosshair corners. M7: it slides down out of the trigger to open and back up into it to close (the other way round when it opens above).
- **Item**: 36px (pixels) tall. When highlighted: the signal fill with ink-coloured text.
- **Hostile item**: For a destructive action. Hostile-coloured text at rest, and the hostile fill with ink text when highlighted.
- **Checkbox item**: Shows a tick when on. Screen readers get it as a menuitemcheckbox with aria-checked.
- **Label**: Uses text.secondary, so it reads as a heading over the items. It doesn't use text.label: on this background (surface.sunken) that token fails SC 1.4.3, the contrast rule in WCAG (the Web Content Accessibility Guidelines).
- **Separator**: A thin line.
- **Radio item**: One choice in a RadioGroup. Screen readers get it as a menuitemradio with aria-checked. Its mark is a small filled square, never a dot.
- **Sub trigger**: An item with a chevron that opens a submenu. While the highlight is inside the submenu, the sub trigger keeps a 1px strong line just inside its edge.
- **Sub content**: The submenu: the same surface and M7 slide as Content, aligned so its first row sits level with its trigger.
- **Shortcut**: Text on the right that screen readers skip (aria-hidden), plus aria-keyshortcuts on the item so they announce it once. It only displays the key: the page has to make the key work.
