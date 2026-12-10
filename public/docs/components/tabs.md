# Tabs

> Sections of one view, with only one visible at a time. The active tab has the selected look the NavRail and the Sidebar share: a neutral surface with a 2px signal underline.

- **Other names:** Tab bar
- Molecule. Source: `src/components/molecules/tabs/Tabs.tsx`
- Rendered docs page: `/components/tabs`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Switching between equally important sections of one view.
- **SHOULD NOT** · Steps in a sequence. Use [Stepper](stepper.md) instead when the sections are steps taken in order.
- **SHOULD NOT** · Moving between pages. Use [Navbar](navbar.md) instead when each section is a page of its own, with its own URL.

### Similar components

- Use [Accordion](accordion.md) instead when people scan sections by heading and open one or two of them.
- Use [SegmentedControl](segmented-control.md) instead when the options are views of the same content, such as Board or Table.

## Import

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from 'src/components/molecules/tabs/Tabs'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value (Root)` | `string` |  | The active tab, when the page controls it. |
| `variant` | `'fill' \| 'line'` | `'fill'` | How the active tab is shown (Root). 'fill' puts it on the neutral selected surface with a signal underline; 'line' keeps only the underline, for a row inside a panel that already has lots of fills. |
| `defaultValue` | `string` |  | The tab that starts active, when the component manages it (Root). |
| `onValueChange` | `(value: string) => void` |  | Called when the active tab changes (Root). |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Which arrow keys move between tabs (Root). Vertical also puts the list beside the panels. |
| `activationMode` | `'automatic' \| 'manual'` | `'automatic'` | 'manual' waits for Enter or Space before switching, for panels that are slow to draw (Root). |
| `value (Trigger)` | `string` |  | This tab's own value. |
| `disabled` | `boolean` | `false` | Turns off one tab (Trigger). |
| `icon (Trigger)` | `ReactNode` |  | A small symbol before the label, hidden from screen readers (aria-hidden). |
| `count (Trigger)` | `number` |  | A number after the label, included in the name screen readers announce. |
| `className` | `string` |  | Merged with the root classes. If two Tailwind utilities clash, the later one wins. Available on every part. |
| `ref` | `Ref<HTMLElement>` |  | Passed through to the underlying page element. Available on every part. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `variant`

How the active tab is marked. Every TabsTrigger in the row follows the root, so a trigger needs no prop of its own.

| Value | Meaning | Use when |
|---|---|---|
| `fill` (default) | The active tab sits on the neutral selected surface with primary text in semibold and a 2px signal underline. Inactive tabs take a signal tint on hover. | The tabs sit at the top of a view and switch its main sections. |
| `line` | No surface behind the active tab: primary text in semibold over the 2px signal bar alone, and no hover tint. | The row sits inside a card or a settings panel that already has plenty of fills, and must stay quiet. |

### `orientation`

Which way the tab row runs, and which arrow keys move along it.

| Value | Meaning | Use when |
|---|---|---|
| `horizontal` (default) | A row of tabs above the panels. Left and Right move between tabs, and the row scrolls sideways when it does not fit. | There is room across, as on most desktop layouts and in a toolbar. |
| `vertical` | A column of tabs beside the panels, with its hairline and the active line on the inline end. Up and Down move between tabs. | Space runs down rather than across: a narrow column, a side panel or a phone. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `disabled` on `TabsTrigger` (boolean): This one tab is turned off: the arrow keys skip it and it can not be chosen. Say why in text nearby.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves into the tab row as one stop, landing on the active tab. The next Tab moves onto the panel itself, which is a stop so it can be read and scrolled, then into the controls inside it. The scroll chevrons over a long row are never stops. |
| `Shift+Tab` | From the panel, moves back into the tab row, onto the tab that last had focus (the active tab, unless activationMode is manual). From any tab, leaves the tab row in one step. |
| `ArrowLeft` | In a horizontal row, moves focus to the previous tab and shows its panel, skipping turned-off tabs and wrapping from the first to the last. With activationMode manual, it moves focus only. In a vertical list it does nothing. |
| `ArrowRight` | In a horizontal row, moves focus to the next tab and shows its panel, skipping turned-off tabs and wrapping from the last to the first. With activationMode manual, it moves focus only. In a vertical list it does nothing. |
| `ArrowUp` | In a vertical list (orientation vertical), moves focus to the tab above and shows its panel, skipping turned-off tabs and wrapping from the top to the bottom. In a horizontal row it does nothing. |
| `ArrowDown` | In a vertical list (orientation vertical), moves focus to the tab below and shows its panel, skipping turned-off tabs and wrapping from the bottom to the top. In a horizontal row it does nothing. |
| `Home` | Moves focus to the first tab that is not turned off and shows its panel (focus only, with activationMode manual). |
| `End` | Moves focus to the last tab that is not turned off and shows its panel (focus only, with activationMode manual). |
| `Enter` | Shows the panel of the tab that has focus; focus stays on the tab. It matters with activationMode manual, where the arrows only move focus; by default the panel already showed when the tab took focus. |
| `Space` | Shows the panel of the tab that has focus, the same as Enter; focus stays on the tab. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Default

```tsx
<div className="max-w-sm w-full">
  <Tabs defaultValue="replica">
    <TabsList aria-label="Kit sections">
      <TabsTrigger value="replica">Replica</TabsTrigger>
      <TabsTrigger value="optics">Optics</TabsTrigger>
      <TabsTrigger value="parts">Parts</TabsTrigger>
    </TabsList>
    <TabsContent value="replica">Electric carbine replica.</TabsContent>
    <TabsContent value="optics">Tube sight and holo sight.</TabsContent>
    <TabsContent value="parts">Magazines, a battery and a charger.</TabsContent>
  </Tabs>
