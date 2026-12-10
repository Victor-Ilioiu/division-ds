# PromptInput

> The box where a person writes to an assistant. It grows to fit the text, has one Send/Stop button and can show suggestions. Enter sends, and Shift+Enter starts a new line.

- **Other names:** Chat input, Composer, Message input
- Molecule. Source: `src/components/molecules/prompt-input/PromptInput.tsx`
- Rendered docs page: `/components/prompt-input`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · The message box under a ChatThread.
- **SHOULD NOT** · A long field in a form. Use [Textarea](textarea.md) instead when the text is a form answer, saved with the form.

## Import

```tsx
import { PromptInput } from 'src/components/molecules/prompt-input/PromptInput'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- A parent that keeps the draft in state and clears it in onSubmit.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Required. Names the box. It's hidden on screen. |
| `value` | `string` |  | Required. The draft. Controlled, meaning your page holds it. |
| `onValueChange` | `(value: string) => void` |  | Required. |
| `onSubmit` | `(value: string) => void` |  | Required. Fires on Enter, Send or a suggestion, and never with a blank draft. Clear the draft here. |
| `busy` | `boolean` | `false` | Send turns into Stop, and Enter sends nothing. |
| `onStop` | `() => void` |  | Runs on Stop, and on Escape in the box while busy. |
| `suggestions` | `readonly string[]` |  | Ready-made prompts shown as chips. Clicking one submits it. |
| `editableSuggestions` | `boolean` | `false` | Clicking a suggestion puts its text in the box to edit instead of sending it. Use it when a person will likely change the prompt first. The chips then stay usable while busy. |
| `placeholder` | `string` |  | Shown in the empty box. |
| `disabled` | `boolean` | `false` | Nothing can be typed or sent. Say why somewhere nearby. |
| `hint` | `string` | `'Enter to send, Shift+Enter for a new line'` | The line under the box, which is also its description. |
| `className` | `string` |  | Added to the form. |

## States

Conditions the component is in, set from what is happening rather than chosen for looks.

- `busy` (boolean): The assistant is replying: Send becomes a secondary Stop button with a square, Enter sends nothing, Escape stops the reply, and suggestion chips that would send are turned off. The box stays open for typing.
- `disabled` (boolean): Turned off: nothing can be typed or sent, and the suggestion chips and the Send button are off too. Say why nearby.

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through the suggestion chips, then the box, then the Send button (Stop while busy). Chips are skipped while busy, unless editableSuggestions is set, and everything is skipped when disabled. |
| `Enter` | In the box, sends the draft and keeps focus in the box. It sends nothing for a blank draft, while busy, or while someone's composing characters with an IME (Input Method Editor, the tool used to type languages like Chinese or Japanese). On Send, sends the draft; on Stop, runs onStop; either way focus goes back to the box. On a suggestion chip, sends its text (or, with editableSuggestions, puts it in the box to edit) and moves focus to the box. |
| `Shift+Enter` | In the box, starts a new line in the draft. Nothing is sent, and focus stays in the box. |
| `Space` | On Send, Stop or a suggestion chip, does what Enter does when the key is released, and focus goes to the box. In the box it types a space. |
| `Escape` | In the box while busy, runs onStop to stop the reply; focus stays in the box, and the draft is kept. When not busy, nothing happens. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### With suggestions

```tsx
function DraftExample() {
  const [value, setValue] = useState('')
  const [sent, setSent] = useState<string | null>(null)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <PromptInput
        label="Message the assistant"
        placeholder="Ask about stock, orders or depots"
        value={value}
        onValueChange={setValue}
        onSubmit={text => {
          setSent(text)
          setValue('')
        }}
        suggestions={['Summarise stock at Depot 4', 'Which replicas are running low?']}
      />
      <p className="font-body text-sm text-[var(--color-text-secondary)]" aria-live="polite">
        {sent === null ? 'Nothing sent yet.' : `Sent: ${sent}`}
      </p>
    </div>
  )
}

<DraftExample />
```

### Busy: a Stop button takes the place of Send, and pressing Escape stops it too

```tsx
function BusyExample() {
  const [value, setValue] = useState('')
  const [busy, setBusy] = useState(true)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <PromptInput
        label="Message the assistant, while it works"
        value={value}
        onValueChange={setValue}
        onSubmit={() => setValue('')}
        busy={busy}
        onStop={() => setBusy(false)}
      />
      {busy ? null : (
        <Button size="sm" variant="ghost" wrapperClassName="self-start" onClick={() => setBusy(true)}>
          Make it busy again
        </Button>
      )}
    </div>
  )
}

<BusyExample />
```

### Disabled

```tsx
<div className="flex w-full max-w-xl flex-col gap-2">
  <PromptInput label="Message the assistant (disabled)" value="" onValueChange={() => {}} onSubmit={() => {}} disabled />
  <p className="font-body text-sm text-[var(--color-text-secondary)]">The assistant is offline until 14:00.</p>
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Clear the draft in `onSubmit`, and set `busy` as soon as the request starts. (prompt-input#clear-draft-set-busy)
- **SHOULD** · Wire up `onStop` whenever the reply can be stopped, because a reply that streams in with no Stop is a wait with no way out. (prompt-input#wire-on-stop)
- **SHOULD** · Offer two to four suggestions in an empty thread, and drop them once the conversation has started. (prompt-input#two-to-four-suggestions)
- **SHOULD NOT** · Disable the box while busy, because a person may be writing the next message while the reply arrives. (prompt-input#no-disabling-while-busy)
- **SHOULD NOT** · Wrap it in a `FormField`, because its label is hidden on purpose and it brings its own hint. (prompt-input#no-formfield)
- **MUST NOT** · Swap a Stop button and a Send button yourself, because swapping two buttons drops keyboard focus to the page at the moment they switch, while `PromptInput` keeps one button and changes its label and what it does. (prompt-input#no-swapped-buttons)
- **MUST NOT** · Move focus into it when the reply finishes, because it never left, unless the person moved it. (prompt-input#no-focus-move-on-reply)

### Example: prompt-input#no-swapped-buttons

MUST NOT · Swap a Stop button and a Send button yourself, because swapping two buttons drops keyboard focus to the page at the moment they switch, while `PromptInput` keeps one button and changes its label and what it does.

Wrong:

```tsx
{busy ? <Button onClick={stop}>Stop</Button> : <Button type="submit">Send</Button>}
```

Right:

```tsx
<PromptInput busy={busy} onStop={stop} ... />
```

## Anatomy

- **Form**: Paints surface.base itself, as every form does.
- **Suggestions**: A group of chips above the box. Clicking one submits its text (disabled while busy), or with editableSuggestions puts it in the box to edit.
- **Box**: A Textarea with a label that's hidden on screen but read by screen readers. It grows from one line to about eight, then scrolls inside.
- **Send / Stop**: One button: a primary Send with an arrow, or, while busy, a secondary Stop with a square.
- **Hint**: One line under the box, which is also the box's description: "Enter to send, Shift+Enter for a new line".
