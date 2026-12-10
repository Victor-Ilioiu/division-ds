# KnowledgeGraph

> A 3D map of linked notes. Each note is a glowing point sized by its links and coloured by group, each link a hairline, with drifting dust behind them. Hover lights a note and its neighbours, a click makes it active in place, without moving the camera: the active note glows a little brighter and is held in a crosshair ring, with a callout tied to it by a leader line, a double click opens it. Reset view at the centre clears the pick and returns to the overview. three.js loads in its own chunk, only when a graph mounts.

- **Other names:** Graph view, Network graph
- Organism. Source: `src/components/organisms/knowledge-graph/KnowledgeGraph.tsx`
- Rendered docs page: `/components/knowledge-graph`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Showing how a few dozen to a few hundred linked notes cluster, so people can find one by its neighbours.
- **SHOULD NOT** · Data with a value per item or a trend. Use [ChartPanel](chart-panel.md) instead when each item has a value, or the data changes over time.
- **SHOULD NOT** · A hierarchy, which reads better as a Sidebar or a nested List.

## Import

```tsx
import { KnowledgeGraph } from 'src/components/organisms/knowledge-graph/KnowledgeGraph'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- WebGL 2 for the map. Without it the component shows its note list as buttons instead, so every note stays reachable.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. The graph’s accessible name, for example "Map of notes". |
| `title` | `string` | `'Graph'` | The title in the header bar over the map. |
| `nodes` | `{ id: string; label: string; group: string }[]` |  | Required. One entry per note. |
| `links` | `{ source: string; target: string }[]` |  | Required. Note ids, either direction. |
| `groups` | `{ id: string; label: string; color: CategoryColor }[]` |  | Required. One per group, in legend order. Keep it to about five; a note whose group is missing draws in the link grey. |
| `highlight` | `string[] \| null` |  | Ids to light up, such as search matches. Everything else dims. null lights everything. |
| `hideOrphans` | `boolean` | `false` | Leaves out notes with no links. |
| `focusId` | `string \| null` |  | A note to bring the camera to and make active, for example one picked in a list beside the graph. A pick on the map itself does not move the camera. |
| `previewId` | `string \| null` | `null` | A note to light as if hovered, without moving the camera: the list row under the pointer. |
| `aside` | `ReactNode` |  | A panel inside the frame, left of the map from lg up and above it below lg. |
| `onSelect` | `(id: string \| null) => void` |  | Required. A note was picked (its id), or the pick was cleared by clicking empty space or Reset view (null). |
| `onOpen` | `(id: string) => void` |  | A note was opened: a double click on it, or Open in its callout. Without it the callout has no Open button. |
| `className` | `string` |  | Merged with the root's classes. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the root div. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `color` on `GraphGroup`

A category colour for one group of nodes, painted as the node fill. It says which group a node belongs to, never good or bad.

| Value | Meaning | Use when |
|---|---|---|
| `gray` | A category hue with no status meaning, and the quietest of the ten. | A catch-all group such as Other or Unsorted, or the category got gray from CATEGORY_COLORS. |
| `brown` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `orange` | A category hue with no status meaning: orange here is not the brand signal. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `yellow` | A category hue with no status meaning: yellow here is not a warning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `green` | A category hue with no status meaning: green here is not a success. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `teal` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `blue` | A category hue with no status meaning: blue here is not information or progress. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `purple` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `pink` | A category hue with no status meaning. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |
| `red` | A category hue with no status meaning: red here is not an error. | The category got this hue from CATEGORY_COLORS when it was made, and keeps it on every screen. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `hideOrphans` | Leaves out notes with no links, from the map and from the note list. | Unlinked notes would only scatter dots round the edge, and the map is for reading how notes connect. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through whatever you pass in aside, then Reset view on the map, then Open on the callout while a note is active and onOpen is given, then one button per note in the note list. The list is visually hidden while the map shows (it is the keyboard and screen reader route), so focus on it is not seen; without WebGL it is the visible view. The canvas and the hub are never stops. |
| `Enter` | On a note in the list, calls onSelect with that note; the map flies to it and marks it active once you pass it back as focusId. Focus stays on the note's button. On Reset view, clears the selection (onSelect gets null) and flies the map back to the overview; focus stays on the button. On Open, calls onOpen with the active note. |
| `Space` | On a note, Reset view or Open, does what Enter does on it, when the key is released. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type GraphCategory = 'blue' | 'brown' | 'gray' | 'green' | 'orange' | 'pink' | 'purple' | 'red' | 'teal' | 'yellow'
```

