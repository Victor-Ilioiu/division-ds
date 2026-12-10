# CodeBlock

> Code or a command in a panel, with a title bar that names the file or language and a button that copies the text. Long lines scroll sideways inside it, and code longer than one line gets line numbers.

- **Other names:** Code snippet
- Molecule. Source: `src/components/molecules/code-block/CodeBlock.tsx`
- Rendered docs page: `/components/code-block`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Code or a command someone will read or copy, such as an install step, a config file or an example.
- **SHOULD NOT** · A key to press. Use [Kbd](kbd.md) instead when the text is a key on the keyboard, such as Esc.
- **SHOULD NOT** · A word of code inside a sentence, which is a `code` element.

### Similar components

- Use [Terminal](terminal.md) instead when the process is live and needs real terminal behaviour, such as colour and cursor movement.

## Import

```tsx
import { CodeBlock } from 'src/components/molecules/code-block/CodeBlock'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Requires

- The app’s one Toaster at the root: the copy is confirmed with a toast.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `code` | `string` |  | The text shown and copied, exactly. |
| `label` | `string` |  | What the code is, in a few words ("the theme CSS"). Names the region and the copy button ("Copy the theme CSS"). |
| `title` | `string` |  | Shown in the title bar: a file name ("index.css") or a language ("bash"). |
| `language` | `'css' \| 'text'` | `'text'` | css colours comments, at-rules, selectors and property names; text is plain. |
| `lineNumbers` | `boolean` |  | Line numbers in a gutter. Unset, they show when the code has more than one line. |
| `copyable` | `boolean` | `true` | The copy button. Turn it off for code nobody should paste, such as a wrong example. |
| `wrap` | `boolean` | `false` | Wraps long lines instead of scrolling them sideways. For prose, such as a prompt; leave code unwrapped. |
| `className` | `string` |  | Merged onto the frame. Use it for width (max-w-3xl) and spacing. |
| `ref` | `Ref<HTMLDivElement>` |  | Passed through to the frame. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `language`

How the code is coloured. The text shown and copied is the same either way.

| Value | Meaning | Use when |
|---|---|---|
| `text` (default) | Plain text in one colour, with no highlighting. | Shell commands, prompts, or any code that is not CSS. |
| `css` | Colours comments, at-rules, selectors and custom property names, line by line. A small reader, not a full parser. | The snippet is CSS, such as a theme or an import line. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `lineNumbers` | Line numbers in a gutter beside the code. Left unset, they show when the code has more than one line. | Set it to override the automatic choice: true for a single line that a text refers to by number, false for a short snippet where numbers add noise. |
| `copyable` | The copy button in the title bar. A copy turns the icon into a tick and shows a toast. On by default. | Keep it on for anything someone will paste. Turn it off for code nobody should paste, such as a wrong example. |
| `wrap` | Wraps long lines onto the next line instead of scrolling them sideways. | The content is prose, such as a prompt. Leave code unwrapped, so its lines stay as written. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus to the copy button (unless copyable is false), then to the code region, which is always a stop so the code can be scrolled from the keyboard. |
| `Enter` | On the copy button: copies the code as the key goes down. The icon turns into a tick for about a second and a half and a toast says it was copied; if the browser blocks the clipboard, a warning toast asks you to copy the text yourself. Focus stays on the button. |
| `Space` | On the copy button: the same copy as Enter, run when the key is released. Focus stays on the button. |
| `ArrowLeft` | In the focused code region: scrolls a long line back to the left. Focus stays on the region. With wrap on, lines wrap and there is nothing to scroll sideways. |
| `ArrowRight` | In the focused code region: scrolls a long line on to the right. Focus stays on the region. With wrap on, lines wrap and there is nothing to scroll sideways. |
| `ArrowUp` | In the focused code region: scrolls the code up, once it is taller than the block (32rem at most). Focus stays on the region. |
| `ArrowDown` | In the focused code region: scrolls the code down, once it is taller than the block (32rem at most). Focus stays on the region. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### A command

```tsx
<CodeBlock title="bash" label="the check command" code="npx division-ds check src" className="max-w-3xl" />
```

### A file, with CSS colours and line numbers

```tsx
<CodeBlock
  title="index.css"
  language="css"
  label="the theme CSS"
  className="max-w-3xl"
  code={'@import "./division-ds/styles/division-ds.css";\n\n/* Square corners */\n:root {\n  --shape-bevel: 0;\n  --shape-radius: 4px;\n}\n'}
/>
```

### Not copyable, for code nobody should paste

```tsx
<CodeBlock title="Wrong" label="a bare pre" copyable={false} code={'<pre>{command}</pre>'} className="max-w-3xl" />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **SHOULD** · Write a `label` that says what the code is, so the copy button reads "Copy the install command". (code-block#label-says-what)
- **SHOULD** · Give it a `title`: the file name it belongs in, or the language. (code-block#title-file-or-language)
- **SHOULD** · Set a max width with `className`; long lines scroll inside it, so it never widens the page. (code-block#set-max-width)
- **SHOULD NOT** · Put several unrelated commands in one block, because there is one block per thing to copy. (code-block#no-unrelated-commands)
- **SHOULD NOT** · Set `copyable` on an example of what not to write. (code-block#no-copyable-wrong-example)
- **SHOULD NOT** · Wrap it in another bordered panel, because it brings its own frame. (code-block#no-extra-frame)
- **MUST NOT** · Show code in a bare `pre`, because it has no copy button, no name, and cannot be scrolled with a keyboard when a line runs past the edge. (code-block#no-bare-pre)

### Example: code-block#no-bare-pre

MUST NOT · Show code in a bare `pre`, because it has no copy button, no name, and cannot be scrolled with a keyboard when a line runs past the edge.

Wrong:

```tsx
<pre className="font-mono text-sm">{command}</pre>
```

Right:

```tsx
<CodeBlock code={command} label="the install command" title="bash" />
```

## Anatomy

- **Frame**: A thin border around a surface.base fill. The syntax colours are measured for contrast on surface.base.
- **Title bar**: The title on the left, in 12px uppercase mono, and the copy button on the right, above a thin line.
- **Code region**: A pre with role region, named by the title and the label, focusable so a keyboard can scroll it. Up to 32rem tall, then it scrolls.
- **Line numbers**: A gutter in text.muted, hidden from screen readers and from text selection.
- **Copy button**: An IconButton named "Copy" plus the label. After copying, its icon turns into a tick for a moment and a toast confirms it.
