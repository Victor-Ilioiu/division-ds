import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'CodeBlock',
  title: 'Code block',
  aliases: ['Code snippet'],
  tier: 'molecules',
  slug: 'code-block',
  summary:
    'Code or a command in a panel, with a title bar that names the file or language and a button that copies the text. Long lines scroll sideways inside it, and code longer than one line gets line numbers.',
  requires: ['The app’s one Toaster at the root: the copy is confirmed with a toast.'],
  anatomy: [
    { part: 'Frame', description: 'A thin border around a surface.base fill. The syntax colours are measured for contrast on surface.base.' },
    { part: 'Title bar', description: 'The title on the left, in 12px uppercase mono, and the copy button on the right, above a thin line.' },
    { part: 'Code region', description: 'A pre with role region, named by the title and the label, focusable so a keyboard can scroll it. Up to 32rem tall, then it scrolls.' },
    { part: 'Line numbers', description: 'A gutter in text.muted, hidden from screen readers and from text selection.' },
    { part: 'Copy button', description: 'An IconButton named "Copy" plus the label. After copying, its icon turns into a tick for a moment and a toast confirms it.' },
  ],
  props: [
    { name: 'code', type: 'string', description: 'The text shown and copied, exactly.' },
    { name: 'label', type: 'string', description: 'What the code is, in a few words ("the theme CSS"). Names the region and the copy button ("Copy the theme CSS").' },
    { name: 'title', type: 'string', description: 'Shown in the title bar: a file name ("index.css") or a language ("bash").' },
    { name: 'language', type: "'css' | 'text'", default: "'text'", description: 'css colours comments, at-rules, selectors and property names; text is plain.' },
    { name: 'lineNumbers', type: 'boolean', description: 'Line numbers in a gutter. Unset, they show when the code has more than one line.' },
    { name: 'copyable', type: 'boolean', default: 'true', description: 'The copy button. Turn it off for code nobody should paste, such as a wrong example.' },
    { name: 'wrap', type: 'boolean', default: 'false', description: 'Wraps long lines instead of scrolling them sideways. For prose, such as a prompt; leave code unwrapped.' },
    { name: 'className', type: 'string', description: "Merged onto the frame. Use it for width (max-w-3xl) and spacing." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the frame.' },
  ],
  traits: [
    {
      id: 'language',
      traitType: 'variant',
      kind: 'enum',
      description: 'How the code is coloured. The text shown and copied is the same either way.',
      values: [
        {
          id: 'text',
          description: 'Plain text in one colour, with no highlighting.',
          useWhen: 'Shell commands, prompts, or any code that is not CSS.',
        },
        {
          id: 'css',
          description: 'Colours comments, at-rules, selectors and custom property names, line by line. A small reader, not a full parser.',
          useWhen: 'The snippet is CSS, such as a theme or an import line.',
        },
      ],
    },
    {
      id: 'lineNumbers',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Line numbers in a gutter beside the code. Left unset, they show when the code has more than one line.',
      useWhen: 'Set it to override the automatic choice: true for a single line that a text refers to by number, false for a short snippet where numbers add noise.',
    },
    {
      id: 'copyable',
      traitType: 'variant',
      kind: 'boolean',
      description: 'The copy button in the title bar. A copy turns the icon into a tick and shows a toast. On by default.',
      useWhen: 'Keep it on for anything someone will paste. Turn it off for code nobody should paste, such as a wrong example.',
    },
    {
      id: 'wrap',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Wraps long lines onto the next line instead of scrolling them sideways.',
      useWhen: 'The content is prose, such as a prompt. Leave code unwrapped, so its lines stay as written.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the copy button (unless copyable is false), then to the code region, which is always a stop so the code can be scrolled from the keyboard.' },
    { key: 'Enter', does: 'On the copy button: copies the code as the key goes down. The icon turns into a tick for about a second and a half and a toast says it was copied; if the browser blocks the clipboard, a warning toast asks you to copy the text yourself. Focus stays on the button.' },
    { key: 'Space', does: 'On the copy button: the same copy as Enter, run when the key is released. Focus stays on the button.' },
    { key: 'ArrowLeft', does: 'In the focused code region: scrolls a long line back to the left. Focus stays on the region. With wrap on, lines wrap and there is nothing to scroll sideways.' },
    { key: 'ArrowRight', does: 'In the focused code region: scrolls a long line on to the right. Focus stays on the region. With wrap on, lines wrap and there is nothing to scroll sideways.' },
    { key: 'ArrowUp', does: 'In the focused code region: scrolls the code up, once it is taller than the block (32rem at most). Focus stays on the region.' },
    { key: 'ArrowDown', does: 'In the focused code region: scrolls the code down, once it is taller than the block (32rem at most). Focus stays on the region.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'Code or a command someone will read or copy, such as an install step, a config file or an example.',
    },
    {
      level: 'should-not',
      statement: 'A key to press.',
      alternatives: [
        { to: 'Kbd', note: 'the text is a key on the keyboard, such as Esc.' },
      ],
    },
    { level: 'should-not', statement: 'A word of code inside a sentence, which is a `code` element.' },
  ],
  alternatives: [
    { to: 'Terminal', note: 'the process is live and needs real terminal behaviour, such as colour and cursor movement.' },
  ],
  rules: [
    {
      id: 'label-says-what',
      level: 'should',
      statement: 'Write a `label` that says what the code is, so the copy button reads "Copy the install command".',
    },
    { id: 'title-file-or-language', level: 'should', statement: 'Give it a `title`: the file name it belongs in, or the language.' },
    {
      id: 'set-max-width',
      level: 'should',
      statement: 'Set a max width with `className`; long lines scroll inside it, so it never widens the page.',
    },
    {
      id: 'no-unrelated-commands',
      level: 'should-not',
      statement: 'Put several unrelated commands in one block, because there is one block per thing to copy.',
    },
    { id: 'no-copyable-wrong-example', level: 'should-not', statement: 'Set `copyable` on an example of what not to write.' },
    {
      id: 'no-extra-frame',
      level: 'should-not',
      statement: 'Wrap it in another bordered panel, because it brings its own frame.',
    },
    {
      id: 'no-bare-pre',
      level: 'must-not',
      statement:
        'Show code in a bare `pre`, because it has no copy button, no name, and cannot be scrolled with a keyboard when a line runs past the edge.',
      example: {
        wrong: `<pre className="font-mono text-sm">{command}</pre>`,
        right: `<CodeBlock code={command} label="the install command" title="bash" />`,
      },
    },
  ],
}