```ts
export type GraphNode = { id: string; label: string; group: string }
```

```ts
export type GraphLink = { source: string; target: string }
```

```ts
export type GraphGroup = { id: string; label: string; color: GraphCategory }
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Forty notes in four groups

```tsx
const GROUPS: GraphGroup[] = [
  { id: 'ops', label: 'Operations', color: 'blue' },
  { id: 'stock', label: 'Stock', color: 'teal' },
  { id: 'people', label: 'People', color: 'purple' },
  { id: 'notes', label: 'Notes', color: 'gray' },
]

const TOPICS: Record<string, string[]> = {
  ops: ['Packing guide', 'Carrier rates', 'Returns flow', 'Label printer setup', 'Pick list rules', 'Late parcel steps', 'Weekend cover', 'Courier contacts', 'Damaged goods', 'Daily close'],
  stock: ['Reorder points', 'North depot count', 'Harbour store count', 'Supplier list', 'Seasonal forecast', 'Spare parts', 'Stock audit', 'Bin layout', 'Slow movers', 'Price review'],
  people: ['Rota template', 'New starter checklist', 'Training plan', 'Holiday calendar', 'Team contacts', 'Safety briefing', 'Shift handover', 'Review notes', 'Hiring plan', 'Desk map'],
  notes: ['Meeting notes', 'Ideas list', 'Open questions', 'Reading list', 'Glossary', 'Decision log', 'Weekly summary', 'Retro notes', 'Parking lot', 'Inbox'],
}

function sampleGraph(): { nodes: GraphNode[]; links: GraphLink[] } {
  const nodes: GraphNode[] = Object.entries(TOPICS).flatMap(([group, labels]) =>
    labels.map((label, index) => ({ id: `${group}-${index}`, label, group })),
  )
  const links: GraphLink[] = []
  for (const group of Object.keys(TOPICS)) {
    for (let index = 1; index < 10; index++) {
      if (index === 9 && group === 'notes') continue // one orphan, for hideOrphans
      links.push({ source: `${group}-0`, target: `${group}-${index}` })
      if (index % 3 === 0) links.push({ source: `${group}-${index}`, target: `${group}-${index - 1}` })
    }
  }
  links.push(
    { source: 'ops-0', target: 'stock-0' },
    { source: 'stock-3', target: 'ops-1' },
    { source: 'people-0', target: 'ops-6' },
    { source: 'notes-5', target: 'stock-9' },
    { source: 'notes-0', target: 'people-7' },
  )
  return { nodes, links }
}

function GraphExample({ withAside }: { withAside?: boolean }) {
  const { nodes, links } = useMemo(sampleGraph, [])
  const [selected, setSelected] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const aside = withAside ? (
    <ul className="flex flex-col p-1">
      {nodes.slice(0, 20).map(node => (
        <li key={node.id}>
          <button
            type="button"
            className="w-full px-2 py-1 text-left text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]"
            onPointerEnter={() => setPreview(node.id)}
            onPointerLeave={() => setPreview(null)}
            onClick={() => setSelected(node.id)}
          >
            {node.label}
          </button>
        </li>
      ))}
    </ul>
  ) : undefined
  return (
    <div className="w-full">
      <KnowledgeGraph
        label="Map of notes"
        nodes={nodes}
        links={links}
        groups={GROUPS}
        focusId={selected}
        previewId={preview}
        aside={aside}
        onSelect={setSelected}
        onOpen={setSelected}
      />
      <p className="mt-2 font-data text-sm text-[var(--color-text-secondary)]" aria-live="polite">
        {selected ? `Active: ${selected}` : 'No note active'}
      </p>
    </div>
  )
}

<GraphExample />
```

### With a note list beside the map: hovering a row lights its note, clicking it brings the camera there

```tsx
const GROUPS: GraphGroup[] = [
  { id: 'ops', label: 'Operations', color: 'blue' },
  { id: 'stock', label: 'Stock', color: 'teal' },
  { id: 'people', label: 'People', color: 'purple' },
  { id: 'notes', label: 'Notes', color: 'gray' },
]

