import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Toast',
  title: 'Toast',
  aliases: ['Snackbar'],
  tier: 'molecules',
  slug: 'toast',
  summary:
    'A short message that pops up, stays a few seconds and goes away. Hostile toasts (errors) interrupt and stay longer. Everything else waits its turn.',
  requires: [
    'One <Toaster> near the root of the app, wrapped around everything that calls useToast(). AppShell and the demo layout each mount one. Outside it, useToast() throws an error.',
  ],
  anatomy: [
    { part: 'Toaster', description: 'The provider and the viewport, mounted once in the app shell.' },
    {
      part: 'Viewport',
      description: 'The area where toasts appear: bottom right, 360px (pixels) wide, full width on a phone. Pressing F8 moves focus into it.',
    },
    {
      part: 'Toast',
      description:
        "Built like Alert, on the sunken surface: icon, tone word, title, description, action and a close button. Hovering over it pauses its timer too.",
    },
    { part: 'Action', description: 'Optional. Needs altText, which says how to do the same thing somewhere else.' },
  ],
  props: [
    { name: 'title (ToastOptions)', type: 'string', description: 'Required. Screen readers hear the tone word before it.' },
    { name: 'description (ToastOptions)', type: 'string', description: 'Optional body text.' },
    {
      name: 'tone (ToastOptions)',
      type: "'info' | 'ok' | 'warning' | 'hostile'",
      default: "'info'",
      description: 'Which colour, icon and word the toast has.',
    },
    {
      name: 'duration (ToastOptions)',
      type: 'number',
      default: '5000',
      description: 'How many milliseconds before it goes away on its own. 8000 for hostile.',
    },
    {
      name: 'action (ToastOptions)',
      type: '{ label: string; altText: string; onAction: () => void }',
      description: "Optional. Radix (the library the toast is built on) requires altText: what to do somewhere else if someone can't reach the toast in time.",
    },
    {
      name: 'replace (ToastOptions)',
      type: 'string',
      description: 'Optional. Closes any open toast raised with the same string as this one opens, so an action repeated quickly ("Alert acknowledged" three times) shows one toast instead of a stack.',
    },
    {
      name: 'useToast()',
      type: '{ toast: (options: ToastOptions) => string; dismiss: (id: string) => void }',
      description: 'Shows a toast (and returns its id) or closes one. Throws an error outside a Toaster.',
    },
  ],
  traits: [
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      appliesTo: ['ToastOptions'],
      vocabulary: 'status-tone',
      description: 'The status of what just happened: the toast’s border, icon and spoken word. A hostile toast stays longer (8 seconds against 5) and interrupts a screen reader.',
      values: ['info', 'ok', 'warning', 'hostile'],
    },
  ],
  keyboard: [
    { key: 'F8', does: 'From anywhere on the page, moves focus to the notification region in the corner, which pauses every toast timer there while focus stays in it. The next Tab goes to the newest toast.' },
    { key: 'Tab', does: "Moves into the toasts newest first: each toast itself is a stop, then its action, then its Dismiss notification button, then the next older toast. Past the oldest, focus leaves the region. A toast with focus in it does not time out. Toasts shown inside a dialog or sheet sit inside its focus loop." },
    { key: 'Shift+Tab', does: 'Moves back through the toasts in the opposite order, oldest towards newest, and out of the region before the newest.' },
    { key: 'Enter', does: "On the action, runs onAction and closes the toast; on Dismiss notification, closes it. Either way focus goes back to the element that had it before it entered the toasts; if that element is gone, focus falls back to the page itself." },
    { key: 'Space', does: 'On the action or Dismiss notification, does what Enter does when the key is released, with the same return of focus.' },
    { key: 'Escape', does: "With focus in a toast, closes that toast and sends focus back to the element that had it before it entered the toasts, or to the page itself if that element is gone. With focus elsewhere on the page, closes the newest toast and focus stays where it is; a held Escape that repeats after closing a dialog closes no toast. While a dialog or sheet is open with focus inside it, Escape closes the dialog or sheet and the toast stays." },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'Confirming something the person just did, for a few seconds, such as Saved or Copied.',
    },
    {
      level: 'should-not',
      statement: 'The only copy of important information.',
      alternatives: [
        { to: 'Alert', note: 'the message has to stay on the page until it is dealt with.' },
      ],
    },
    { level: 'should-not', statement: 'A change the page already shows, where a toast would say it twice.' },
  ],
  alternatives: [
    { to: 'Dialog', note: 'the person has to answer or finish a task before going on.' },
    { to: 'AlertDialog', note: 'the action cannot be undone and needs a yes first.' },
  ],
  rules: [
    {
      id: 'action-alt-text',
      level: 'must',
      statement: 'Give every action an `altText` that says where else it can be done.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/molecules/toast/Toast.tsx',
          note: 'TypeScript rejects an `action` with no `altText`; it does not read whether the text says where else it can be done',
        },
      ],
    },
    {
      id: 'focus-to-change',
      level: 'must',
      statement:
        'Move focus to what changed yourself when an action changes the page (Undo puts a row back), because after an action runs focus goes back to where it was before it entered the toast.',
    },
    {
      id: 'confirm-what-they-did',
      level: 'should',
      statement: 'Use a toast to confirm something the person just did.',
    },
    {
      id: 'short-title',
      level: 'should',
      statement: 'Keep the title under about six words.',
    },
    {
      id: 'toast-in-overlay',
      level: 'may',
      statement:
        'Raise a toast while a dialog or panel is open, because it shows inside the innermost open overlay and moves back to the page corner when that closes, except under an `AlertDialog`, whose toasts always show in the page corner above the scrim (the dimmed layer behind the dialog).',
    },
    {
      id: 'no-toast-for-visible-change',
      level: 'should-not',
      statement: 'Show a toast for a change the page already shows.',
    },
    {
      id: 'no-more-than-three',
      level: 'should-not',
      statement: 'Line up more than three toasts at once.',
    },
    {
      sameAs: 'one-provider-each',
      level: 'must-not',
      example: {
        wrong: `function SettingsForm() {
  return (
    <Toaster>
      <Form />
    </Toaster>
  )
}`,
        right: `// once, at the root
<Toaster>
  <App />
</Toaster>

// anywhere below it
const { toast } = useToast()
toast({ title: 'Settings saved', tone: 'ok' })`,
      },
    },
    { sameAs: 'toast-not-only-copy', level: 'must-not' },
  ],
}
