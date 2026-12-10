import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'PromptInput',
  title: 'Prompt input',
  aliases: ['Chat input', 'Composer', 'Message input'],
  tier: 'molecules',
  slug: 'prompt-input',
  summary:
    "The box where a person writes to an assistant. It grows to fit the text, has one Send/Stop button and can show suggestions. Enter sends, and Shift+Enter starts a new line.",
  whenToUse: [
    { level: 'should', statement: 'The message box under a ChatThread.' },
    {
      level: 'should-not',
      statement: 'A long field in a form.',
      alternatives: [
        { to: 'Textarea', note: 'the text is a form answer, saved with the form.' },
      ],
    },
  ],
  requires: ['A parent that keeps the draft in state and clears it in onSubmit.'],
  anatomy: [
    { part: 'Form', description: 'Paints surface.base itself, as every form does.' },
    { part: 'Suggestions', description: "A group of chips above the box. Clicking one submits its text (disabled while busy), or with editableSuggestions puts it in the box to edit." },
    { part: 'Box', description: "A Textarea with a label that's hidden on screen but read by screen readers. It grows from one line to about eight, then scrolls inside." },
    { part: 'Send / Stop', description: 'One button: a primary Send with an arrow, or, while busy, a secondary Stop with a square.' },
    { part: 'Hint', description: 'One line under the box, which is also the box\'s description: "Enter to send, Shift+Enter for a new line".' },
  ],
  props: [
    { name: 'label', type: 'string', description: "Required. Names the box. It's hidden on screen." },
    { name: 'value', type: 'string', description: 'Required. The draft. Controlled, meaning your page holds it.' },
    { name: 'onValueChange', type: '(value: string) => void', description: 'Required.' },
    { name: 'onSubmit', type: '(value: string) => void', description: "Required. Fires on Enter, Send or a suggestion, and never with a blank draft. Clear the draft here." },
    { name: 'busy', type: 'boolean', default: 'false', description: 'Send turns into Stop, and Enter sends nothing.' },
    { name: 'onStop', type: '() => void', description: 'Runs on Stop, and on Escape in the box while busy.' },
    { name: 'suggestions', type: 'readonly string[]', description: 'Ready-made prompts shown as chips. Clicking one submits it.' },
    { name: 'editableSuggestions', type: 'boolean', default: 'false', description: 'Clicking a suggestion puts its text in the box to edit instead of sending it. Use it when a person will likely change the prompt first. The chips then stay usable while busy.' },
    { name: 'placeholder', type: 'string', description: 'Shown in the empty box.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: "Nothing can be typed or sent. Say why somewhere nearby." },
    { name: 'hint', type: 'string', default: "'Enter to send, Shift+Enter for a new line'", description: 'The line under the box, which is also its description.' },
    { name: 'className', type: 'string', description: 'Added to the form.' },
  ],
  traits: [
    {
      id: 'busy',
      traitType: 'state',
      kind: 'boolean',
      description:
        'The assistant is replying: Send becomes a secondary Stop button with a square, Enter sends nothing, Escape stops the reply, and suggestion chips that would send are turned off. The box stays open for typing.',
    },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      description: 'Turned off: nothing can be typed or sent, and the suggestion chips and the Send button are off too. Say why nearby.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves through the suggestion chips, then the box, then the Send button (Stop while busy). Chips are skipped while busy, unless editableSuggestions is set, and everything is skipped when disabled." },
    { key: 'Enter', does: "In the box, sends the draft and keeps focus in the box. It sends nothing for a blank draft, while busy, or while someone's composing characters with an IME (Input Method Editor, the tool used to type languages like Chinese or Japanese). On Send, sends the draft; on Stop, runs onStop; either way focus goes back to the box. On a suggestion chip, sends its text (or, with editableSuggestions, puts it in the box to edit) and moves focus to the box." },
    { key: 'Shift+Enter', does: 'In the box, starts a new line in the draft. Nothing is sent, and focus stays in the box.' },
    { key: 'Space', does: 'On Send, Stop or a suggestion chip, does what Enter does when the key is released, and focus goes to the box. In the box it types a space.' },
    { key: 'Escape', does: 'In the box while busy, runs onStop to stop the reply; focus stays in the box, and the draft is kept. When not busy, nothing happens.' },
  ],
  rules: [
    {
      id: 'clear-draft-set-busy',
      level: 'should',
      statement: 'Clear the draft in `onSubmit`, and set `busy` as soon as the request starts.',
    },
    {
      id: 'wire-on-stop',
      level: 'should',
      statement:
        'Wire up `onStop` whenever the reply can be stopped, because a reply that streams in with no Stop is a wait with no way out.',
    },
    {
      id: 'two-to-four-suggestions',
      level: 'should',
      statement: 'Offer two to four suggestions in an empty thread, and drop them once the conversation has started.',
    },
    {
      id: 'no-disabling-while-busy',
      level: 'should-not',
      statement: 'Disable the box while busy, because a person may be writing the next message while the reply arrives.',
    },
    {
      id: 'no-formfield',
      level: 'should-not',
      statement: 'Wrap it in a `FormField`, because its label is hidden on purpose and it brings its own hint.',
    },
    {
      id: 'no-swapped-buttons',
      level: 'must-not',
      statement:
        'Swap a Stop button and a Send button yourself, because swapping two buttons drops keyboard focus to the page at the moment they switch, while `PromptInput` keeps one button and changes its label and what it does.',
      example: {
        wrong: '{busy ? <Button onClick={stop}>Stop</Button> : <Button type="submit">Send</Button>}',
        right: '<PromptInput busy={busy} onStop={stop} ... />',
      },
    },
    {
      id: 'no-focus-move-on-reply',
      level: 'must-not',
      statement: 'Move focus into it when the reply finishes, because it never left, unless the person moved it.',
    },
  ],
}