const TOPICS: Record<string, string[]> = {
  ops: ['Packing guide', 'Carrier rates', 'Returns flow', 'Label printer setup', 'Pick list rules', 'Late parcel steps', 'Weekend cover', 'Courier contacts', 'Damaged goods', 'Daily close'],
  stock: ['Reorder points', 'North depot count', 'Harbour store count', 'Supplier list', 'Seasonal forecast', 'Spare parts', 'Stock audit', 'Bin layout', 'Slow movers', 'Price review'],
  people: ['Rota template', 'New starter checklist', 'Training plan', 'Holiday calendar', 'Team contacts', 'Safety briefing', 'Shift handover', 'Review notes', 'Hiring plan', 'Desk map'],
  notes: ['Meeting notes', 'Ideas list', 'Open questions', 'Reading list', 'Glossary', 'Decision log', 'Weekly summary', 'Retro notes', 'Parking lot', 'Inbox'],
}

function sampleGraph(): { nodes: GraphNode[]; links: GraphLink[] } {
  const nodes: GraphNode[] = Object.entries(TOPICS).flatMap(([group, labels]) =>
    labels.map((label, index) => ({ id: `${group}-${index}`, label, group })),
  )
  const links: GraphLink[] = []
  for (const group of Object.keys(TOPICS)) {
    for (let index = 1; index < 10; index++) {
      if (index === 9 && group === 'notes') continue // one orphan, for hideOrphans
      links.push({ source: `${group}-0`, target: `${group}-${index}` })
      if (index % 3 === 0) links.push({ source: `${group}-${index}`, target: `${group}-${index - 1}` })
    }
  }
  links.push(
    { source: 'ops-0', target: 'stock-0' },
    { source: 'stock-3', target: 'ops-1' },
    { source: 'people-0', target: 'ops-6' },
    { source: 'notes-5', target: 'stock-9' },
    { source: 'notes-0', target: 'people-7' },
  )
  return { nodes, links }
}

function GraphExample({ withAside }: { withAside?: boolean }) {
  const { nodes, links } = useMemo(sampleGraph, [])
  const [selected, setSelected] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const aside = withAside ? (
    <ul className="flex flex-col p-1">
      {nodes.slice(0, 20).map(node => (
        <li key={node.id}>
          <button
            type="button"
            className="w-full px-2 py-1 text-left text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]"
            onPointerEnter={() => setPreview(node.id)}
            onPointerLeave={() => setPreview(null)}
            onClick={() => setSelected(node.id)}
          >
            {node.label}
          </button>
        </li>
      ))}
    </ul>
  ) : undefined
  return (
    <div className="w-full">
      <KnowledgeGraph
        label="Map of notes"
        nodes={nodes}
        links={links}
        groups={GROUPS}
        focusId={selected}
        previewId={preview}
        aside={aside}
        onSelect={setSelected}
        onOpen={setSelected}
      />
      <p className="mt-2 font-data text-sm text-[var(--color-text-secondary)]" aria-live="polite">
        {selected ? `Active: ${selected}` : 'No note active'}
      </p>
    </div>
  )
}

<GraphExample withAside />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Load the screen that holds it lazily, like a chart, because three.js is a few hundred kB. (knowledge-graph#lazy-load)
- **SHOULD** · Pair it with a searchable list in `aside`, and pass the row under the pointer as `previewId`. (knowledge-graph#searchable-list-aside)
- **SHOULD** · Use one category colour per group, about five at most. (knowledge-graph#few-category-colours)
- **MUST NOT** · Make anything move on its own, such as autoplay. (division-ds#no-autoplay)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Motion" line).
- **MUST NOT** · Make the map the only way to a note, because the note list is the route for keyboards and screen readers. (knowledge-graph#no-map-only-route)

## Anatomy

- **Frame**: A bordered surface.sunken box, up to 640px tall, with an optional aside panel on the left (a note list) at the map’s height.
- **Map**: role="img", named by label with the note and link counts. Points in the category fills, links in border.control, the hub and active note in the accent.
- **Header and readout**: A PanelHeader with the counts at top left; the camera’s azimuth and elevation (AZ/EL) at top right, in 11px uppercase mono.
- **Callout**: A surface.overlay box beside the hovered or active note: its label, a "/ ACTIVE" or "/ NOTE" tag, its group and link count, and Open on the active note.
- **Active marker**: The active note glows a little brighter and is held in a crosshair ring in the accent, sized to the note.
- **Cursor**: A thin crosshair ring that follows the pointer and closes round a note in the accent.
- **Cluster pills**: A pill over each group’s centre, decorative.
- **Reset view**: A secondary Button at top right, beside the readout, that clears the active note and flies the camera back to the starting overview. The ringed dot at the map’s centre does the same on click and names itself on hover; it is skipped by Tab, since the Button is always in reach.
- **Legend and note list**: Groups with counts under the map, and every note as a button: visually hidden with WebGL, shown without it. This is the keyboard and screen-reader route.
