# LogFeed

> A short, read-only list of recent events in the data font: "01 name → detail", the newest line bright and the older ones at rest, with an optional prompt line on top.

- **Other names:** Event log, Log viewer
- Molecule. Source: `src/components/molecules/log-feed/LogFeed.tsx`
- Rendered docs page: `/components/log-feed`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · The last few things that happened, such as recent sync events beside a dashboard panel.
- **SHOULD NOT** · A live shell session. Use [Terminal](terminal.md) instead when the process is live and the person can type into it.
- **SHOULD NOT** · Notifications people act on. Use [ListItem](list-item.md) instead when each entry carries an action, such as Open or Dismiss.

### Similar components

- Use [Timeline](timeline.md) instead when the events belong to one thing, such as a shipment, and its whole history matters.

## Import

```tsx
import { LogFeed } from 'src/components/molecules/log-feed/LogFeed'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. Names the log region. |
| `entries` | `{ name: ReactNode; detail?: ReactNode }[]` |  | Required. Oldest first; the last one is the newest. |
| `prompt` | `ReactNode` |  | A line above the entries, followed by a caret. |
| `start` | `number` | `1` | The number of the first entry. |
| `className` | `string` |  | Merged with the component's classes. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the log div. |

## Keyboard

Takes no keyboard input. Not focusable: a short read-only list with nothing to operate, read in place.

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type LogFeedEntry = {
  /** What happened: an agent, a tool, a note name. */
  name: ReactNode
  /** Shown after an arrow: "→ wrote research/x.md". */
  detail?: ReactNode
}
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Recent events

```tsx
const EVENTS = [
  { name: 'sync', detail: 'pulled 12 orders' },
  { name: 'stock', detail: 'North depot below 40' },
  { name: 'export', detail: 'wrote stock-2026-11.csv' },
  { name: 'label', detail: 'printed 8 shipping labels' },
]

<div className="w-full max-w-md">
  <LogFeed label="Recent events" entries={EVENTS} />
</div>
```

### With a prompt line, numbered from 41

```tsx
const EVENTS = [
  { name: 'sync', detail: 'pulled 12 orders' },
  { name: 'stock', detail: 'North depot below 40' },
  { name: 'export', detail: 'wrote stock-2026-11.csv' },
  { name: 'label', detail: 'printed 8 shipping labels' },
]

<div className="w-full max-w-md">
  <LogFeed label="Order watch" prompt="watch orders --site north" entries={EVENTS.slice(0, 2)} start={41} />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Keep it to the last 5 to 10 entries. (log-feed#last-entries)
- **SHOULD** · Write the name as the thing that acted and the detail as what it did. (log-feed#name-and-detail)
- **SHOULD NOT** · Put actions in it, because it is read-only. (log-feed#no-actions)
- **SHOULD NOT** · Use it for prose, because long text belongs in the body font. (log-feed#no-prose)

## Anatomy

- **Log region**: A div with role="log", named by label, so new lines are announced politely.
- **Prompt**: Optional. A ">" then the prompt text and a block caret, which pulses only without reduced motion.
- **Entries**: A numbered ordered list. The newest line is text.active; older lines text.rest; numbers text.muted.
