import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'ChatThread',
  title: 'Chat thread',
  aliases: ['Message list', 'Conversation'],
  tier: 'organisms',
  slug: 'chat-thread',
  summary:
    "A scrolling log of ChatMessages. It follows new text only while the reader is at the end, and it announces each finished reply to screen readers once.",
  whenToUse: [
    { level: 'should', statement: 'A conversation with an assistant, above a PromptInput, where replies stream in.' },
    {
      level: 'should-not',
      statement: 'A record of events on one thing.',
      alternatives: [
        { to: 'Timeline', note: 'the entries are events that happened to one thing, not a conversation.' },
      ],
    },
  ],
  alternatives: [
    { to: 'ChatDock', note: 'the chat sits one keystroke away on every page rather than in the page.' },
    { to: 'CommentThread', note: 'people discuss one item, with or without the assistant.' },
    { to: 'Terminal', note: 'the session is a live process that needs real terminal behaviour.' },
  ],
  requires: [
    "A height, because the thread scrolls and the page doesn't. Use h-[28rem], or flex-1 min-h-0 inside a column.",
    'ChatMessage children, so the thread can announce each finished reply.',
  ],
  anatomy: [
    { part: 'Log', description: "Has role=\"log\" and is named by label. aria-live is off, so screen readers don't read every change. It's a tab stop (a place the Tab key lands) so a keyboard can scroll it, and it scrolls inside its own height." },
    { part: 'Messages', description: 'ChatMessage children, oldest first, 24px (pixels) apart.' },
    { part: 'Working line', description: 'Shown while busy: the conveyor Spinner and "Assistant is working" at the end of the log.' },
    { part: 'Jump to latest', description: 'Appears only when the reader has scrolled away from the end. It jumps instantly and puts focus on the log.' },
    { part: 'Status', description: 'A visually hidden role="status" that screen readers hear. It says the busy label once when work starts, and each finished reply once.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. Names the log.' },
    { name: 'busy', type: 'boolean', default: 'false', description: 'The assistant is working. Shows a working line and makes one announcement when it starts.' },
    { name: 'busyLabel', type: 'string', default: "'Assistant is working'", description: "The working line's words, and what gets announced." },
    { name: 'jumpLabel', type: 'string', default: "'Jump to latest'", description: "The jump button's words." },
    { name: 'className', type: 'string', description: 'Goes on the root. Give the thread a height here.' },
  ],
  traits: [
    {
      id: 'busy',
      traitType: 'state',
      kind: 'boolean',
      description: 'The assistant is working: a working line with busyLabel shows at the end of the thread, and a screen reader hears it once when the work starts.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the log first, then through any links or buttons inside the messages, then to Jump to latest while it shows (only when you have scrolled up from the end). Nothing in the thread takes focus on its own while replies stream in.' },
    { key: 'ArrowUp', does: 'With the log focused, scrolls it up a line. Away from the end, the thread stops following new content and Jump to latest appears; focus stays on the log.' },
    { key: 'ArrowDown', does: 'With the log focused, scrolls it down a line. Back at the end, the thread follows new content again and Jump to latest goes away; focus stays on the log.' },
    { key: 'PageUp', does: 'With the log focused, scrolls it up by a screenful; focus stays on the log, and Jump to latest appears once you are away from the end.' },
    { key: 'PageDown', does: 'With the log focused, scrolls it down by a screenful; focus stays on the log.' },
    { key: 'Home', does: 'With the log focused, scrolls to the first message; focus stays on the log, and Jump to latest appears.' },
    { key: 'End', does: 'With the log focused, scrolls to the newest message, and the thread follows new content again; focus stays on the log.' },
    { key: 'Enter', does: 'On Jump to latest, scrolls the log to the newest message and moves focus to the log itself, since the button goes away at the end. The thread then follows new content again.' },
    { key: 'Space', does: 'On Jump to latest, does what Enter does, when the key is released: the log scrolls to the newest message and focus moves to the log.' },
  ],
  rules: [
    {
      id: 'busy-for-request',
      level: 'must',
      statement:
        'Set `busy` as soon as the request starts, and clear it when the last fragment has arrived or the reply is stopped.',
    },
    {
      id: 'fixed-height',
      level: 'should',
      statement: 'Give the thread a fixed or flexible height, so the thread scrolls and not the page.',
    },
    {
      id: 'stop-system-line',
      level: 'should',
      statement:
        'Add a system line ("Assistant stopped") after a Stop, so the record and the announcement both say what happened.',
    },
    {
      id: 'prompt-input-below',
      level: 'should',
      statement: 'Keep the `PromptInput` outside the thread, directly under it.',
    },
    {
      id: 'no-polite-live-log',
      level: 'must-not',
      statement:
        'Build the thread as your own polite live log, because a screen reader then reads a streaming reply aloud one fragment at a time, while the thread keeps the log quiet and announces each finished reply once.',
      example: {
        wrong: '<div role="log" aria-live="polite">{messages}</div>',
        right: '<ChatThread label="Conversation with the assistant">{messages}</ChatThread>',
      },
    },
    {
      id: 'no-own-scrolling',
      level: 'must-not',
      statement:
        'Scroll the thread yourself on new messages, because that yanks away a reader who scrolled up to read, and the thread already follows the end while the reader is there.',
      example: {
        wrong: 'useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages])',
        right: '<ChatThread ...>  // follows the end only while the reader is there',
      },
    },
    {
      id: 'no-focus-on-reply',
      level: 'must-not',
      statement:
        'Move focus into the thread when a reply arrives, because focus stays where the person put it.',
    },
    {
      id: 'no-second-live-region',
      level: 'must-not',
      statement:
        "Add a second live region (an area screen readers announce changes from) for replies or tool calls, because the thread's status is the only voice.",
    },
  ],
}
