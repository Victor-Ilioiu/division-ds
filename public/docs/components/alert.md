# Alert

> A message that sits in the page. It shows its tone three ways, as an icon, a word and a colour, so it still reads on a greyscale screen and through a screen reader.

- **Other names:** Banner, Callout, Notice
- Molecule. Source: `src/components/molecules/alert/Alert.tsx`
- Rendered docs page: `/components/alert`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A message that sits in the page and stays, such as a warning about this screen.
- **SHOULD** · A failed load, in the `hostile` tone with a retry.
- **SHOULD NOT** · Something that goes away on its own. Use [Toast](toast.md) instead when the message confirms something the person just did and can leave after a few seconds.

### Similar components

- Use [AlertDialog](alert-dialog.md) instead when the person must decide before anything else can happen, such as confirming a delete.
- Use [EmptyState](empty-state.md) instead when the load worked and there is simply nothing to show yet.

## Import

```tsx
import { Alert } from 'src/components/molecules/alert/Alert'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `tone` | `'info' \| 'ok' \| 'warning' \| 'hostile'` | `'info'` | Which colour, icon and word the alert carries. |
| `title` | `string` |  | Required. Screen readers hear the tone word in front of it. |
| `children` | `ReactNode` |  | The body text. |
| `live` | `boolean` | `false` | Only for an alert added after the page has loaded. It sets the role screen readers use to announce it: hostile and warning get role=alert (announced at once), info and ok get role=status (announced politely). |
| `onDismiss` | `() => void` |  | Adds the dismiss button. It runs once the alert has faded and its height has collapsed (M7), not on the click itself, so remove the alert from the page here. With reduced motion it runs straight away. |
| `dismissLabel` | `string` | `'Dismiss'` | The name screen readers give the dismiss button. |
| `action` | `ReactNode` |  | For example, a small Button. |
| `compact` | `boolean` | `false` | One line, for a toolbar, table header or card. The body sits inside the title paragraph, so pass plain inline text, not blocks. |
| `className` | `string` |  | Merged onto the root. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the root DOM element. |
| `...rest` | `Omit<HTMLAttributes<HTMLDivElement>, 'title' \| 'role'>` |  | You can't set role yourself: live decides it. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `tone`

The status the alert carries, three ways at once: an icon, a hidden word before the title ("Warning:") and the border colour. The body text stays neutral.

| Value | Meaning | Use when |
|---|---|---|
| `info` (default) | In progress, or neutral news: syncing, scheduled, a tip. | Something is happening or worth knowing, and it is neither good nor bad. |
| `ok` | Done or healthy: paid, delivered, passing, connected. | A task finished, or a system is working as it should. |
| `warning` | Degraded or needs attention, while still working: payment due soon, slow sync, low stock. | Someone should look soon, and nothing has failed yet. |
| `hostile` | Failed or destructive: a declined payment, a failed deploy, a delete that cannot be undone. | Something broke or was refused, or the action destroys data. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `compact` | Puts the icon, title and body on one line as a single sentence, with the action and the dismiss button at the end. Every tone cue stays. | The notice sits in a toolbar, a table header or a card, where the full alert is too tall. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the action you pass in, then to the dismiss button when onDismiss is set. The alert itself is never a stop, so an alert with neither has no stops at all. |
| `Enter` | On the dismiss button: starts the dismiss as the key goes down. The alert fades and collapses, then onDismiss runs. The alert does not move focus itself: once it leaves the page, focus falls back to the page body unless you move it to the next sensible control. |
| `Space` | On the dismiss button: the same dismiss as Enter, started when the key is released. Focus is not moved for you; move it to the next sensible control once the alert is gone. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Tones

```tsx
<div className="flex flex-col gap-4 w-full">
  <Alert tone="info" title="Depot hours changed">
    Weekend pickup now opens at 8am.
  </Alert>
  <Alert tone="ok" title="Manifest saved" />
  <Alert tone="warning" title="Depot closes early">
    The Brasov depot closes at 4pm today for maintenance.
  </Alert>
  <Alert tone="hostile" title="Sync failed">
    The last manifest sync could not reach the server.
  </Alert>
