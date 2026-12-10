import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'DescriptionList',
  title: 'Description list',
  aliases: ['Key-value list', 'Definition list', 'Property list'],
  tier: 'molecules',
  slug: 'description-list',
  summary:
    'Pairs of a term and its value, all about one thing, in one to three columns. The columns drop away as the space they get narrows. It\'s a real dl (the HTML description list element): a label in a monospaced font over each value, and a thin line above each pair.',
  whenToUse: [
    { level: 'should', statement: 'The fixed fields of one record, such as serial, firmware, owner and dates.' },
    {
      level: 'should-not',
      statement: 'Many records.',
      alternatives: [
        { to: 'DataTable', note: 'there is more than one record to compare.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'One headline number.',
      alternatives: [
        { to: 'Stat', note: 'one number and how it has moved is the point.' },
      ],
    },
  ],
  anatomy: [
    { part: 'Container', description: 'A div with @container (a container query), so the columns follow the width of this box, not of the screen.' },
    { part: 'List', description: 'A dl laid out as a grid: one column, two from 28rem wide, three from 42rem (as far as columns allows). A rem is the base text size, usually 16 pixels.' },
    { part: 'Pair', description: 'A div holding one dt (the term) and one dd (its value), with a thin line above.' },
    { part: 'Term', description: 'The dt, styled as a label: monospaced, uppercase, 11px (pixels).' },
    { part: 'Description', description: 'The dd, in body text. It holds text, a Badge or a Link.' },
  ],
  props: [
    { name: 'items', type: 'readonly DescriptionListItem[]', description: 'Required. The pairs, in the order people read them.' },
    { name: 'columns', type: '1 | 2 | 3', default: '1', description: 'How many columns at full width. It drops to one when the container is narrower than 28rem.' },
    { name: 'className', type: 'string', description: 'On the container.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Forwarded to the container.' },
    { name: 'term (DescriptionListItem)', type: 'string', description: 'Required. The field name: "Serial".' },
    { name: 'description (DescriptionListItem)', type: 'ReactNode', description: 'Required. Its value.' },
  ],
  traits: [
    {
      id: 'columns',
      traitType: 'variant',
      kind: 'enum',
      description:
        'How many columns the term and value pairs flow into at full width. The count follows the container’s width, not the screen’s, and drops to one when the container is narrow.',
      values: [
        { id: '1', description: 'One pair under another in a single column, at every width.', useWhen: 'A side panel, a Sheet, or a short list of a few fields.' },
        {
          id: '2',
          description: 'Two columns once the container is wide enough, one below that.',
          useWhen: 'A detail page with a dozen or so short fields, where one column leaves the right side empty.',
        },
        {
          id: '3',
          description: 'Up to three columns in a wide container: two at medium width, one when narrow.',
          useWhen: 'A full-width summary with many short values, such as a device’s specifications.',
        },
      ],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus through any links or buttons you put in the descriptions, pair by pair in source order. The list, its terms and plain-text descriptions are never stops.' },
  ],
  rules: [
    {
      id: 'reading-order',
      level: 'should',
      statement: 'Order pairs the way someone reads the record: identity first, then state, then dates.',
    },
    {
      id: 'say-none',
      level: 'should',
      statement: 'Say "None" or "Not set" for an empty value rather than leaving the description blank.',
    },
    {
      id: 'columns-for-short-values',
      level: 'should',
      statement: 'Use two or three columns only for short values, because long text reads better in one.',
    },
    {
      id: 'no-list-of-records',
      level: 'should-not',
      statement: 'Use it for a list of records, because that is what `DataTable` is for.',
    },
    {
      id: 'no-form-fields',
      level: 'should-not',
      statement: 'Put a form field in a description, because a record people can edit is a form.',
    },
    { id: 'no-repeated-terms', level: 'should-not', statement: 'Repeat a term inside one list.' },
  ],
}
