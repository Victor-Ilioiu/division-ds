import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Search',
  title: 'Search',
  aliases: ['Search field', 'Search bar', 'Search input'],
  tier: 'molecules',
  slug: 'search',
  summary:
    "A search field inside a search landmark (a region of the page that screen readers can jump straight to). Enter submits, Escape clears, and a one-key shortcut can move focus to it from anywhere on the page.",
  anatomy: [
    {
      part: 'Landmark',
      description:
        'A form with role=search, named by label, so people using a screen reader can jump to it.',
    },
    { part: 'Icon', description: "Decoration only. It's aria-hidden, so screen readers skip it." },
    {
      part: 'Field',
      description:
        "An Input of type search. The browser's own clear button is hidden, because you can't reach it with the keyboard.",
    },
    {
      part: 'Clear button',
      description: "Only shows while there's text. It puts focus back in the field.",
    },
    {
      part: 'Shortcut hint',
      description:
        "A Kbd (the keyboard-key badge), aria-hidden, and only shown while the field is empty. Screen readers get the shortcut from aria-keyshortcuts on the field instead.",
    },
  ],
  props: [
    {
      name: 'label',
      type: 'string',
      description: "Required. The name screen readers use for the field, and for the search landmark.",
    },
    { name: 'value', type: 'string', description: 'The value, when your page holds it (controlled).' },
    { name: 'defaultValue', type: 'string', default: "''", description: 'Starting value when the component holds it itself (uncontrolled).' },
    {
      name: 'onValueChange',
      type: '(value: string) => void',
      description: 'Called whenever the value changes, clearing included.',
    },
    {
      name: 'onSearch',
      type: '(query: string) => void',
      description: "Called on Enter with the value, spaces trimmed from both ends. It isn't called for an empty query.",
    },
    { name: 'placeholder', type: 'string', default: "'Search'", description: '' },
    {
      name: 'shortcut',
      type: 'string',
      description:
        'One printable key, for example "/". It moves focus to the field from anywhere on the page, except while someone is typing in another text field. While the field is empty, it shows as a Kbd hint.',
    },
    { name: 'inputSize', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '' },
    {
      name: 'className',
      type: 'string',
      description: 'Combined with the root classes. Where Tailwind utility classes clash, the later one wins.',
    },
    { name: 'ref', type: 'Ref<HTMLInputElement>', description: 'Passed through to the input element.' },
  ],
  traits: [
    {
      id: 'inputSize',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'control-size',
      description: 'The field height, passed to the Input inside, so the search lines up with other controls in a row.',
      values: ['md', 'sm', 'lg'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves to the search field, then to the Clear search button, which is there only while the field has text. With the field empty, the field is the one stop.' },
    { key: 'Enter', does: 'In the field, runs onSearch with the query, spaces trimmed; a blank query sends nothing. Focus stays in the field. On the Clear search button, empties the field and moves focus back into it.' },
    { key: 'Space', does: 'On the Clear search button, empties the field when the key is released and moves focus back into it. In the field it types a space.' },
    { key: 'Escape', does: 'In the field with text in it, empties the field; focus stays in the field. With the field already empty, nothing happens.' },
    { key: '/', does: 'With shortcut set to /, moves focus to the field from anywhere on the page, unless focus is in a text field, text area, select or editable text, where the key types as usual; Ctrl, Alt or Meta (Cmd on a Mac) with it does nothing here. Whichever key the shortcut prop names works the same way, and without shortcut no key does.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'Searching the content of the page that shows the results, inside a search landmark.',
    },
    {
      level: 'should-not',
      statement: 'Suggestions as the person types, or jumping to an action.',
      alternatives: [
        { to: 'CommandPalette', note: 'the person jumps to a page or an action from anywhere in the app.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Text in a form that is not a query.',
      alternatives: [
        { to: 'Input', note: 'the text is a value the form saves, not a query.' },
      ],
    },
  ],
  rules: [
    {
      id: 'non-letter-shortcut',
      level: 'must',
      statement: "Pick a shortcut that isn't a letter people type in forms; '/' is the usual one.",
    },
    {
      id: 'name-the-scope',
      level: 'should',
      statement: "Name what's being searched: 'Search the catalogue', not 'Search'.",
    },
    {
      id: 'results-on-page',
      level: 'should',
      statement: 'Keep results on the page that owns the search, not in a popup under the field.',
    },
    {
      id: 'no-type-ahead-suggestions',
      level: 'should-not',
      statement:
        "Add suggestions that appear as you type, because that's the command palette's job and it has a listbox built for it.",
    },
    {
      id: 'no-silent-live-search',
      level: 'should-not',
      statement:
        'Search on every keystroke without saying so, because results that shift while someone types are hard to follow with a screen reader.',
    },
    {
      id: 'no-unlabelled-second-landmark',
      level: 'must-not',
      statement: 'Put two search landmarks on one page without giving them different labels.',
    },
  ],
}