</div>
```

### With body and action

```tsx
<Alert
  title="Offline"
  action={
    <Button variant="secondary" size="sm">
      Retry
    </Button>
  }
>
  Changes are kept on this device.
</Alert>
```

### Compact

```tsx
<div className="flex flex-col gap-3 w-full">
  <Alert compact tone="info" title="Depot hours changed">
    Weekend pickup opens at 8am.
  </Alert>
  <Alert
    compact
    tone="warning"
    title="Low stock"
    action={
      <Button variant="secondary" size="sm">
        Reorder
      </Button>
    }
  >
    Three replicas left.
  </Alert>
</div>
```

### Dismissible (it has a close button), without the live prop, because it was on the page from the start

```tsx
function DismissibleExample() {
  const [dismissed, setDismissed] = useState(false)

  return dismissed ? (
    <Button variant="secondary" size="sm" onClick={() => setDismissed(false)}>
      Restore alert
    </Button>
  ) : (
    <Alert
      tone="warning"
      title="Depot closes early"
      onDismiss={() => setDismissed(true)}
      dismissLabel="Dismiss depot notice"
    >
      The Brasov depot closes at 4pm today for maintenance.
    </Alert>
  )
}

<DismissibleExample />
```

### Live: it appears after a click, and a screen reader announces it straight away

```tsx
function LiveExample() {
  const [shown, setShown] = useState(false)

  return (
    <div className="flex flex-col gap-3 w-full">
      <Button
        variant="secondary"
        size="sm"
        wrapperClassName="self-start"
        onClick={() => setShown(true)}
      >
        Trigger a live alert
      </Button>
      {shown ? (
        <Alert live tone="hostile" title="Sync failed" onDismiss={() => setShown(false)}>
          The last manifest sync could not reach the server.
        </Alert>
      ) : null}
    </div>
  )
}

<LiveExample />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Set `live` only when the alert appears in response to something the person did. (alert#live-for-responses)
- **MUST** · Name the dismiss button for what it closes (`dismissLabel`) when there is more than one alert on a page. (alert#dismiss-names-what)
- **MUST** · Move keyboard focus to the next sensible control after a dismiss, because the alert's own dismiss button disappears with it and focus would otherwise drop back to the top of the page. (alert#focus-after-dismiss)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Focus" line (a Dismiss button that removes its own item moves focus on; focus never drops to the page)).
- **SHOULD** · Start the title with what happened, and the body with what to do. (alert#title-then-action)
- **SHOULD** · Use `compact` where a full alert would push the content it describes out of view, with the body kept to one short phrase and no paragraphs or lists. (alert#compact-short)
- **SHOULD NOT** · Use an alert for something that will go away on its own, because that is a `Toast`. (alert#no-alert-for-transient)
- **SHOULD NOT** · Colour the body text in the tone. (alert#no-tone-body-text)
- **SHOULD NOT** · Stack more than two alerts, because the second one is usually detail for the first. (alert#no-more-than-two)

## Anatomy

- **Container**: A raised surface with a 1px (one pixel) border in the tone's text colour on all four sides. There's no stripe down one side.
- **Icon**: Shows the tone without relying on colour. Marked aria-hidden, so screen readers skip it.
- **Tone word**: 'Warning:' before the title. It's hidden on screen and read out by screen readers.
- **Title**: Required.
- **Body**: In secondary text, not in the tone colour.
- **Action**: Optional, usually a small Button.
- **Dismiss**: Optional. A ghost IconButton (an icon-only button with no fill).
- **Compact layout**: One line: a 16px icon, then the title and body as one sentence, then the action and dismiss button. Long text wraps onto a new line instead of being cut off.
