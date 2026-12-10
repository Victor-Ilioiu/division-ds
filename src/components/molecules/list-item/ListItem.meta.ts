import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'ListItem',
  title: 'List item',
  aliases: ['List row'],
  tier: 'molecules',
  slug: 'list-item',
  summary:
    'One row of a list: something at the start (a picture or icon), a title and description, extra details on the right, and actions at the end. A row that goes somewhere is one real link or button stretched over the whole row. Its actions sit beside it, never inside it.',
  requires: ['A <List> around the rows (a ul with role="list"), or as="div" on a row that stands alone.'],
  anatomy: [
    { part: 'List', description: 'A ul with role="list" written out, so screen readers announce how many items there are even without bullets. Thin dividers between rows by default.' },
    { part: 'Media', description: 'Optional, at the start: an Avatar, an icon, a thumbnail. Centred against the text.' },
    {
      part: 'Title and description',
      description:
        'The title is primary text, semibold. With href or onActivate it becomes the row’s one link or button, stretched over the row and underlined on hover. The description is secondary text, 14px (pixels).',
    },
    { part: 'Meta', description: 'Optional, right-aligned monospaced text with tabular figures (digits all the same width, so numbers line up): a time, a price, a count.' },
    {
      part: 'Actions',
      description:
        'Optional controls at the end, layered above the stretched link, each with its own tab stop. On a narrow screen, meta and actions wrap under the text.',
    },
  ],
  props: [
    { name: 'title', type: 'ReactNode', description: 'Required. The main line, and the name screen readers give the row’s link or button.' },
    { name: 'description', type: 'ReactNode', description: 'A second line under the title, in secondary text.' },
    { name: 'media', type: 'ReactNode', description: 'Something at the start of the row: an Avatar, an icon (hidden from screen readers with aria-hidden), a thumbnail.' },
    { name: 'meta', type: 'ReactNode', description: 'Right-aligned text in the data font (mono, tabular figures): a time, a price, a count.' },
    { name: 'actions', type: 'ReactNode', description: 'Controls at the end. Each one can still be focused and clicked on its own.' },
    { name: 'bar', type: "{ value: number; max: number; color?: CategoryColor; scale?: 'linear' | 'log' }", description: 'A 2px bar along the bottom of the row (the MeterRow bar), for a value against a max. Decorative: say the value in meta too.' },
    { name: 'href', type: 'string', description: 'Makes the row one link to this address, named by the title.' },
    {
      name: 'renderLink',
      type: '(props: LinkRenderProps) => ReactNode',
      default: 'a plain <a>',
      description: 'Draws the row link when href is set. Pass your router\'s link here. It has to pass className through.',
    },
    { name: 'onActivate', type: '() => void', description: 'Makes the row one button, named by the title. Ignored when href is set.' },
    { name: 'as', type: "'li' | 'div'", default: "'li'", description: 'li inside a List. div for a row on its own.' },
    { name: 'dividers (List)', type: 'boolean', default: 'true', description: 'A thin line between rows.' },
    { name: 'className', type: 'string', description: 'Extra CSS classes, merged with the outer element\'s own classes on List or ListItem.' },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'Passed through to the ul (List) or the row element (ListItem).' },
  ],
  traits: [
    {
      id: 'as',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'element',
      values: [
        {
          id: 'li',
          description: 'A list item, so assistive tech counts it as one of the rows in the List.',
          useWhen: 'The row sits inside a List, which is the usual case.',
        },
        {
          id: 'div',
          description: 'A plain container with no list meaning, so the row can stand outside a list.',
          useWhen: 'A single row on its own, not inside a List.',
        },
      ],
    },
    {
      id: 'dividers',
      traitType: 'variant',
      kind: 'boolean',
      appliesTo: ['List'],
      description: 'A thin hairline between rows. On by default.',
      useWhen: 'Keep it on for most lists. Turn it off when the rows already have their own borders or spacing that separates them.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves focus to the row's title (a link with href, a button with onActivate), then to each of its actions, then on to the next row. A row with neither has no stop of its own; only its actions are stops." },
    { key: 'Enter', does: 'On a link row: follows the link. On a button row: runs onActivate as the key goes down, and focus stays on the title. Actions keep their own keys, and pressing one never activates the row.' },
    { key: 'Space', does: 'On a button row: runs onActivate when the key is released, and focus stays on the title. On a link row, Space scrolls the page instead, as on any link.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'A row people scan in a List, with media, a title, meta and one or two actions.' },
    {
      level: 'should-not',
      statement: 'Data people compare across columns.',
      alternatives: [
        { to: 'DataTable', note: 'people compare or sort values across columns.' },
      ],
    },
  ],
  alternatives: [
    { to: 'LogFeed', note: 'the entries are a read-only stream of recent events, each with its time.' },
  ],
  rules: [
    { id: 'rows-in-a-list', level: 'must', statement: 'Put rows in a `List`.' },
    {
      id: 'href-or-on-activate',
      level: 'must',
      statement: 'Use `href` when the row opens a page, and `onActivate` when it does something right there.',
    },
    {
      id: 'name-the-list',
      level: 'should',
      statement: 'Give the `List` an `aria-label` (a name only screen readers hear) when no heading names it.',
    },
    {
      id: 'one-or-two-actions',
      level: 'should',
      statement: 'Keep actions to one or two, and put the rest in a `DropdownMenu`.',
    },
    {
      id: 'name-repeated-actions',
      level: 'should',
      statement:
        'Name an action that repeats on every row after its row ("Sign out of Chrome on Windows"), with `aria-label` or the `IconButton` label.',
    },
    {
      id: 'no-columns',
      level: 'should-not',
      statement: 'Use it for data people compare across columns, because that is what `DataTable` is for.',
    },
    {
      id: 'no-long-description',
      level: 'should-not',
      statement: "Put long paragraphs in `description`, because people scan a row, they don't read it.",
    },
    {
      id: 'no-clickable-row',
      level: 'must-not',
      statement:
        'Make a row clickable with `onClick` on the row, because a clickable `li` is not a control: it cannot take keyboard focus, and screen readers read it as plain text.',
      example: {
        wrong: '<li onClick={open}>…<Button>Remove</Button></li>',
        right: '<ListItem title="Ilse Varga" onActivate={open} actions={<Button>Remove</Button>} />',
      },
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Focus" line: a clickable row is not reached by Tab',
        },
      ],
    },
    {
      id: 'no-wrapping-link',
      level: 'must-not',
      statement:
        'Wrap a `ListItem` in a link or a button, because a button inside a link is invalid HTML and screen readers announce the two as one merged control.',
      example: {
        wrong: '<a href="/orders/1"><ListItem title="Order shipped" actions={<Button>Archive</Button>} /></a>',
        right: '<ListItem title="Order shipped" href="/orders/1" actions={<Button>Archive</Button>} />',
      },
    },
  ],
}
