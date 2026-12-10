import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Kbd',
  title: 'Kbd',
  aliases: ['Keycap', 'Keyboard key'],
  tier: 'atoms',
  slug: 'kbd',
  summary:
    "A small keycap that shows a key's name. Making shortcuts easy to find was one of the motifs from the G1 mood board (the project's first approval step) worth keeping: if a surface has a shortcut, the surface says so.",
  anatomy: [
    { part: 'kbd element', description: 'The HTML element made for keys. Screen readers announce it as keyboard input.' },
    { part: 'Hairline border', description: 'A one-pixel border in border.hairline-strong. Square corners by default; with cut, the bottom-right corner is cut at 45 degrees and the border follows the diagonal.' },
    { part: 'Mono legend', description: 'JetBrains Mono, uppercase, 11px (pixels): the tertiary type role, at both sizes.' },
  ],
  props: [
    { name: 'children', type: 'ReactNode', description: 'The key\'s name, for example "Esc" or "⌘".' },
    { name: 'size', type: "'md' | 'sm'", default: "'md'", description: 'md is 24px tall, for a cap beside text or in a menu row. sm is 20px tall, for a cap inside a 32px control: a small Button or a search field.' },
    { name: 'cut', type: 'boolean', default: 'false', description: "Cuts the bottom-right corner (5px at sm, 8px at md) so the cap nests in the corner of a bevelled control, its diagonal parallel to the control's. Only for a cap inside such a control." },
    { name: 'className', type: 'string', description: "Merged with the component's classes. When Tailwind utility classes clash, the later one wins." },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'Passed through to the kbd element.' },
    { name: '...rest', type: 'HTMLAttributes<HTMLElement>', description: 'Every native attribute, passed onto the kbd element, such as a title, or an aria-label for a symbol key (aria-label is the name screen readers read out).' },
  ],
  traits: [
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description: 'How tall the keycap is, which decides where it fits: beside text or inside a control.',
      values: [
        { id: 'md', description: '24px tall: a keycap standing on its own.', useWhen: 'Beside text, in a menu row or in a list of shortcuts.' },
        {
          id: 'sm',
          description: '20px tall, so it fits inside a 32px control with room around it.',
          useWhen: 'Inside a small Button or a search field, showing the shortcut that opens it.',
        },
      ],
    },
    {
      id: 'cut',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Cuts the bottom-right corner (5px at sm, 8px at md), with the border following the diagonal.',
      useWhen: "The keycap sits in the corner of a bevelled control, so its cut runs parallel to the control's. Never on a keycap in text.",
    },
  ],
  keyboard: { none: 'Not focusable: it names a key for a shortcut that the surface around it handles.' },
  whenToUse: [
    { level: 'should', statement: 'A keyboard shortcut next to the action it triggers, with one Kbd per key.' },
    { level: 'should', statement: 'A key named in help text, such as "Press Esc to close".' },
    {
      level: 'should-not',
      statement: 'A list of every shortcut in the app.',
      alternatives: [
        { to: 'ShortcutList', note: 'the shortcuts are the content, in a help overlay or on a settings page.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Code or a command someone will copy.',
      alternatives: [
        { to: 'CodeBlock', note: 'the text is code or a command, not a key to press.' },
      ],
    },
  ],
  rules: [
    {
      id: 'one-kbd-per-key',
      level: 'should',
      statement:
        'Use one `Kbd` per physical key, and put them side by side for a chord (keys pressed together) rather than a whole chord such as ‘Ctrl+K’ in one cap.',
    },
    {
      id: 'next-to-its-action',
      level: 'should',
      statement: 'Put it next to the action it triggers, in the same row or the same tooltip.',
    },
    {
      id: 'key-name-as-printed',
      level: 'should',
      statement: 'Write the key name the way the keyboard prints it.',
    },
    {
      id: 'fit-the-control',
      level: 'should',
      statement:
        'Use `size="sm"` inside a 32px control; inside a bevelled one (a `Button`), add `cut` and place the cap at the end, near the cut corner.',
    },
    {
      id: 'no-cut-when-standalone',
      level: 'should-not',
      statement:
        'Set `cut` on a cap that stands alone in text or a menu row, because the cut answers a bevelled corner around it and without one the cap reads as a button.',
    },
    {
      id: 'no-kbd-for-non-keys',
      level: 'must-not',
      statement: 'Use `Kbd` for anything that is not a key, such as a badge.',
    },
  ],
}