</div>
```

### More tabs than fit: swipe on touch, chevrons with a mouse, arrow keys always

```tsx
<div className="max-w-sm w-full">
  <Tabs defaultValue="overview">
    <TabsList aria-label="Project sections">
      {['Overview', 'Activity', 'Members', 'Files', 'Reports', 'Settings', 'Billing', 'Integrations'].map((t) => (
        <TabsTrigger key={t} value={t.toLowerCase()}>
          {t}
        </TabsTrigger>
      ))}
    </TabsList>
    {['Overview', 'Activity', 'Members', 'Files', 'Reports', 'Settings', 'Billing', 'Integrations'].map((t) => (
      <TabsContent key={t} value={t.toLowerCase()}>
        {t} for the field day project.
      </TabsContent>
    ))}
  </Tabs>
</div>
```

### With a disabled tab

```tsx
<div className="max-w-sm w-full">
  <Tabs defaultValue="replica">
    <TabsList aria-label="Kit sections">
      <TabsTrigger value="replica">Replica</TabsTrigger>
      <TabsTrigger value="optics">Optics</TabsTrigger>
      <TabsTrigger value="parts" disabled>
        Parts
      </TabsTrigger>
    </TabsList>
    <TabsContent value="replica">Electric carbine replica.</TabsContent>
    <TabsContent value="optics">Tube sight and holo sight.</TabsContent>
    <TabsContent value="parts">Magazines, a battery and a charger.</TabsContent>
  </Tabs>
</div>
```

### Line, with icons and counts

```tsx
<div className="max-w-md w-full">
  <Tabs defaultValue="open" variant="line">
    <TabsList aria-label="Orders">
      <TabsTrigger value="open" icon={<Inbox />} count={12}>
        Open
      </TabsTrigger>
      <TabsTrigger value="packed" icon={<Package />} count={4}>
        Packed
      </TabsTrigger>
      <TabsTrigger value="archived" icon={<Archive />} count={0}>
        Archived
      </TabsTrigger>
    </TabsList>
    <TabsContent value="open">Twelve orders waiting to be packed.</TabsContent>
    <TabsContent value="packed">Four orders packed, waiting for the courier.</TabsContent>
    <TabsContent value="archived">No archived orders yet.</TabsContent>
  </Tabs>
