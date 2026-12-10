# ChatMessage

> One turn in a conversation with an assistant: the person's words in a bubble, the reply at full width, or a centred system line. While a reply is still streaming in, it sets aria-busy (an ARIA, Accessible Rich Internet Applications, attribute that tells screen readers the content isn't finished) and shows a caret that doesn't blink.

- **Other names:** Chat bubble, Message bubble
- **Also on this page:** `ResponseFeedback`
- Molecule. Source: `src/components/molecules/chat-message/ChatMessage.tsx`
- Rendered docs page: `/components/chat-message`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Each turn inside a ChatThread, from the person or from the assistant.
- **SHOULD NOT** · Comments or an activity history between people, which are a CommentThread or a Timeline.

## Import

```tsx
import { ChatMessage } from 'src/components/molecules/chat-message/ChatMessage'
import { ResponseFeedback } from 'src/components/molecules/chat-message/ResponseFeedback'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- A ChatThread around it. Outside one, a message still shows, but nothing announces it when it finishes.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `role` | `'user' \| 'assistant' \| 'system'` |  | Required. Who's speaking. system is a quiet, centred status line. |
| `author` | `string` |  | Required. "You", "Assistant". It names the message. |
| `time` | `string` |  | The date and time in ISO format (the international standard way of writing them), for <time dateTime>. |
| `timeLabel` | `string` |  | The time as shown on screen: "09:40". |
| `streaming` | `boolean` | `false` | The text is still arriving: sets aria-busy and shows a caret. Inside a ChatThread, the finished text is announced once, when this turns false. |
| `actions` | `ReactNode` |  | Small buttons under an assistant message. They aren't shown on a user message. |
| `className` | `string` |  | Goes on the article. |
| `onSubmit (ResponseFeedback)` | `(vote: 'helpful' \| 'not-helpful') => void \| Promise<void>` |  | Required. Runs on a thumbs up or down. Return a promise to show "Submitting feedback" until it settles; a rejection puts the buttons back. |
| `onDetail (ResponseFeedback)` | `(text: string) => void` |  | Offers an optional, dismissable "what was wrong" box after a Not helpful vote. Leave it out for no such step. |
| `className (ResponseFeedback)` | `string` |  | Goes on the group. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `role`

Who is speaking. Each role has its own layout, so a thread can be scanned by shape.

| Value | Meaning | Use when |
|---|---|---|
| `user` | The person’s own words, in a sunken bubble with a hairline border on the right. Actions are not shown. | The message is something the person typed or sent. |
| `assistant` | The reply, with no bubble and the full width, so it has room for long text and blocks such as tool calls. | The message comes from the assistant, including any blocks it contains. |
| `system` | A quiet, centred mono line between two hairlines, for the conversation’s own events. | Something happened to the conversation itself, such as stopped, retried or context cleared, rather than someone speaking. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `streaming` (boolean): The text is still arriving: sets aria-busy and shows a static caret after the last paragraph. Inside a ChatThread, the finished text is announced once, when this turns false.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus through the controls inside the message, in order: a ToolCall's details, an ApprovalRequest's buttons, any link in the text, then the actions. The message itself is never a stop. In ResponseFeedback: thumbs up, thumbs down (still stops after a vote, so their tooltips can say why), then, while the detail step is open, the box, Send (skipped while the box is empty) and Dismiss. |
| `Enter` | On a ResponseFeedback thumb: sends that vote as the key goes down. Both thumbs lock, the status line says Submitting feedback, then Feedback submitted, and focus stays on the thumb; after Not helpful with onDetail, focus moves into the detail box. On Send or Dismiss: ends the detail step and moves focus to the status line. Other controls in the message keep their own keys. |
| `Space` | On a ResponseFeedback thumb, Send or Dismiss: the same result as Enter, run when the key is released, with focus ending in the same place. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type ChatMessageRole = 'user' | 'assistant' | 'system'
```

