import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'ChatDock',
  title: 'Chat dock',
  tier: 'organisms',
  slug: 'chat-dock',
  summary:
    'A small chat window that floats in the bottom-right corner over any page, so a person can talk to the assistant without leaving their work. Ctrl+J (Cmd+J on a Mac) opens and closes it from anywhere, a text field included. It is not modal: there is no scrim (the dimmed layer a Dialog puts over the page), and the page behind it keeps working.',
  useWhen: 'A chat with the assistant, one keystroke away on every page of an app.',
  notFor: 'A page whose main job is the conversation: put a ChatThread and a PromptInput in the page itself.',
  requires: [
    'A parent that holds open (and minimized, if it can be minimized) in state, mounted once near the root of the app so Ctrl+J works on every page.',
    'A ChatThread with className="min-h-0 flex-1" as the child, so the thread scrolls and the dock keeps its size.',
  ],
  anatomy: [
    {
      part: 'Dock',
      description:
        'A section with role="dialog" and aria-modal="false", named by the title. 400 by 560 pixels, 16px in from the bottom-right corner; below 768px it runs the full width along the bottom. surface.base with a strong hairline border. It arrives with the snap-in motion, which stops when reduced motion is on.',
    },
    { part: 'Header bar', description: 'The title, then the actions, Minimize (or Restore) and Close. Minimized, it is all that shows.' },
    { part: 'Title', description: "Required. An h2, and the dock's accessible name. Cut short with an ellipsis when it does not fit." },
    { part: 'Actions', description: 'Optional controls before Minimize: New chat, Open in window.' },
    { part: 'Minimize / Restore', description: 'A ghost icon button, shown only when onMinimizedChange is passed.' },
    { part: 'Close', description: 'A ghost icon button at the end of the header bar.' },
    { part: 'Body', description: 'The children, usually a ChatThread, which does its own scrolling.' },
    { part: 'Footer', description: 'Under the body, above the bottom edge: usually a PromptInput. Its first text box takes focus when the dock opens.' },
  ],
  props: [
    { name: 'open', type: 'boolean', description: 'Required. Whether the dock is shown. Closed, it renders nothing.' },
    {
      name: 'onOpenChange',
      type: '(open: boolean) => void',
      description: 'Required. Called with false by Close, Escape and Ctrl+J, and with true by Ctrl+J while the dock is closed.',
    },
    { name: 'title', type: 'string', description: "Required. The visible heading and the dock's accessible name: \"Assistant\", or the chat's own title." },
    { name: 'footer', type: 'ReactNode', description: 'Required. Pinned under the body: usually a PromptInput. Pass null for a dock with nothing to type in.' },
    { name: 'actions', type: 'ReactNode', description: 'Controls in the header bar, before Minimize and Close: New chat, Open in window. Keep it to one or two icon buttons.' },
    {
      name: 'minimized',
      type: 'boolean',
      default: 'false',
      description: 'Only the header bar shows. The body and the footer stay mounted and hidden, so a draft and the scroll position survive.',
    },
    {
      name: 'onMinimizedChange',
      type: '(minimized: boolean) => void',
      description:
        'Shows the Minimize button, which turns into Restore. Ctrl+J on a minimized dock restores it, and a dock closed while minimized is called with false when it opens again, so it opens restored. Leave it out and the dock cannot be minimized.',
    },
    {
      name: 'shortcut',
      type: 'boolean',
      default: 'true',
      description:
        'Ctrl+J (Cmd+J on a Mac) opens and closes the dock from anywhere, a text field included. The key is left alone inside a modal dialog, and in a field whose own keydown handler called preventDefault (a terminal). Turn it off when a second dock or another feature on the page owns the key.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Merged with the dock classes. When Tailwind utility classes clash, the later one wins: this is where a different size or offset goes.',
    },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'The section element.' },
  ],
  keyboard: [
    {
      keys: ['Ctrl', 'J'],
      does: 'Opens the dock and puts focus in its text box; closes it again, from anywhere, a text field included. On a minimized dock, restores it. Inside a modal dialog, or in a field that handles the key itself, it does nothing. Cmd+J on a Mac.',
    },
    { keys: ['Esc'], does: 'Inside the dock, closes it and sends focus back to where it was before it opened. While a reply is busy, Esc in the PromptInput stops the reply instead.' },
    { keys: ['Tab'], does: 'Moves through the dock and on into the page: the dock traps nothing.' },
  ],
  dos: [
    'Mount one dock near the root of the app, so the conversation and Ctrl+J survive moving between pages.',
    'Put a ChatThread in it with className="min-h-0 flex-1", and a PromptInput in the footer.',
    'Show the shortcut beside whatever opens it, with Kbd.',
    'Keep a draft in the parent, so closing and opening the dock again does not lose it.',
  ],
  donts: [
    "Don't use it for a task the page has to wait for. That is a Dialog.",
    "Don't mount two docks with the shortcut on: both would toggle on one Ctrl+J.",
    "Don't put long forms in it. Open a page or a SidePanel for that, and link to it from the conversation.",
    "Don't pass minimized without onMinimizedChange: the dock shows only its header bar, with no Restore button, and nothing can restore it.",
    "Don't put anything a person must read in the bottom of the dock while toasts are likely: the toast viewport sits in the same bottom-right corner and draws over the dock.",
  ],
}