</div>
```

### Vertical, fill: the underline moves to the inline-end edge

```tsx
<div className="max-w-md w-full">
  <Tabs defaultValue="profile" orientation="vertical">
    <TabsList aria-label="Account settings">
      <TabsTrigger value="profile" icon={<User />}>
        Profile
      </TabsTrigger>
      <TabsTrigger value="security" icon={<Shield />}>
        Security
      </TabsTrigger>
    </TabsList>
    <TabsContent value="profile">Callsign, squad and home field.</TabsContent>
    <TabsContent value="security">Password and signed-in devices.</TabsContent>
  </Tabs>
</div>
```

### Vertical, line

```tsx
<div className="max-w-md w-full">
  <Tabs defaultValue="profile" orientation="vertical" variant="line">
    <TabsList aria-label="Settings">
      <TabsTrigger value="profile" icon={<User />}>
        Profile
      </TabsTrigger>
      <TabsTrigger value="security" icon={<Shield />}>
        Security
      </TabsTrigger>
    </TabsList>
    <TabsContent value="profile">Callsign, squad and home field.</TabsContent>
    <TabsContent value="security">Password and signed-in devices.</TabsContent>
  </Tabs>
</div>
```

### Controlled: the page keeps track of which tab is open

```tsx
function ControlledExample() {
  const [value, setValue] = useState('replica')

  return (
    <div className="max-w-sm w-full">
      <div className="flex gap-2 mb-4">
        <Button size="sm" variant="secondary" onClick={() => setValue('replica')}>
          Show replica
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setValue('optics')}>
          Show optics
        </Button>
      </div>
      <Tabs value={value} onValueChange={setValue}>
        <TabsList aria-label="Kit sections">
          <TabsTrigger value="replica">Replica</TabsTrigger>
          <TabsTrigger value="optics">Optics</TabsTrigger>
        </TabsList>
        <TabsContent value="replica">Electric carbine replica.</TabsContent>
        <TabsContent value="optics">Tube sight and holo sight.</TabsContent>
      </Tabs>
    </div>
  )
}

<ControlledExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Give the tab row an `aria-label` that names the whole set. (tabs#name-the-tab-row)
- **SHOULD** · Keep tab labels to one or two words. (tabs#short-labels)
- **SHOULD** · Use tabs for equals: sections a person would move between freely. (tabs#tabs-for-equals)
- **SHOULD** · Use the `'line'` variant inside a card or settings panel, and the `'fill'` variant at the top of a view. (tabs#line-or-fill)
- **SHOULD** · Use a count for something a person would act on, like open orders or unread reports. (tabs#count-for-actionable)
- **SHOULD** · Put icons on all the tabs or on none of them. (tabs#icons-on-all-or-none)
- **SHOULD NOT** · Use tabs for steps in a sequence, because that's what `Stepper` is for. (tabs#no-tabs-for-steps)
- **SHOULD NOT** · Put a second row of tabs inside a panel. (tabs#no-nested-tab-rows)
- **SHOULD NOT** · Mix fill and line tabs on one page. (tabs#no-mixed-variants)
- **MUST NOT** · Use tabs to move between pages, because a tab changes what's shown, not where you are. (tabs#no-tabs-for-navigation)

## Anatomy

- **Tabs**: The root. Holds which tab is active, whether the page controls that or the component does.
- **TabsList**: The tablist, the row of tabs. It needs an aria-label (a name read out by screen readers). When the tabs don't fit, it scrolls sideways inside itself with no scrollbar: the edge that still hides tabs fades out, a swipe snaps the leftmost tab into place on touch, and with a mouse a chevron button sits over each fade.
- **TabsTrigger**: A single tab. Fill variant: the active tab sits on the neutral surface.selected, with primary text in semibold and a 2px (pixel) signal underline; orange is only that line, never a fill. Hovering an inactive tab adds a 12% signal tint. Line variant: the active tab is primary text over the 2px signal bar alone. In both, the line moves to the inline end (the side text runs towards) when the tabs are vertical, and slides to the new tab when the active one changes.
- **Icon**: Optional, before the label. aria-hidden, so screen readers skip it.
- **Count**: Optional, after the label. You see it as a number, and screen readers read it as part of the name: Open (12).
- **TabsContent**: A tabpanel, the area a tab shows. It's labelled by its tab and can take focus, so a keyboard user can reach panels that hold only text.
