import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'ToolCall',
  title: 'Tool call',
  aliases: ['Tool use'],
  tier: 'molecules',
  slug: 'tool-call',
  summary:
    'A tool the assistant ran, shown right where it ran. It has the status as a word and a small symbol, a title, the tool name and how long it took, with the input and output folded away behind a button.',
  whenToUse: [
    { level: 'should', statement: 'An assistant reply that ran a tool, such as a query, a lookup or a calculation.' },
    {
      level: 'should-not',
      statement: 'An action with side effects that needs a yes first.',
      alternatives: [
        { to: 'ApprovalRequest', note: 'the assistant needs a yes before it acts.' },
      ],
    },
  ],
  anatomy: [
    { part: 'Panel', description: 'A thin frame on surface.raised. It\'s marked as a separate block, so the message\'s screen reader announcement skips it.' },
    { part: 'Status glyph', description: 'A Spinner while running, a check when done, an alert circle when failed. Decoration only.' },
    { part: 'Title and name', description: 'The title written for people, then the tool\'s own name in a monospaced font. With no title, the name comes first.' },
    { part: 'Status badge', description: 'Running, Done or Failed as a word in the tone\'s colour. Colour is never the only signal.' },
    { part: 'Duration', description: 'In a monospaced font with equal-width digits, for example "1.2 s".' },
    { part: 'Details', description: 'A "Show details" button (with aria-expanded, which tells screen readers whether it\'s open) above Input and Output. Those wrap onto new lines instead of scrolling sideways.' },
  ],
  props: [
    { name: 'name', type: 'string', description: 'Required. The tool\'s own name, shown in a monospaced font.' },
    { name: 'title', type: 'string', description: 'A plain-language description of the call, shown above the name.' },
    { name: 'status', type: "'running' | 'done' | 'failed'", description: 'Required. Shown as a word, a symbol and a colour.' },
    { name: 'duration', type: 'string', description: 'How long it took, for example "1.2 s".' },
    { name: 'input', type: 'ReactNode', description: 'What the assistant sent the tool. Folded away by default.' },
    { name: 'output', type: 'ReactNode', description: 'What came back. Folded away by default.' },
    { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Starts with the details showing.' },
    { name: 'className', type: 'string', description: 'Added to the panel.' },
  ],
  traits: [
    {
      id: 'status',
      traitType: 'state',
      kind: 'enum',
      description: 'Where the call stands, shown three ways at once: a glyph, a Badge with the word, and the tone’s colour on both.',
      values: [
        {
          id: 'running',
          description: 'The tool is still working: a Spinner and a Running badge, both in the info colour.',
        },
        {
          id: 'done',
          description: 'The call finished: a check and a Done badge, both in the ok colour.',
        },
        {
          id: 'failed',
          description: 'The call did not succeed: an alert circle and a Failed badge, both in the hostile colour. Say what happened instead in the reply.',
        },
      ],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves to the "Show details" button, the one stop, present only when the call has an input or an output. Once the details are open, Tab goes on into anything focusable in them. The name, status and duration are never stops.' },
    { key: 'Enter', does: 'On "Show details", opens the input and output under the button, which then reads "Hide details"; on "Hide details", closes them. Focus stays on the button either way.' },
    { key: 'Space', does: 'On "Show details" or "Hide details", does the same as Enter when the key is released, and focus stays on the button.' },
  ],
  rules: [
    {
      id: 'title-a-person-understands',
      level: 'should',
      statement: 'Give each call a title a person understands: "Read stock levels at Depot 4", not just the function name.',
    },
    {
      id: 'show-every-call',
      level: 'should',
      statement:
        "Show the call even when it's boring, because seeing the work is how a reader learns to trust it, or to catch a mistake.",
    },
    {
      id: 'mention-failure-in-reply',
      level: 'should',
      statement: 'Mention a failure in the reply text too, along with what the assistant did instead.',
    },
    {
      id: 'no-own-live-region',
      level: 'should-not',
      statement:
        "Give a call its own live region (an area screen readers announce on change), because the thread's busy status speaks for the whole turn.",
    },
    {
      id: 'no-open-long-payloads',
      level: 'should-not',
      statement:
        'Open the details by default for long payloads, because the reply is what matters and the payload is the evidence.',
    },
    {
      id: 'no-unapproved-side-effects',
      level: 'must-not',
      statement:
        "Use a `ToolCall` for something with a side effect the person hasn't agreed to; ask with `ApprovalRequest` first.",
    },
  ],
}
