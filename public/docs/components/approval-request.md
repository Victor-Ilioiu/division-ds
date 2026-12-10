# ApprovalRequest

> A pause before an action that changes something in the real world (a side effect). It shows a preview of exactly what will happen, Approve and Reject buttons, and then a status line that takes keyboard focus.

- **Other names:** Approval prompt, Tool approval
- Molecule. Source: `src/components/molecules/approval-request/ApprovalRequest.tsx`
- Rendered docs page: `/components/approval-request`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · An assistant is about to send, change or spend something outside the conversation and needs a yes first.
- **SHOULD** · The person has to see exactly what the assistant will do before it does it.
- **SHOULD NOT** · Confirming a destructive action on an ordinary screen. Use [AlertDialog](alert-dialog.md) instead when a person, not an assistant, starts the action on an ordinary screen.

### Similar components

- Use [ToolCall](tool-call.md) instead when the assistant has already run the tool and only shows what it did.

## Import

```tsx
import { ApprovalRequest } from 'src/components/molecules/approval-request/ApprovalRequest'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- A parent that holds the state and sets it to approved or rejected in onApprove and onReject.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` |  | Required. The action as a question. It also names the section. |
| `state` | `'pending' \| 'approved' \| 'rejected'` |  | Required. Pending shows the buttons; approved or rejected shows the status line. |
| `onApprove` | `() => void` |  | Required. Run the action, then set state to approved. |
| `onReject` | `() => void` |  | Required. Set state to rejected. Nothing else happens. |
| `approveLabel` | `string` | `'Approve'` | The approve button. Say the action, like "Send". |
| `rejectLabel` | `string` | `'Reject'` | The reject button, like "Don't send". |
| `approvedLabel` | `string` | `'Approved by you'` | The status line once approved. |
| `rejectedLabel` | `string` | `'Rejected'` | The status line once rejected. |
| `className` | `string` |  | Goes on the section. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `state`: Where the decision stands. The parent sets it: approved in onApprove after the action runs, rejected in onReject.
  - `pending`: Waiting for the person: a signal-coloured outline, the "Needs your approval" label, and the Approve and Reject buttons.
  - `approved`: The person said yes and the action ran: the buttons give way to the approved status line, which takes focus.
  - `rejected`: The person said no and nothing happened: the buttons give way to the rejected status line, which takes focus.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus through any link in the preview, then to Approve, then to Reject. Neither button takes focus by itself when the request appears. Once the request is resolved the buttons are gone, and the status line that replaces them is not a Tab stop. |
| `Enter` | On Approve or Reject: runs onApprove or onReject as the key goes down. When the parent then sets state, the buttons give way to the status line ("Approved by you" or "Rejected") and focus moves to that line, so it never drops to the page. If focus has moved somewhere else meanwhile, it stays there. |
| `Space` | On Approve or Reject: the same result as Enter, run when the key is released. Focus then moves to the status line once the parent sets state. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type ApprovalState = 'pending' | 'approved' | 'rejected'
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Pending: approve or reject, and the keyboard focus then moves to the result

```tsx
function LiveApproval() {
  const [state, setState] = useState<ApprovalState>('pending')
  return (
    <div className="flex w-full max-w-xl flex-col items-start gap-3">
      <ApprovalRequest
        title="Send this reorder to the supplier?"
        state={state}
        onApprove={() => setState('approved')}
        onReject={() => setState('rejected')}
        approveLabel="Send reorder"
        rejectLabel="Don't send"
        className="w-full"
      >
        <p>To: Arad replica supply</p>
        <p>10 × K-41 field radio, 8 × trail pack. Delivery to Depot 4 by Thursday 22 October.</p>
      </ApprovalRequest>
      {state === 'pending' ? null : (
        <Button size="sm" variant="ghost" onClick={() => setState('pending')}>
          Reset the example
        </Button>
      )}
    </div>
  )
}

<LiveApproval />
```

### Resolved

```tsx
<div className="flex w-full max-w-xl flex-col gap-3">
  <ApprovalRequest title="Move the Friday pickup to Thursday?" state="approved" onApprove={() => {}} onReject={() => {}}>
    Pickup at Depot 4, Thursday 08:00 instead of Friday 08:00.
  </ApprovalRequest>
  <ApprovalRequest title="Cancel order ORD-1182?" state="rejected" onApprove={() => {}} onReject={() => {}}>
    Two replicas, already packed.
  </ApprovalRequest>
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Ask before every action that reaches outside the conversation: a message sent, a record changed, money spent. (approval-request#ask-before-outside-actions)
- **SHOULD** · Name the buttons for the action ("Send", "Don't send") when the title alone leaves any doubt. (approval-request#buttons-name-the-action)
- **MUST NOT** · Summarise the preview, because a person can only approve what they can see; show the email, the change, the amount. (approval-request#no-summarised-preview)
- **MUST NOT** · Remove the request from the page once it's decided, because that drops focus back to the page and wipes the record of what was agreed; pass `state` and the component swaps its own buttons for a status line. (approval-request#no-removal-once-decided)
- **MUST NOT** · Run the action before `onApprove`, because the preview is a promise of what will happen, not a report. (approval-request#no-action-before-approve)
- **MUST NOT** · Focus the Approve button when the request appears, because someone in the middle of typing would approve it with their next Enter. (approval-request#no-focus-on-approve)

### Example: approval-request#no-summarised-preview

MUST NOT · Summarise the preview, because a person can only approve what they can see; show the email, the change, the amount.

Wrong:

```tsx
<ApprovalRequest title="Send the email?" ...>An email to the depot lead.</ApprovalRequest>
```

Right:

```tsx
<ApprovalRequest title="Send this email to Ilse Varga?" ...><p>Subject: Thursday pickup</p><p>Hi Ilse, ...</p></ApprovalRequest>
```

### Example: approval-request#no-removal-once-decided

MUST NOT · Remove the request from the page once it's decided, because that drops focus back to the page and wipes the record of what was agreed; pass `state` and the component swaps its own buttons for a status line.

Wrong:

```tsx
{state === "pending" && <ApprovalRequest ... />}
```

Right:

```tsx
<ApprovalRequest state={state} ... />
```

## Anatomy

- **Section**: Named by the title. Outlined in the signal colour while pending, and a thin line once it's decided.
- **Label**: "Needs your approval" with a shield icon while pending, then "Approval".
- **Title**: The action as a question: "Send this order to Arad depot?"
- **Preview**: Exactly what will happen, beside a thin line.
- **Actions**: Approve and Reject, both secondary buttons: a thread repeats the request and a page has at most one primary button. Neither has focus when the request appears.
- **Status line**: Takes the place of the buttons: "Approved by you" or "Rejected". It has tabIndex -1 so it can receive focus from code, and focus moves here when the decision was made here.
