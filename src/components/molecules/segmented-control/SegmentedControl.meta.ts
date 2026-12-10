import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'SegmentedControl',
  title: 'Segmented control',
  aliases: ['Segmented button'],
  tier: 'molecules',
  slug: 'segmented-control',
  summary:
    "Two to five options in one framed row, with one selected. It changes what's on screen in place. Under the hood it's a radio group: Tab stops on it once, the arrow keys move and select, and the selected option takes the neutral selected look: a selected surface, primary text and a 2px signal underline.",
  whenToUse: [
    {
      level: 'should',
      statement: 'Switching the view of the same content in place, such as Board or Table, or 24 h or 7 d.',
    },
    {
      level: 'should-not',
      statement: 'Panels of different content.',
      alternatives: [
        { to: 'Tabs', note: 'each option shows different content, not another view of the same.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A choice in a form.',
      alternatives: [
        { to: 'Radio', note: 'the choice is an answer the form saves.' },
      ],
    },
  ],
  anatomy: [
    { part: 'Group', description: "A radiogroup named by label, framed with the control hairline. It scrolls sideways if it's too wide." },
    { part: 'Option', description: 'A radio with a monospace label and an optional icon, the same height as a Button at sm or md.' },
    { part: 'Selected option', description: 'The neutral selected surface with primary text in semibold, and a 2px signal underline. Its focus ring is the default one.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. Names the group: "View", "Range".' },
    { name: 'options', type: 'readonly SegmentedControlOption[]', description: 'Required. Two to five.' },
    { name: 'value', type: 'string', description: 'Required. The selected option.' },
    { name: 'onValueChange', type: '(value: string) => void', description: 'Required. Called with the new value.' },
    { name: 'size', type: "'sm' | 'md'", default: "'md'", description: "The same height as Button's sm or md." },
    { name: 'className', type: 'string', description: 'Added to the group.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the group.' },
    { name: 'value (SegmentedControlOption)', type: 'string', description: 'Required. What onValueChange receives.' },
    { name: 'label (SegmentedControlOption)', type: 'string', description: 'Required. Always shown.' },
    { name: 'icon (SegmentedControlOption)', type: 'ReactNode', description: 'A lucide icon before the label, aria-hidden so screen readers skip it.' },
  ],
  traits: [
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description:
        'The option height, Button’s sm or md, so the control sits level with the buttons beside it. The labels are 12px uppercase mono at both sizes.',
      values: [
        {
          id: 'md',
          description: '40px tall options with 16px icons: the everyday height.',
          useWhen: 'Most places, beside md buttons or on its own above the content it switches.',
        },
        {
          id: 'sm',
          description: '32px tall options with 14px icons and tighter padding: the compact height.',
          useWhen: 'A busy toolbar or filter bar, beside sm buttons.',
        },
      ],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves into the group as one stop, landing on the selected option; the next Tab leaves the group. The other options are reached with the arrow keys.' },
    { key: 'Shift+Tab', does: 'Leaves the group in one step, back to the control before it, from whichever option has focus.' },
    { key: 'ArrowLeft', does: 'Moves focus to the previous option and selects it in the same keypress, so onValueChange runs. From the first option it wraps to the last.' },
    { key: 'ArrowRight', does: 'Moves focus to the next option and selects it in the same keypress, so onValueChange runs. From the last option it wraps to the first.' },
    { key: 'ArrowUp', does: 'The same as ArrowLeft: focus moves to the previous option and selects it, wrapping from the first to the last.' },
    { key: 'ArrowDown', does: 'The same as ArrowRight: focus moves to the next option and selects it, wrapping from the last to the first.' },
    { key: 'Home', does: 'Moves focus to the first option without selecting it; press Space to select it.' },
    { key: 'End', does: 'Moves focus to the last option without selecting it; press Space to select it.' },
    { key: 'Space', does: "Selects the option that has focus, if it isn't selected already. Focus stays on it." },
    { key: 'Enter', does: 'Does nothing on an option, as in any radio group: select with Space or the arrow keys.' },
  ],
  rules: [
    {
      id: 'instant-undoable-changes',
      level: 'should',
      statement:
        'Use it where the change happens straight away and can be undone, such as the view, a time range or a unit.',
    },
    {
      id: 'short-labels',
      level: 'should',
      statement: 'Keep labels to a word or two, because they are set in uppercase monospace.',
    },
    {
      id: 'match-button-size',
      level: 'should',
      statement: 'Match the `size` to the buttons beside it, `sm` in a busy toolbar and `md` otherwise.',
    },
    {
      id: 'no-content-panels',
      level: 'should-not',
      statement:
        'Use it for panels of different content, because that is `Tabs`, which links each tab to its panel.',
    },
    {
      id: 'no-form-choices',
      level: 'should-not',
      statement:
        'Use it for a choice that is sent with a form, because that is a `RadioGroup` inside the form.',
    },
    {
      id: 'no-icon-only-options',
      level: 'must-not',
      statement: "Drop an option's label, because every option keeps its words, even with an icon.",
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/molecules/segmented-control/SegmentedControl.tsx',
          note: 'TypeScript rejects an option with no `label`; an empty string still compiles',
        },
      ],
    },
  ],
}
