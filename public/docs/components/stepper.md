# Stepper

> Shows where someone is in a flow of several steps. Finished steps get a check mark on the neutral selected surface, with no orange; the current one takes the neutral selected look (a selected surface with a 2px signal underline), and the rest wait as outlines.

- **Other names:** Steps, Step indicator
- Molecule. Source: `src/components/molecules/stepper/Stepper.tsx`
- Rendered docs page: `/components/stepper`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Showing where someone is in a flow of two to five steps.
- **SHOULD NOT** · Sections that are equally important. Use [Tabs](tabs.md) instead when the sections are equal and visited in any order.
- **SHOULD NOT** · A single step, which needs no stepper.

### Similar components

- Use [Accordion](accordion.md) instead when people open sections by their heading, in any order, such as frequently asked questions.
- Use [Breadcrumbs](breadcrumbs.md) instead when the trail shows the levels of a hierarchy, not the steps of a flow.
- Use [Pagination](pagination.md) instead when the person moves through one long list a page at a time.
- Use [KanbanBoard](kanban-board.md) instead when many items move through named stages at once.
- Use [Timeline](timeline.md) instead when the steps already happened and are a record, not a flow someone is in.

## Import

```tsx
import { Stepper } from 'src/components/molecules/stepper/Stepper'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `steps` | `Step[]` |  | Required. { label: string; description?: string }. |
| `current` | `number` |  | Counts from 0. steps.length means every step is complete. |
| `label` | `string` | `'Progress'` | The list's accessible name, the name screen readers announce. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Horizontal runs in a row from sm up and stacks below it. Vertical is a column at every width, with connectors. |
| `className` | `string` |  | Merged with the root classes. If two Tailwind utilities clash, the later one wins. |
| `ref` | `Ref<HTMLOListElement>` |  | Passed through to the root ol. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `orientation`

Which way the steps run. The markers, colours and spoken status are the same either way.

| Value | Meaning | Use when |
|---|---|---|
| `horizontal` (default) | A row from the sm breakpoint up, with connectors spanning the width between markers. Below sm the steps stack. | The steps lead a multi-step flow, like a checkout, across the top of the page. |
| `vertical` | A column at every width: the markers form a rail with a 2px connector between them, and each step’s text sits to the right with room for a description. | A sequence read top to bottom beside other content, like a shipment’s progress on an order page. |

## Keyboard

Takes no keyboard input. Not focusable: it only shows the steps, so the Back and Continue buttons in the flow take the focus.

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type Step = { label: string; description?: string }
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Checkout

```tsx
const CHECKOUT_STEPS: Step[] = [
  { label: 'Shipping' },
  { label: 'Payment' },
  { label: 'Review', description: 'Check the manifest' },
]

<div className="w-full">
  <Stepper steps={CHECKOUT_STEPS} current={1} label="Checkout progress" />
</div>
```

### Complete

```tsx
const CHECKOUT_STEPS: Step[] = [
  { label: 'Shipping' },
  { label: 'Payment' },
  { label: 'Review', description: 'Check the manifest' },
]

<div className="w-full">
  <Stepper steps={CHECKOUT_STEPS} current={3} label="Checkout progress" />
</div>
```

### Vertical, with descriptions

```tsx
const SHIPMENT_STEPS: Step[] = [
  { label: 'Ordered', description: 'Paid on 12 October' },
  { label: 'Packed', description: 'At the Brasov depot' },
  { label: 'Shipped', description: 'With the courier' },
  { label: 'Delivered' },
]

<div className="w-full max-w-xs">
  <Stepper steps={SHIPMENT_STEPS} current={2} orientation="vertical" label="Shipment progress" />
</div>
```

### Live: move through the steps with Back and Continue

```tsx
const CHECKOUT_STEPS: Step[] = [
  { label: 'Shipping' },
  { label: 'Payment' },
  { label: 'Review', description: 'Check the manifest' },
]

function LiveStepper() {
  const [current, setCurrent] = useState(0)
  return (
    <div className="flex flex-col gap-6 w-full">
      <Stepper steps={CHECKOUT_STEPS} current={current} label="Checkout progress" />
      <div className="flex gap-3">
        <Button
          variant="secondary"
          size="sm"
          disabled={current === 0}
          onClick={() => setCurrent(c => Math.max(0, c - 1))}
        >
          Back
        </Button>
        <Button
          size="sm"
          disabled={current >= CHECKOUT_STEPS.length}
          onClick={() => setCurrent(c => Math.min(CHECKOUT_STEPS.length, c + 1))}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}

<LiveStepper />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Keep it to five steps or fewer. (stepper#five-steps-or-fewer)
- **SHOULD** · Name steps for what happens in them, ‘Shipping’ rather than ‘Step 1’. (stepper#name-steps)
- **SHOULD** · Label the list after the flow, such as ‘Checkout progress’. (stepper#label-after-flow)
- **SHOULD** · Use `orientation="vertical"` beside other content, or when steps have descriptions, like a shipment on an order page. (stepper#vertical-beside-content)
- **SHOULD NOT** · Make steps clickable so people can skip ahead. (stepper#no-clickable-steps)
  - Checked by: the type checker, on `src/components/molecules/stepper/Stepper.tsx` (TypeScript rejects it: a step takes only a string `label` and `description` (no `href`, no handler, no link inside), and `Stepper` takes no `onClick`).
- **SHOULD NOT** · Use a `Stepper` for equally important sections, because that is what `Tabs` is for. (stepper#no-stepper-for-sections)
- **SHOULD NOT** · Show a `Stepper` for a single step. (stepper#no-single-step)

## Anatomy

- **List**: An ol (numbered list element) named by label.
- **Marker**: A 28px (pixel) square. Done: the neutral selected surface with a check. Current: the neutral selected surface and a 2px signal underline, with its number, without leading zeros, because dimmed zeros can't keep enough contrast against the surface. Upcoming: an outline with the two-digit number, leading zero included.
- **Connector**: A 2px line that takes the selection border colour once the step before it is done. Horizontal: hidden when the steps stack, below the sm breakpoint (the small-screen width). Vertical: always shown, running down between the markers.
- **Label**: In a monospaced font, with its status spelled out in words for screen readers.
- **Description**: Optional, under the label. The vertical layout gives it the most room.