```ts
export type FeedbackVote = 'helpful' | 'not-helpful'
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### The three roles

```tsx
<div className="flex w-full max-w-xl flex-col gap-6">
  <ChatMessage role="user" author="You" time="2026-10-15T09:40:00+03:00" timeLabel="09:40">
    Which replicas are running low at Depot 4?
  </ChatMessage>
  <ChatMessage
    role="assistant"
    author="Assistant"
    time="2026-10-15T09:40:00+03:00"
    timeLabel="09:40"
    actions={
      <>
        <Button size="xs" variant="ghost" iconStart={<Copy />}>
          Copy
        </Button>
        <Button size="xs" variant="ghost" iconStart={<RotateCcw />}>
          Retry
        </Button>
      </>
    }
  >
    Two are under their reorder point: the K-41 field radio (6 left, reorder at 10) and the trail
    pack (3 left, reorder at 8). Everything else has at least two weeks of cover.
  </ChatMessage>
  <ChatMessage role="system" author="Status">
    Assistant stopped
  </ChatMessage>
</div>
```

### While the reply is still streaming in: aria-busy, an ARIA (Accessible Rich Internet Applications) attribute that tells screen readers the message isn't finished, and a cursor that doesn't blink

```tsx
<div className="flex w-full max-w-xl flex-col gap-6">
  <ChatMessage role="assistant" author="Assistant" streaming>
    Depot 4 holds 1,240 replicas across 38 lines. The busiest
  </ChatMessage>
</div>
```

### Feedback on a reply: thumbs up or down, one vote, and an optional detail step after Not helpful

```tsx
const pretendSend = () => new Promise<void>(resolve => setTimeout(resolve, 800))

<div className="flex w-full max-w-xl flex-col gap-6">
  <ChatMessage
    role="assistant"
    author="Assistant"
    actions={<ResponseFeedback onSubmit={pretendSend} onDetail={() => {}} />}
  >
    Depot 4 holds 1,240 replicas. Eleven are below their reorder point.
  </ChatMessage>
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Keep `streaming` true until the last piece of text has arrived, then set it to false once. (chat-message#streaming-until-done)
- **MUST** · Give every message an `author`, including a system line ("Status"), because it names the article. (chat-message#author-on-every-message)
  - Checked by: the type checker, on `src/components/molecules/chat-message/ChatMessage.tsx` (TypeScript rejects a ChatMessage without `author`: the prop is required; an empty string still compiles).
- **SHOULD** · Put tool calls and approvals in the assistant message where they happened, in order with its text. (chat-message#tool-calls-in-place)
- **SHOULD** · Use a system line for events in the conversation itself: stopped, retried, context cleared. (chat-message#system-line-for-events)
- **SHOULD** · Put `ResponseFeedback` in the `actions` of a generated reply once it has finished streaming, so a vote rates the whole reply. (chat-message#feedback-after-streaming)
- **SHOULD NOT** · Animate the text in yourself, because `useStreamedText` or your stream supplies it and the thread handles announcing it. (chat-message#no-own-text-animation)
- **SHOULD NOT** · Put actions on the person's own message, because editing a sent message is a different flow. (chat-message#no-actions-on-own-message)
- **SHOULD NOT** · Colour the assistant's text, because the bubble, the alignment and the author line already tell the roles apart. (chat-message#no-coloured-assistant-text)
- **MUST NOT** · Draw your own blinking caret on a streaming reply, because it flashes for the whole stream; `streaming` sets `aria-busy`, draws a caret that doesn't blink and has the thread announce the text once it's finished. (chat-message#no-hand-made-caret)

### Example: chat-message#no-hand-made-caret

MUST NOT · Draw your own blinking caret on a streaming reply, because it flashes for the whole stream; `streaming` sets `aria-busy`, draws a caret that doesn't blink and has the thread announce the text once it's finished.

Wrong:

```tsx
<ChatMessage role="assistant" author="Assistant">{partial}<span className="animate-pulse">▍</span></ChatMessage>
```

Right:

```tsx
<ChatMessage role="assistant" author="Assistant" streaming={!done}>{partial}</ChatMessage>
```

## Anatomy

- **Article**: Named by the author line, so a screen reader hears who's speaking first. Has aria-busy while streaming.
- **Author line**: The author as a label in monospaced type, then the time in a <time dateTime> element.
- **Bubble (user)**: The person's words on surface.sunken, aligned right, at most 85% of the width.
- **Body (assistant)**: Full width, with no bubble: text, paragraphs, and ToolCall and ApprovalRequest blocks stacked in a column.
- **Caret**: A solid block in the signal colour after the last paragraph while streaming, drawn with the CSS ::after rule. It never blinks.
- **Actions**: Small buttons under an assistant message: Copy, Retry, and ResponseFeedback (thumbs up and down).
- **System line**: A centred label in monospaced type between two thin lines: "Assistant stopped". Its author is there for screen readers only.
