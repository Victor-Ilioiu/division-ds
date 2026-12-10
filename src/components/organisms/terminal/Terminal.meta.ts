import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Terminal',
  title: 'Terminal',
  aliases: ['Console', 'Shell'],
  tier: 'organisms',
  slug: 'terminal',
  summary:
    'A live terminal session in the page, built on xterm.js. It renders the output you write to it and reports what the person types. It knows nothing about the connection: your app owns that.',
  whenToUse: [
    {
      level: 'should',
      statement: 'A live, interactive process that needs real terminal behaviour, such as colour, cursor movement and full-screen programs.',
    },
    {
      level: 'should-not',
      statement: 'Static code or a finished log.',
      alternatives: [
        { to: 'CodeBlock', note: 'the text is code or output that no longer changes.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A conversation shown as messages.',
      alternatives: [
        { to: 'ChatThread', note: 'the session is a conversation shown as messages.' },
      ],
    },
  ],
  alternatives: [
    { to: 'LogFeed', note: 'only the last few events matter, read as a feed.' },
  ],
  requires: [
    'Import it from its own file and load the screen that uses it with React.lazy. It adds about 100 kB of JavaScript after gzip (about 380 kB before) and 1 kB of CSS, so it is not in the organisms barrel.',
    'A height. It is 24rem by default; set another with className (h-[32rem]), or flex-1 inside a column.',
  ],
  anatomy: [
    { part: 'Frame', description: 'A Panel on surface.base, which is the surface all sixteen ANSI colours are measured on. It shows the focus ring while the terminal has focus.' },
    { part: 'Title bar', description: 'The label, the status Badge with a word and a tone, a Read only Badge when set, statusMessage, and the shortcut that leaves the terminal.' },
    { part: 'Status announcement', description: 'A visually hidden status region. It says only the label and the status, so a screen reader hears changes and not output.' },
    { part: 'Grid', description: 'xterm.js in the mono font, fitted to the frame. Colours are read from tokens at runtime and updated when the theme changes, keeping the buffer.' },
    { part: 'Screen reader rows', description: 'xterm’s accessibility tree: the visible rows as a list a screen reader can browse. Scrolling the terminal changes which rows it holds.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. What this session is ("Build agent"). Names the terminal, its input and its status announcements.' },
    { name: 'status', type: "'connecting' | 'live' | 'reconnecting' | 'exited' | 'error'", description: 'Required. connecting and reconnecting are info, live is ok, exited is neutral for code 0 and hostile otherwise, error is hostile. Buffered output stays visible in all of them.' },
    { name: 'exitCode', type: 'number', description: 'With status exited: shown beside the word, and a non-zero code turns it hostile.' },
    { name: 'statusMessage', type: 'string', description: 'Detail beside the status, and announced with it: the reason for an error, the attempt while reconnecting.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Blocks input and never fires onData. Selecting and copying keep working, and Tab and Escape leave the terminal as they do anywhere else.' },
    { name: 'shiftEnter', type: "'newline' | 'default'", default: "'default'", description: 'What Shift+Enter sends. xterm sends the same carriage return as Enter, so a chat program inside submits. newline sends ESC then carriage return instead, which Claude Code and similar programs read as a new line. Not sent while readOnly or composing with an input method.' },
    { name: 'announceOutput', type: 'boolean', default: 'false', description: 'Reads output aloud through xterm’s live region, up to 20 lines at a time. For a single session a screen reader user is working in. Leave it off when several terminals share a page.' },
    { name: 'onData', type: '(data: string) => void', description: 'What the person typed or pasted, plus the replies a program asks the terminal for. Send it to the process.' },
    { name: 'onResize', type: '(size: { cols: number; rows: number }) => void', description: 'The new grid size, debounced by 100ms and only when cols or rows changed. It fires once after mounting.' },
    { name: 'scrollback', type: 'number', default: '5000', description: 'Lines kept above the screen. xterm’s own default is 1000, which a busy agent passes in seconds.' },
    { name: 'className', type: 'string', description: 'Merged onto the frame. Set the height here.' },
    { name: 'ref', type: 'Ref<TerminalHandle>', description: 'The handle with the four methods below.' },
    { name: 'write (TerminalHandle)', type: '(data: string | Uint8Array, callback?: () => void) => void', description: 'Sends output to the terminal, without a React render. The callback runs when it has been parsed: use it for flow control, because xterm throws data away past 50 MB waiting.' },
    { name: 'clear (TerminalHandle)', type: '() => void', description: 'Clears the screen and the scrollback, keeping the line the cursor is on.' },
    { name: 'focus (TerminalHandle)', type: '() => void', description: 'Moves keyboard focus into the terminal.' },
    { name: 'fit (TerminalHandle)', type: '() => void', description: 'Fits the grid to the frame now. Resizing already does this.' },
  ],
  traits: [
    {
      id: 'status',
      traitType: 'state',
      kind: 'enum',
      description:
        'Where the connection to the process stands, shown as a status badge in the header and announced with statusMessage. Buffered output stays visible in every status.',
      values: [
        { id: 'connecting', description: 'The first connection is being made: an info badge reading Connecting.' },
        { id: 'live', description: 'Connected, with input reaching the process: an ok badge reading Live.' },
        { id: 'reconnecting', description: 'The connection dropped and is being made again: an info badge. statusMessage can say which attempt.' },
        {
          id: 'exited',
          description: 'The process ended. With exitCode, the badge shows the code: neutral for 0, hostile for anything else.',
        },
        { id: 'error', description: 'The connection failed: a hostile badge, and statusMessage in the hostile colour with the reason.' },
      ],
    },
    {
      id: 'readOnly',
      traitType: 'state',
      kind: 'boolean',
      description:
        'Input is blocked and onData never fires: a Read only badge shows and the Ctrl+Shift+L hint goes. Selecting and copying keep working, and Tab and Escape leave the terminal.',
    },
    {
      id: 'shiftEnter',
      traitType: 'variant',
      kind: 'enum',
      description: 'What Shift+Enter sends to the process. Nothing is sent while readOnly or while composing with an input method.',
      values: [
        {
          id: 'default',
          description: 'The same carriage return as Enter, as xterm sends it, so a chat program inside submits.',
          useWhen: 'A plain shell, or any program that does not treat Shift+Enter differently.',
        },
        {
          id: 'newline',
          description: 'ESC then a carriage return, which Claude Code and similar programs read as a new line.',
          useWhen: 'The terminal runs a chat program where people write several lines before sending.',
        },
      ],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'From the page, moves focus into the terminal in page order. Inside a live terminal, Tab goes to the program (for completion, say) and focus stays put. With readOnly set, Tab moves focus on to the next stop, as anywhere on the page.' },
    { key: 'Ctrl+Shift+L', does: 'Moves focus out of the terminal to the next tab stop in the dialog it sits in, or else in the page, wrapping to the first stop after the last. This is the way out while Tab and Escape belong to the program. Ctrl on a Mac as well, not Cmd.' },
    { key: 'Escape', does: 'Goes to the program, and focus stays in the terminal. With readOnly set it is left to the page instead: inside a dialog, for instance, Escape closes the dialog and focus returns to what opened it.' },
    { key: 'Enter', does: 'Sends a carriage return to the program through onData; focus stays in the terminal. With readOnly set, nothing is sent.' },
    { key: 'Shift+Enter', does: 'Sends the same carriage return as Enter, unless shiftEnter is newline, when it sends ESC then a carriage return: a new line in chat programs such as Claude Code. Focus stays in the terminal; with readOnly set, nothing is sent.' },
    { key: 'Ctrl+C', does: 'With text selected, copies it to the clipboard and clears the selection, so a second Ctrl+C interrupts. With nothing selected, it goes to the program as an interrupt. Focus stays in the terminal. Ctrl on a Mac as well.' },
    { key: 'Ctrl+Shift+C', does: "Copies the selection to the clipboard and keeps it selected. With nothing selected it does nothing, and the browser's developer tools do not open. Focus stays in the terminal." },
    { key: 'Ctrl+V', does: 'Pastes the clipboard: the browser pastes and the text reaches the program through onData. A program that wants a literal Ctrl+V never gets it, and with readOnly set nothing is pasted. Focus stays in the terminal.' },
    { key: 'Ctrl+Shift+V', does: 'Pastes the clipboard into the program, the same as Ctrl+V; with readOnly set nothing is pasted. Focus stays in the terminal.' },
  ],
  rules: [
    {
      id: 'read-only-when-no-input',
      level: 'must',
      statement:
        'Set `readOnly` when nobody can usefully type (a finished process, a session someone else owns), because `status` does not block input by itself.',
    },
    {
      id: 'session-label',
      level: 'should',
      statement:
        'Give each terminal a `label` that says which session it is, so a page of them can be told apart.',
    },
    {
      id: 'error-status-message',
      level: 'should',
      statement: 'Say why in `statusMessage` when `status` is `error`.',
    },
    {
      id: 'shift-enter-newline',
      level: 'should',
      statement:
        'Set `shiftEnter="newline"` when the session runs a chat program, such as Claude Code, where Shift+Enter should start a new line.',
    },
    {
      id: 'write-callback-backpressure',
      level: 'should',
      statement:
        'Use the callback of `write` to pause the source when output arrives faster than the page can draw it.',
    },
    { sameAs: 'no-tier-barrels', level: 'should-not' },
    {
      id: 'no-load-where-hidden',
      level: 'should-not',
      statement: 'Load it on a screen that does not show it.',
    },
    {
      id: 'no-bordered-wrapper',
      level: 'should-not',
      statement: 'Put a terminal inside another bordered panel, because it brings its own frame.',
    },
    {
      id: 'no-output-in-state',
      level: 'must-not',
      statement:
        'Keep output in React state to pass down, because output is written through the ref so a fast stream never re-renders React, and the connection lives in your app, not in the component.',
      example: {
        wrong: '<Terminal label="Agent" status="live" output={text} />',
        right: `const term = useRef<TerminalHandle>(null)
const socket = useRef<WebSocket>(null)
const [status, setStatus] = useState<TerminalStatus>('connecting')

useEffect(() => {
  const ws = new WebSocket(url)
  ws.binaryType = 'arraybuffer'
  socket.current = ws
  ws.onopen = () => setStatus('live')
  ws.onmessage = event =>
    term.current?.write(typeof event.data === 'string' ? event.data : new Uint8Array(event.data))
  ws.onclose = () => setStatus('reconnecting')
  return () => ws.close()
}, [url])

<Terminal
  ref={term}
  label="Build agent"
  status={status}
  onData={data => socket.current?.send(data)}
  onResize={size => socket.current?.send(JSON.stringify({ type: 'resize', ...size }))}
/>`,
      },
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/organisms/terminal/Terminal.tsx',
          note: 'TypeScript rejects passing output down: `Terminal` has no `output` prop and takes no children; output kept in state and written through the ref on every render is not caught',
        },
      ],
    },
    {
      id: 'no-lazy-terminal-alone',
      level: 'must-not',
      statement:
        "Lazy-load only the `Terminal` with the socket in the screen's own effect, because that effect runs while the ref is still empty and the first output is lost; lazy-load the screen that holds both.",
      example: {
        wrong:
          "<Suspense fallback={null}><LazyTerminal ref={term} ... /></Suspense>  // with the socket in this component's effect",
        right:
          "const Screen = lazy(() => import('./AgentScreen'))  // AgentScreen imports Terminal directly and owns the socket",
      },
    },
  ],
}
