import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'ChatMessage',
  title: 'Chat message',
  aliases: ['Chat bubble', 'Message bubble'],
  tier: 'molecules',
  slug: 'chat-message',
  summary:
    "One turn in a conversation with an assistant: the person's words in a bubble, the reply at full width, or a centred system line. While a reply is still streaming in, it sets aria-busy (an ARIA, Accessible Rich Internet Applications, attribute that tells screen readers the content isn't finished) and shows a caret that doesn't blink.",
  whenToUse: [
    { level: 'should', statement: 'Each turn inside a ChatThread, from the person or from the assistant.' },
    {
      level: 'should-not',
      statement: 'Comments or an activity history between people, which are a CommentThread or a Timeline.',
    },
  ],
  requires: [
    "A ChatThread around it. Outside one, a message still shows, but nothing announces it when it finishes.",
  ],
  anatomy: [
    { part: 'Article', description: "Named by the author line, so a screen reader hears who's speaking first. Has aria-busy while streaming." },
    { part: 'Author line', description: 'The author as a label in monospaced type, then the time in a <time dateTime> element.' },
    { part: 'Bubble (user)', description: 'The person\'s words on surface.sunken, aligned right, at most 85% of the width.' },
    { part: 'Body (assistant)', description: 'Full width, with no bubble: text, paragraphs, and ToolCall and ApprovalRequest blocks stacked in a column.' },
    { part: 'Caret', description: "A solid block in the signal colour after the last paragraph while streaming, drawn with the CSS ::after rule. It never blinks." },
    { part: 'Actions', description: 'Small buttons under an assistant message: Copy, Retry, and ResponseFeedback (thumbs up and down).' },
    { part: 'System line', description: 'A centred label in monospaced type between two thin lines: "Assistant stopped". Its author is there for screen readers only.' },
  ],
  props: [
    { name: 'role', type: "'user' | 'assistant' | 'system'", description: "Required. Who's speaking. system is a quiet, centred status line." },
    { name: 'author', type: 'string', description: 'Required. "You", "Assistant". It names the message.' },
    { name: 'time', type: 'string', description: 'The date and time in ISO format (the international standard way of writing them), for <time dateTime>.' },
    { name: 'timeLabel', type: 'string', description: 'The time as shown on screen: "09:40".' },
    {
      name: 'streaming',
      type: 'boolean',
      default: 'false',
      description: "The text is still arriving: sets aria-busy and shows a caret. Inside a ChatThread, the finished text is announced once, when this turns false.",
    },
    { name: 'actions', type: 'ReactNode', description: "Small buttons under an assistant message. They aren't shown on a user message." },
    { name: 'className', type: 'string', description: 'Goes on the article.' },
    { name: 'onSubmit (ResponseFeedback)', type: "(vote: 'helpful' | 'not-helpful') => void | Promise<void>", description: 'Required. Runs on a thumbs up or down. Return a promise to show "Submitting feedback" until it settles; a rejection puts the buttons back.' },
    { name: 'onDetail (ResponseFeedback)', type: '(text: string) => void', description: 'Offers an optional, dismissable "what was wrong" box after a Not helpful vote. Leave it out for no such step.' },
    { name: 'className (ResponseFeedback)', type: 'string', description: 'Goes on the group.' },
  ],
  traits: [
    {
      id: 'role',
      traitType: 'variant',
      kind: 'enum',
      description: 'Who is speaking. Each role has its own layout, so a thread can be scanned by shape.',
      values: [
        {
          id: 'user',
          description: 'The person’s own words, in a sunken bubble with a hairline border on the right. Actions are not shown.',
          useWhen: 'The message is something the person typed or sent.',
        },
        {
          id: 'assistant',
          description: 'The reply, with no bubble and the full width, so it has room for long text and blocks such as tool calls.',
          useWhen: 'The message comes from the assistant, including any blocks it contains.',
        },
        {
          id: 'system',
          description: 'A quiet, centred mono line between two hairlines, for the conversation’s own events.',
          useWhen: 'Something happened to the conversation itself, such as stopped, retried or context cleared, rather than someone speaking.',
        },
      ],
    },
    {
      id: 'streaming',
      traitType: 'state',
      kind: 'boolean',
      description:
        'The text is still arriving: sets aria-busy and shows a static caret after the last paragraph. Inside a ChatThread, the finished text is announced once, when this turns false.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves focus through the controls inside the message, in order: a ToolCall's details, an ApprovalRequest's buttons, any link in the text, then the actions. The message itself is never a stop. In ResponseFeedback: thumbs up, thumbs down (still stops after a vote, so their tooltips can say why), then, while the detail step is open, the box, Send (skipped while the box is empty) and Dismiss." },
    { key: 'Enter', does: 'On a ResponseFeedback thumb: sends that vote as the key goes down. Both thumbs lock, the status line says Submitting feedback, then Feedback submitted, and focus stays on the thumb; after Not helpful with onDetail, focus moves into the detail box. On Send or Dismiss: ends the detail step and moves focus to the status line. Other controls in the message keep their own keys.' },
    { key: 'Space', does: 'On a ResponseFeedback thumb, Send or Dismiss: the same result as Enter, run when the key is released, with focus ending in the same place.' },
  ],
  rules: [
    {
      id: 'streaming-until-done',
      level: 'must',
      statement: 'Keep `streaming` true until the last piece of text has arrived, then set it to false once.',
    },
    {
      id: 'author-on-every-message',
      level: 'must',
      statement:
        'Give every message an `author`, including a system line ("Status"), because it names the article.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/molecules/chat-message/ChatMessage.tsx',
          note: 'TypeScript rejects a ChatMessage without `author`: the prop is required; an empty string still compiles',
        },
      ],
    },
    {
      id: 'tool-calls-in-place',
      level: 'should',
      statement:
        'Put tool calls and approvals in the assistant message where they happened, in order with its text.',
    },
    {
      id: 'system-line-for-events',
      level: 'should',
      statement:
        'Use a system line for events in the conversation itself: stopped, retried, context cleared.',
    },
    {
      id: 'feedback-after-streaming',
      level: 'should',
      statement:
        'Put `ResponseFeedback` in the `actions` of a generated reply once it has finished streaming, so a vote rates the whole reply.',
    },
    {
      id: 'no-own-text-animation',
      level: 'should-not',
      statement:
        'Animate the text in yourself, because `useStreamedText` or your stream supplies it and the thread handles announcing it.',
    },
    {
      id: 'no-actions-on-own-message',
      level: 'should-not',
      statement:
        "Put actions on the person's own message, because editing a sent message is a different flow.",
    },
    {
      id: 'no-coloured-assistant-text',
      level: 'should-not',
      statement:
        "Colour the assistant's text, because the bubble, the alignment and the author line already tell the roles apart.",
    },
    {
      id: 'no-hand-made-caret',
      level: 'must-not',
      statement:
        "Draw your own blinking caret on a streaming reply, because it flashes for the whole stream; `streaming` sets `aria-busy`, draws a caret that doesn't blink and has the thread announce the text once it's finished.",
      example: {
        wrong: '<ChatMessage role="assistant" author="Assistant">{partial}<span className="animate-pulse">▍</span></ChatMessage>',
        right: '<ChatMessage role="assistant" author="Assistant" streaming={!done}>{partial}</ChatMessage>',
      },
    },
  ],
}
