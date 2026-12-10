# Timeline

> Events in time order down a vertical line. Each one has a square marker with an icon, a title line, a time and an optional body. You can group them by day, or not.

- **Other names:** Activity feed
- Molecule. Source: `src/components/molecules/timeline/Timeline.tsx`
- Rendered docs page: `/components/timeline`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A record of what happened to one thing, newest or oldest first, such as a shipment, a depot or an account.
- **SHOULD NOT** · Steps of a flow someone is going through. Use [Stepper](stepper.md) instead when the person is in the middle of a flow of steps.
- **SHOULD NOT** · Rows people sort and compare. Use [DataTable](data-table.md) instead when people sort and compare the entries across columns.

### Similar components

- Use [LogFeed](log-feed.md) instead when the events are a running stream from a system and only the last few matter.
- Use [CommentThread](comment-thread.md) instead when people discuss the item, rather than recording what happened to it.
- Use [ChatThread](chat-thread.md) instead when the record is a conversation with an assistant.

## Import

```tsx
import { Timeline, TimelineGroup, TimelineItem } from 'src/components/molecules/timeline/Timeline'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label (Timeline)` | `string` |  | Required. Names the list. |
| `className (Timeline)` | `string` |  | Added to the root ol. |
| `title (TimelineGroup)` | `string` |  | Required. A day or a period, for example "Today". |
| `level (TimelineGroup)` | `2 \| 3 \| 4` | `3` | The heading level of the group title (2 means an h2, and so on). |
| `icon (TimelineItem)` | `ReactNode` |  | Required. A lucide icon, there for decoration only. |
| `tone (TimelineItem)` | `'neutral' \| 'signal' \| 'ok' \| 'warning' \| 'hostile' \| 'info'` | `'neutral'` | Colours the marker, with the same meanings as Badge. The title still says it in words. |
| `title (TimelineItem)` | `ReactNode` |  | Required. What happened, in one line. |
| `meta (TimelineItem)` | `ReactNode` |  | Beside the title: who did it, or a Badge with the outcome. |
| `time (TimelineItem)` | `string` |  | Required. An ISO datetime (a date and time written in the international standard format), used for <time dateTime>. |
| `timeLabel (TimelineItem)` | `string` |  | Required. What people see, for example "09:40" or "Mon 12 Oct". |
| `details (TimelineItem)` | `ReactNode` |  | Extra information, folded away behind a "Show details" button. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `level` on `TimelineGroup`

Which heading element the group title renders. The look stays the same at every level; pick the one below the heading the timeline sits under.

| Value | Meaning | Use when |
|---|---|---|
| `3` (default) | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `2` | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |

### `tone` on `TimelineItem`

The status of one event, as the colour of its marker’s icon and outline, with Badge’s meanings. The title still says it in words.

| Value | Meaning | Use when |
|---|---|---|
| `neutral` (default) | Inactive, or plain information with no status: a draft, an archived item, a count. | The thing has no state worth colouring, or is switched off. |
| `signal` | Brand emphasis in orange: a sale, a new feature, the selected thing. Not good or bad news. | The eye should land on it for a reason that is neither success nor failure. |
| `ok` | Done or healthy: paid, delivered, passing, connected. | A task finished, or a system is working as it should. |
| `warning` | Degraded or needs attention, while still working: payment due soon, slow sync, low stock. | Someone should look soon, and nothing has failed yet. |
| `hostile` | Failed or destructive: a declined payment, a failed deploy, a delete that cannot be undone. | Something broke or was refused, or the action destroys data. |
| `info` | In progress, or neutral news: syncing, scheduled, a tip. | Something is happening or worth knowing, and it is neither good nor bad. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through the events in time order, stopping on anything focusable you put in an event (a link in its title, meta or body) and on its "Show details" button when it has details. Hidden details are skipped until they are shown. The list, the markers and the times are never stops. |
| `Enter` | On "Show details", opens the details under the button, which then reads "Hide details"; on "Hide details", closes them. Focus stays on the button either way. |
| `Space` | On "Show details" or "Hide details", does the same as Enter when the key is released, and focus stays on the button. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type TimelineTone = 'neutral' | 'signal' | 'ok' | 'warning' | 'hostile' | 'info'
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Grouped by day

