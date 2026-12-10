# StatusChip

> A small filled tag with one short uppercase word in the data font, beside a row or a value: NEW, CAP, TREND. It is a solid Badge with a fixed size and type, so it adds no colour of its own.

- Atom. Source: `src/components/atoms/status-chip/StatusChip.tsx`
- Rendered docs page: `/components/status-chip`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · One short state word beside a row or a value in a dense panel, such as NEW beside a list row.
- **SHOULD NOT** · A status that needs a sentence, an icon or a colour someone chose. Use [Badge](badge.md) instead when the status needs more than one short word, an icon or a custom colour.

### Similar components

- Use [Tag](tag.md) instead when the chip can be removed, such as an active filter.

## Import

```tsx
import { StatusChip } from 'src/components/atoms/status-chip/StatusChip'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. One short word. |
| `tone` | `'neutral' \| 'signal' \| 'ok' \| 'warning' \| 'hostile' \| 'info'` | `'neutral'` | A Badge status tone. neutral by default; signal only for the one thing to act on. |
| `className` | `string` |  | Merged with the component's classes. |
| `ref` | `Ref<HTMLSpanElement>` |  | Passed through to the Badge. |
| `...rest` | `HTMLAttributes<HTMLSpanElement>` |  | Every native attribute, except the Badge props it fixes (size, emphasis, dot, icon, color, severity). |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `tone`

The status the chip shows, as the solid Badge's fill and ink for that tone. Signal only for the one thing on screen to act on.

| Value | Meaning | Use when |
|---|---|---|
| `neutral` (default) | Inactive, or plain information with no status: a draft, an archived item, a count. | The thing has no state worth colouring, or is switched off. |
| `signal` | Brand emphasis in orange: a sale, a new feature, the selected thing. Not good or bad news. | The eye should land on it for a reason that is neither success nor failure. |
| `ok` | Done or healthy: paid, delivered, passing, connected. | A task finished, or a system is working as it should. |
| `warning` | Degraded or needs attention, while still working: payment due soon, slow sync, low stock. | Someone should look soon, and nothing has failed yet. |
| `hostile` | Failed or destructive: a declined payment, a failed deploy, a delete that cannot be undone. | Something broke or was refused, or the action destroys data. |
| `info` | In progress, or neutral news: syncing, scheduled, a tip. | Something is happening or worth knowing, and it is neither good nor bad. |

## Keyboard

Takes no keyboard input. Not focusable: a status word, read in place with the row or value it sits beside.

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Tones

```tsx
<StatusChip label="Idle" />
<StatusChip tone="signal" label="New" />
<StatusChip tone="ok" label="Done" />
<StatusChip tone="warning" label="Cap" />
<StatusChip tone="hostile" label="Fail" />
<StatusChip tone="info" label="Trend" />
```

### Beside a value

```tsx
<span className="font-data text-sm text-[var(--color-text-primary)]">12.4K</span>
<StatusChip tone="warning" label="Cap" />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Keep it to one word of up to about six letters. (status-chip#one-short-word)
- **SHOULD** · Pick a status tone by what it means, not by the colour you want. (division-ds#tone-by-meaning)
- **SHOULD NOT** · Put more than one `signal` chip on a screen. (status-chip#no-second-signal-chip)
- **SHOULD NOT** · Make it the only place a status lives in a column people sort or filter by. (status-chip#no-only-status-in-sorted-column)

## Anatomy

- **Badge**: A solid Badge at size sm, 18px tall. Every fill and ink pair is the Badge’s gated one.
- **Word**: JetBrains Mono, 11px, uppercase, semibold.
