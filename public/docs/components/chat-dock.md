# ChatDock

> A small chat window that floats in the bottom-right corner over any page, so a person can talk to the assistant without leaving their work. Ctrl+J (Cmd+J on a Mac) opens and closes it from anywhere, a text field included. It is not modal: there is no scrim (the dimmed layer a Dialog puts over the page), and the page behind it keeps working.

- **Other names:** Chat widget
- Organism. Source: `src/components/organisms/chat-dock/ChatDock.tsx`
- Rendered docs page: `/components/chat-dock`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A chat with the assistant, one keystroke away on every page of an app.
- **SHOULD NOT** · A page whose main job is the conversation. Use [ChatThread](chat-thread.md) instead when the conversation is the page itself, with a PromptInput below it.

## Import

```tsx
import { ChatDock } from 'src/components/organisms/chat-dock/ChatDock'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- A parent that holds open (and minimized, if it can be minimized) in state, mounted once near the root of the app so Ctrl+J works on every page.
- A ChatThread with className="min-h-0 flex-1" as the child, so the thread scrolls and the dock keeps its size.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` |  | Required. Whether the dock is shown. Closed, it renders nothing. |
| `onOpenChange` | `(open: boolean) => void` |  | Required. Called with false by Close, Escape and Ctrl+J, and with true by Ctrl+J while the dock is closed. |
| `title` | `string` |  | Required. The visible heading and the dock's accessible name: "Assistant", or the chat's own title. |
| `footer` | `ReactNode` |  | Required. Pinned under the body: usually a PromptInput. Pass null for a dock with nothing to type in. |
| `actions` | `ReactNode` |  | Controls in the header bar, before Minimize and Close: New chat, Open in window. Keep it to one or two icon buttons. |
| `minimized` | `boolean` | `false` | Only the header bar shows. The body and the footer stay mounted and hidden, so a draft and the scroll position survive. |
| `onMinimizedChange` | `(minimized: boolean) => void` |  | Shows the Minimize button, which turns into Restore. Ctrl+J on a minimized dock restores it, and a dock closed while minimized is called with false when it opens again, so it opens restored. Leave it out and the dock cannot be minimized. |
| `shortcut` | `boolean` | `true` | Ctrl+J (Cmd+J on a Mac) opens and closes the dock from anywhere, a text field included. The key is left alone inside a modal dialog, and in a field whose own keydown handler called preventDefault (a terminal). Turn it off when a second dock or another feature on the page owns the key. |
| `className` | `string` |  | Merged with the dock classes. When Tailwind utility classes clash, the later one wins: this is where a different size or offset goes. |
| `ref` | `Ref<HTMLElement>` |  | The section element. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `open` (boolean): Whether the dock is shown. Closed, it renders nothing. Required, and paired with onOpenChange, which Close, Escape and Ctrl+J call.
- `minimized` (boolean): Folded down to its header bar. The body and footer stay mounted and hidden, so a draft and the scroll position survive. Pair it with onMinimizedChange, which shows the Minimize and Restore button.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through the dock in order: the actions you pass, Minimize (when onMinimizedChange is given), Close, the controls in the thread, then the footer. The dock is the last thing on the page, so Tab from the page reaches it last, and from its last control Tab goes on out: the dock traps nothing. While minimized, only the header controls are stops. |
| `Ctrl+J` | Opens the dock and puts focus in its text box, or on its title when the footer has none. Pressed again while it is open, closes it: focus goes back to where it was before the dock opened if focus was in the dock, and otherwise stays where it is. On a minimized dock, restores it and puts focus in the text box. Works from anywhere, a text field included, except inside a modal dialog or in a field whose own handler already used the key; shortcut set to false turns it off. Cmd+J on a Mac. |
| `Escape` | With focus inside the dock, closes it and returns focus to the element that had it before the dock opened. An Escape something inside already used is left to it: in a busy PromptInput it stops the reply instead, and in a menu or list opened from the dock it closes only that. |
| `Enter` | On Minimize, folds the dock down to its header and keeps focus on the same button, now named Restore; on Restore, opens the body again and puts focus in the text box. On Close, closes the dock and returns focus to the element that had it before the dock opened. In the thread and the footer, Enter belongs to the controls you put there. |
| `Space` | On Minimize, Restore or Close, does what Enter does, when the key is released, and focus moves the same way. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Over the page, bottom right: open it with the button or Ctrl+J, minimize it, and send a message

