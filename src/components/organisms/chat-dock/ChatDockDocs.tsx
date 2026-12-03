import { useEffect, useRef, useState } from 'react'
import { SquarePen } from 'lucide-react'
import { ComponentDocs } from '../../docs/ComponentDocs'
import { Example } from '../../docs/Example'
import { Button, IconButton, Kbd } from '../../atoms'
import { ChatMessage } from '../../molecules/chat-message/ChatMessage'
import { PromptInput } from '../../molecules/prompt-input/PromptInput'
import { ChatThread } from '../chat-thread/ChatThread'
import { meta } from './ChatDock.meta'
import { ChatDock } from './ChatDock'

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

export function ChatDockDocs() {
  return (
    <ComponentDocs meta={meta}>
      <Example caption="Over the page, bottom right: open it with the button or Ctrl+J, minimize it, and send a message">
        <AssistantDock />
      </Example>
    </ComponentDocs>
  )
}
