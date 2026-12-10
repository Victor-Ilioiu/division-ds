# ToolCall

> A tool the assistant ran, shown right where it ran. It has the status as a word and a small symbol, a title, the tool name and how long it took, with the input and output folded away behind a button.

- **Other names:** Tool use
- Molecule. Source: `src/components/molecules/tool-call/ToolCall.tsx`
- Rendered docs page: `/components/tool-call`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · An assistant reply that ran a tool, such as a query, a lookup or a calculation.
- **SHOULD NOT** · An action with side effects that needs a yes first. Use [ApprovalRequest](approval-request.md) instead when the assistant needs a yes before it acts.

## Import

```tsx
import { ToolCall } from 'src/components/molecules/tool-call/ToolCall'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` |  | Required. The tool's own name, shown in a monospaced font. |
| `title` | `string` |  | A plain-language description of the call, shown above the name. |
| `status` | `'running' \| 'done' \| 'failed'` |  | Required. Shown as a word, a symbol and a colour. |
| `duration` | `string` |  | How long it took, for example "1.2 s". |
| `input` | `ReactNode` |  | What the assistant sent the tool. Folded away by default. |
| `output` | `ReactNode` |  | What came back. Folded away by default. |
| `defaultOpen` | `boolean` | `false` | Starts with the details showing. |
| `className` | `string` |  | Added to the panel. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `status`: Where the call stands, shown three ways at once: a glyph, a Badge with the word, and the tone’s colour on both.
  - `running`: The tool is still working: a Spinner and a Running badge, both in the info colour.
  - `done`: The call finished: a check and a Done badge, both in the ok colour.
  - `failed`: The call did not succeed: an alert circle and a Failed badge, both in the hostile colour. Say what happened instead in the reply.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves to the "Show details" button, the one stop, present only when the call has an input or an output. Once the details are open, Tab goes on into anything focusable in them. The name, status and duration are never stops. |
| `Enter` | On "Show details", opens the input and output under the button, which then reads "Hide details"; on "Hide details", closes them. Focus stays on the button either way. |
| `Space` | On "Show details" or "Hide details", does the same as Enter when the key is released, and focus stays on the button. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type ToolCallStatus = 'running' | 'done' | 'failed'
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Running, done and failed

```tsx
<div className="flex w-full max-w-xl flex-col gap-3">
  <ToolCall name="query_stock_levels" title="Read stock levels at Depot 4" status="running" />
  <ToolCall
    name="query_stock_levels"
    title="Read stock levels at Depot 4"
    status="done"
    duration="1.2 s"
    input={'{ "depot": 4, "below_reorder_point": true }'}
    output={'[\n  { "sku": "K-41", "on_hand": 6, "reorder_at": 10 },\n  { "sku": "TP-08", "on_hand": 3, "reorder_at": 8 }\n]'}
  />
  <ToolCall
    name="fetch_supplier_lead_times"
    title="Check supplier lead times"
    status="failed"
    duration="4.0 s"
    output="Timed out after 4 s. The supplier feed did not answer."
  />
</div>
```

### Without a title, details open

```tsx
<div className="flex w-full max-w-xl flex-col gap-3">
  <ToolCall
    name="count_pallets"
    status="done"
    duration="0.3 s"
    input={'{ "depot": 4, "bay": 2 }'}
    output="14 pallets"
    defaultOpen
  />
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Give each call a title a person understands: "Read stock levels at Depot 4", not just the function name. (tool-call#title-a-person-understands)
- **SHOULD** · Show the call even when it's boring, because seeing the work is how a reader learns to trust it, or to catch a mistake. (tool-call#show-every-call)
- **SHOULD** · Mention a failure in the reply text too, along with what the assistant did instead. (tool-call#mention-failure-in-reply)
- **SHOULD NOT** · Give a call its own live region (an area screen readers announce on change), because the thread's busy status speaks for the whole turn. (tool-call#no-own-live-region)
- **SHOULD NOT** · Open the details by default for long payloads, because the reply is what matters and the payload is the evidence. (tool-call#no-open-long-payloads)
- **MUST NOT** · Use a `ToolCall` for something with a side effect the person hasn't agreed to; ask with `ApprovalRequest` first. (tool-call#no-unapproved-side-effects)

## Anatomy

- **Panel**: A thin frame on surface.raised. It's marked as a separate block, so the message's screen reader announcement skips it.
- **Status glyph**: A Spinner while running, a check when done, an alert circle when failed. Decoration only.
- **Title and name**: The title written for people, then the tool's own name in a monospaced font. With no title, the name comes first.
- **Status badge**: Running, Done or Failed as a word in the tone's colour. Colour is never the only signal.
- **Duration**: In a monospaced font with equal-width digits, for example "1.2 s".
- **Details**: A "Show details" button (with aria-expanded, which tells screen readers whether it's open) above Input and Output. Those wrap onto new lines instead of scrolling sideways.