```tsx
type Turn = { id: number; role: 'user' | 'assistant'; text: string }

const GREETING: Turn[] = [
  { id: 1, role: 'user', text: 'Which replicas are running low at Depot 4?' },
  {
    id: 2,
    role: 'assistant',
    text: 'Two lines are under their reorder point: the K-41 field radio has 6 left against 10, and the trail pack has 3 left against 8.',
  },
]

const REPLY = 'Noted. The reorder for both lines is drafted; it goes to the supplier once someone approves it.'

function AssistantDock() {
  const [open, setOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [turns, setTurns] = useState<Turn[]>(GREETING)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const nextId = useRef(GREETING.length + 1)

  // The reply arrives a moment after the question, as it would from a real assistant.
  useEffect(() => {
    if (!busy) return
    const timer = window.setTimeout(() => {
      setTurns(list => [...list, { id: nextId.current++, role: 'assistant', text: REPLY }])
      setBusy(false)
    }, 900)
    return () => window.clearTimeout(timer)
  }, [busy])

  const send = (text: string) => {
    setTurns(list => [...list, { id: nextId.current++, role: 'user', text }])
    setDraft('')
    setBusy(true)
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" aria-keyshortcuts="Control+J Meta+J" onClick={() => setOpen(true)}>
        Open chat
      </Button>
      <span aria-hidden="true" className="inline-flex gap-1">
        <Kbd>Ctrl</Kbd>
        <Kbd>J</Kbd>
      </span>
      <ChatDock
        open={open}
        onOpenChange={setOpen}
        minimized={minimized}
        onMinimizedChange={setMinimized}
        title="Assistant"
        actions={
          <IconButton
            label="New chat"
            variant="ghost"
            size="sm"
            onClick={() => {
              setTurns([])
              setBusy(false)
            }}
          >
            <SquarePen aria-hidden="true" className="h-4 w-4" />
          </IconButton>
        }
        footer={
          <PromptInput
            label="Message the assistant"
            placeholder="Ask about stock or orders"
            value={draft}
            onValueChange={setDraft}
            onSubmit={send}
            busy={busy}
            onStop={() => setBusy(false)}
          />
        }
      >
        <ChatThread label="Conversation with the assistant" busy={busy} className="min-h-0 flex-1">
          {turns.map(turn => (
            <ChatMessage key={turn.id} role={turn.role} author={turn.role === 'user' ? 'You' : 'Assistant'}>
              <p>{turn.text}</p>
            </ChatMessage>
          ))}
        </ChatThread>
      </ChatDock>
    </div>
  )
}

<AssistantDock />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Mount one dock near the root of the app, so the conversation and Ctrl+J survive moving between pages. (chat-dock#mount-near-root)
- **SHOULD** · Put a `ChatThread` in it with `className="min-h-0 flex-1"`, and a `PromptInput` in the footer. (chat-dock#thread-and-prompt)
- **SHOULD** · Show the shortcut beside whatever opens it, with `Kbd`. (chat-dock#show-shortcut)
- **SHOULD** · Keep a draft in the parent, so closing and opening the dock again does not lose it. (chat-dock#draft-in-parent)
- **SHOULD NOT** · Use it for a task the page has to wait for, because that is a `Dialog`. (chat-dock#no-blocking-tasks)
- **SHOULD NOT** · Put long forms in it; open a page or a `SidePanel` for that, and link to it from the conversation. (chat-dock#no-long-forms)
- **SHOULD NOT** · Put anything a person has to read in the bottom of the dock while toasts are likely, because the toast viewport sits in the same bottom-right corner and draws over the dock. (chat-dock#no-reading-under-toasts)
- **MUST NOT** · Mount two docks with the shortcut on, because both would toggle on one Ctrl+J. (chat-dock#no-two-docks)
- **MUST NOT** · Pass `minimized` without `onMinimizedChange`, because the dock shows only its header bar, with no Restore button, and nothing can restore it. (chat-dock#no-minimized-without-handler)

## Anatomy

- **Dock**: A section with role="dialog" and aria-modal="false", named by the title. 400 by 560 pixels, 16px in from the bottom-right corner; below 768px it runs the full width along the bottom. surface.base with a strong hairline border. It arrives with the snap-in motion, which stops when reduced motion is on.
- **Header bar**: The title, then the actions, Minimize (or Restore) and Close. Minimized, it is all that shows.
- **Title**: Required. An h2, and the dock's accessible name. Cut short with an ellipsis when it does not fit.
- **Actions**: Optional controls before Minimize: New chat, Open in window.
- **Minimize / Restore**: A ghost icon button, shown only when onMinimizedChange is passed.
- **Close**: A ghost icon button at the end of the header bar.
- **Body**: The children, usually a ChatThread, which does its own scrolling.
- **Footer**: Under the body, above the bottom edge: usually a PromptInput. Its first text box takes focus when the dock opens.
