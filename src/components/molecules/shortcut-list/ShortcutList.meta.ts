import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'ShortcutList',
  title: 'Shortcut list',
  tier: 'molecules',
  slug: 'shortcut-list',
  summary:
    'Keyboard shortcuts in named groups. Each row is a label and its keys as Kbd caps: "G then W" for keys pressed one after another, "Ctrl + K" for keys pressed together. With onEdit, every row gets an Edit button, for a settings page where shortcuts can be changed.',
  useWhen: 'Listing an app’s shortcuts, in a help overlay or on a settings page.',
  notFor: 'One shortcut beside its action: use Kbd.',
  anatomy: [
    { part: 'Group title', description: 'A heading (h3 by default) in the label role: mono, uppercase, 11px, text.secondary.' },
    { part: 'List', description: 'One dl per group. Each row is a div holding a dt and its dd elements, with a hairline above it.' },
    { part: 'Label', description: 'The dt, body text in text.primary. An optional description sits under it in text.secondary, as a second dd.' },
    { part: 'Keys', description: 'A dd on the right: a Kbd per key, "+" between keys pressed together and "then" between steps, both as real text. With no keys, "Not set" in text.secondary.' },
    { part: 'Edit button', description: 'With onEdit, a small ghost Button after the keys, named "Edit shortcut for <label>".' },
  ],
  props: [
    {
      name: 'groups',
      type: 'ShortcutGroup[]',
      description:
        "Required. The groups in order. Each group has title (its heading, unique within the list) and shortcuts. Each shortcut has id (unique across the list; onEdit gets it), label (what it does: \"Go to Work\"), keys and, optionally, description (one more line under the label). keys is a list of steps, each a chord of keys pressed together: [['G'], ['W']] is G then W, [['Ctrl', 'K']] is Ctrl + K, and an empty list shows 'Not set' in text.secondary.",
    },
    { name: 'onEdit', type: '(id: string) => void', description: 'Adds an Edit button to every row. Open your own key recorder from it, and pass back the new keys.' },
    { name: 'headingLevel', type: '2 | 3 | 4', default: '3', description: 'The level of the group titles: 3 under a dialog title, 2 under a page title.' },
    { name: 'className', type: 'string', description: "Merged with the root's classes. When Tailwind utility classes clash, the later one wins." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'The root div.' },
  ],
  keyboard: [
    { keys: ['Tab'], does: 'Moves through the Edit buttons, when there are any. The list itself takes no focus.' },
  ],
  dos: [
    'Write each key the way the keyboard prints it: Ctrl, Shift, Esc, K.',
    'Group by where the shortcut works or what it does: "Go to", "Anywhere", "In a list".',
    'Set headingLevel to fit the page: 3 inside a Dialog, 2 under a PageHeader.',
  ],
  donts: [
    "Don't put a whole chord in one key string (['Ctrl+K']). Give each key its own entry, so each gets a cap.",
    "Don't list shortcuts that only work on another screen without saying where, in the group title or the description.",
  ],
}