```tsx
<div className="w-full max-w-xl">
  <Timeline label="Activity on Depot 4">
    <TimelineGroup title="Today" level={4}>
      <TimelineItem
        icon={<Truck />}
        tone="info"
        title="Shipment SHP-204 left for Sibiu"
        meta="Dispatch"
        time="2026-10-15T09:40:00+03:00"
        timeLabel="09:40"
      >
        Nine items, 22.1 kg, with the regular courier.
      </TimelineItem>
      <TimelineItem
        icon={<Phone />}
        title="Call with Ilse Varga"
        meta={
          <>
            <span>Oskar Behn</span>
            <Badge tone="ok">Resolved</Badge>
          </>
        }
        time="2026-10-15T08:15:00+03:00"
        timeLabel="08:15"
        details="Agreed to move the Friday pickup to Thursday morning. Bay 2 stays free until noon."
      >
        The late pallet from Arad is booked for tomorrow.
      </TimelineItem>
    </TimelineGroup>
    <TimelineGroup title="Yesterday" level={4}>
      <TimelineItem
        icon={<TriangleAlert />}
        tone="warning"
        title="Floor scale out of calibration"
        time="2026-10-14T16:05:00+03:00"
        timeLabel="16:05"
      >
        Readings 0.4 kg high. Work order WO-32 opened.
      </TimelineItem>
      <TimelineItem
        icon={<PackageCheck />}
        tone="ok"
        title="Inbound delivery checked in"
        time="2026-10-14T10:30:00+03:00"
        timeLabel="10:30"
      />
    </TimelineGroup>
  </Timeline>
</div>
```

### Without groups

```tsx
<div className="w-full max-w-xl">
  <Timeline label="Work order WO-29">
    <TimelineItem icon={<Wrench />} title="Opened" time="2026-10-09T08:00:00+03:00" timeLabel="Fri 9 Oct" />
    <TimelineItem
      icon={<Wrench />}
      tone="signal"
      title="Assigned to Mara Lind"
      time="2026-10-12T11:20:00+03:00"
      timeLabel="Mon 12 Oct"
    />
    <TimelineItem
      icon={<CircleCheck />}
      tone="ok"
      title="Closed: pallet jack serviced"
      time="2026-10-13T15:45:00+03:00"
      timeLabel="Tue 13 Oct"
    />
  </Timeline>
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Pair every status colour with a word, because colour alone is not a status. (division-ds#status-with-word)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Status" line).
- **SHOULD** · Label the timeline for what it records, for example "Activity on Depot 4". (timeline#label-what-it-records)
- **SHOULD** · Group by day once there are more than a handful of events. (timeline#group-by-day)
- **SHOULD** · Keep the title to one line, and put the rest in the body or `details`. (timeline#one-line-title)
- **SHOULD** · Pick a status tone by what it means, not by the colour you want. (division-ds#tone-by-meaning)
- **SHOULD NOT** · Use a `Timeline` for a flow someone is going through, because that is what `Stepper` is for. (timeline#no-flows)
- **SHOULD NOT** · Put the only copy of something important in `details`. (timeline#no-only-copy-in-details)
- **SHOULD NOT** · Colour every marker, because neutral is the default for a reason. (timeline#no-colour-every-marker)

## Anatomy

- **List**: An ol (numbered list element) named by label. It holds items, groups, or both.
- **Group**: A list item with a heading in a monospaced font, a thin line running to the edge, and its own ol.
- **Marker**: A 28px (pixel) square holding the icon, outlined and coloured by tone.
- **Rail**: A thin line from each marker to the next. There's none after the last event in a list.
- **Title line**: The title, then meta, then the time on the right inside a <time dateTime> element, which gives machines the exact date.
- **Body**: Optional text under the title.
- **Details**: Optional, hidden behind a "Show details" button. The button has aria-expanded, which tells screen readers whether the details are open.
