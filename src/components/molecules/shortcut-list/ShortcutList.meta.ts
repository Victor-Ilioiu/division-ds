import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'ShortcutList',
  title: 'Shortcut list',
  aliases: ['Keyboard shortcuts'],
  tier: 'molecules',
  slug: 'shortcut-list',
  summary:
    'Keyboard shortcuts in named groups. Each row is a label and its keys as Kbd caps: "G then W" for keys pressed one after another, "Ctrl + K" for keys pressed together. With onEdit, every row gets an Edit button, for a settings page where shortcuts can be changed.',
  whenToUse: [
    { level: 'should', statement: "Listing an app's shortcuts, in a help overlay or on a settings page." },
    {
      level: 'should-not',
      statement: 'One shortcut beside its action.',
      alternatives: [
        { to: 'Kbd', note: 'the shortcut sits next to the one action it triggers.' },
      ],
    },
  ],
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
  traits: [
    {
      id: 'headingLevel',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description:
        'Which heading element each group title renders. The look stays the same at every level; pick the one below the title the list sits under.',
      values: [
        { id: '3', useWhen: 'The list sits under a dialog title or a section heading. The usual case.' },
        { id: '2', useWhen: 'The list sits directly under a page title, such as a PageHeader.' },
        '4',
      ],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves through the Edit buttons, one per row in list order, when onEdit is set. Without onEdit there are none, and the list, its headings and its keys are never stops.' },
    { key: 'Enter', does: "On an Edit button, runs onEdit with that row's id as the key goes down. Focus stays on the button until your edit UI moves it." },
    { key: 'Space', does: "On an Edit button, runs onEdit with that row's id when the key is released. Focus stays on the button until your edit UI moves it." },
  ],
  rules: [
    {
      id: 'keys-as-printed',
      level: 'should',
      statement: 'Write each key the way the keyboard prints it: Ctrl, Shift, Esc, K.',
    },
    {
      id: 'group-by-scope',
      level: 'should',
      statement: 'Group by where the shortcut works or what it does: "Go to", "Anywhere", "In a list".',
    },
    {
      id: 'heading-level-fits-page',
      level: 'should',
      statement: 'Set `headingLevel` to fit the page: 3 inside a `Dialog`, 2 under a `PageHeader`.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line: section headings continue the outline, no level skipped',
        },
      ],
    },
    {
      id: 'no-chord-in-one-key',
      level: 'should-not',
      statement: "Put a whole chord in one key string (`['Ctrl+K']`); give each key its own entry, so each gets a cap.",
    },
    {
      id: 'no-unscoped-shortcuts',
      level: 'should-not',
      statement:
        'List shortcuts that only work on another screen without saying where, in the group title or the description.',
    },
  ],
}
