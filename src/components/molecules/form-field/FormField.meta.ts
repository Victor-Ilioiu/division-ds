import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'FormField',
  title: 'FormField',
  aliases: ['Field', 'Form control'],
  tier: 'molecules',
  slug: 'form-field',
  summary:
    'The label, help text and error text for one form control. They\'re connected so a screen reader reads all three, in that order, when the control gets focus. The atoms (the smallest components) never label themselves. This is where it happens.',
  anatomy: [
    {
      part: 'Label',
      description: "A real label element that points at the control's id. Monospaced, 11px (pixels), uppercase.",
    },
    {
      part: 'Required mark',
      description:
        'A signal-orange asterisk that screen readers skip (aria-hidden). Assistive technology, such as screen readers, announces the built-in HTML required attribute instead.',
    },
    {
      part: 'Control',
      description: 'The single child, copied with id, aria-describedby, invalid and required added. aria-describedby is an ARIA (Accessible Rich Internet Applications) attribute that links the control to its help and error text.',
    },
    { part: 'Help', description: 'Optional. Read out first.' },
    {
      part: 'Error',
      description:
        'Optional. Read out after the help, with an icon so the error isn\'t shown by colour alone. It isn\'t a live region, so it isn\'t announced the moment it appears.',
    },
  ],
  props: [
    { name: 'label', type: 'string', description: 'The field label. Required.' },
    { name: 'help', type: 'string', description: 'Instruction text, read out before any error.' },
    {
      name: 'error',
      type: 'string',
      description: 'Sets invalid on the control and adds the error line.',
    },
    {
      name: 'required',
      type: 'boolean',
      default: 'false',
      description: 'Adds the asterisk (hidden from screen readers) and the built-in required attribute on the control. That attribute is what assistive technology actually announces.',
    },
    {
      name: 'children',
      type: 'ReactElement',
      description:
        'Exactly one control: Input, Textarea, Select, MultiSelect, QuantityStepper, DatePicker, DateRangePicker or TimeField. The controls that name themselves (all but Input and Textarea) take the FormField label, so leave their own label out. An id you give the control is kept (point an ErrorSummary entry at it); without one, FormField makes one up.',
    },
    { name: 'className', type: 'string', description: 'Extra CSS classes, merged with the outer element\'s own. When two Tailwind classes clash, the later one wins.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the outer element.' },
    {
      name: 'errors (ErrorSummary)',
      type: '{ fieldId: string; message: string }[]',
      description: 'What stopped the form from submitting, in the order of the fields. Each entry links to its field and moves focus there. An empty list shows nothing.',
    },
    {
      name: 'title (ErrorSummary)',
      type: 'string',
      default: "'There is a problem'",
      description: 'The heading. It\'s what a screen reader reads first when the form moves focus to the summary.',
    },
    {
      name: 'headingLevel (ErrorSummary)',
      type: '2 | 3 | 4',
      default: '2',
      description: 'The heading level, so the summary fits the outline of headings on its page.',
    },
    { name: 'className (ErrorSummary)', type: 'string', description: 'Extra CSS classes, merged with the outer element\'s own. When two Tailwind classes clash, the later one wins.' },
    {
      name: 'ref (ErrorSummary)',
      type: 'Ref<HTMLDivElement>',
      description: 'The summary itself. A form moves focus to it after a submit that failed.',
    },
  ],
  traits: [
    {
      id: 'required',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'required',
      description:
        'The form can not be sent without a value: adds an asterisk after the label, hidden from screen readers, and passes required to the control, which is what assistive tech announces.',
    },
    {
      id: 'headingLevel',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      appliesTo: ['ErrorSummary'],
      description: 'Which heading element the error summary’s title renders, so it fits the page’s outline. The look stays the same.',
      values: ['2', '3', '4'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the control, which then has the label, help and error read with it; FormField adds no stops of its own. In an ErrorSummary, Tab moves through the error links in order; the summary box is not a stop, though a form can move focus to it after a submit that failed.' },
    { key: 'Enter', does: 'On an ErrorSummary link: moves focus to that field and scrolls it to the middle of the screen, without changing the URL. FormField itself does nothing with Enter; the control keeps its own keys.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'The label, help and error for an Input, Textarea, Select, MultiSelect or QuantityStepper.',
    },
    { level: 'should-not', statement: 'Search or RatingInput, which name themselves.' },
    {
      level: 'should-not',
      statement: 'A Switch, a Checkbox or a Radio, which take an `id` and a `<label htmlFor>` instead.',
    },
  ],
  rules: [
    {
      id: 'id-for-pointers',
      level: 'must',
      statement:
        "Pass an `id` to the control when something else has to point at it (an `ErrorSummary` entry, a link), because `FormField` keeps an id you give it and only makes one up when you don't.",
    },
    { sameAs: 'formfield-wraps-controls', level: 'must' },
    {
      id: 'short-help',
      level: 'should',
      statement: 'Keep help text to the one thing people get wrong.',
    },
    {
      id: 'error-says-next-step',
      level: 'should',
      statement: "Write the error as what to do next: 'Use four to eight letters', not 'Invalid'.",
    },
    {
      id: 'validate-on-blur',
      level: 'should',
      statement:
        'Check the value when someone leaves the field (on blur) or submits, not on every keystroke.',
    },
    {
      id: 'no-wrap-search-or-rating',
      level: 'should-not',
      statement:
        'Wrap `Search` or `RatingInput`, because each is named by its own label and takes no help or error text.',
    },
    {
      id: 'no-hide-help-on-error',
      level: 'should-not',
      statement:
        "Hide the help text when an error appears, because that's when people need the instruction most.",
    },
    {
      id: 'no-error-on-raised-panel',
      level: 'should-not',
      statement: 'Show a field error on a raised panel, because field errors sit on `surface.base`.',
    },
    {
      id: 'no-placeholder-as-label',
      level: 'must-not',
      statement: 'Use placeholder text as the label, because it disappears the moment someone types.',
      checks: [
        {
          kind: 'programmatic',
          href: 'scripts/lib/props-validator.mjs',
          role: 'lint-rule',
          note: '`missing-label` in `division-ds check` and `validate_code`: a Select, MultiSelect, QuantityStepper or date or time field with no `label` and no FormField, placeholder or not; an Input or a Textarea is not caught',
        },
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Forms" line, for an Input or a Textarea outside a FormField, whose `label` is required',
        },
      ],
    },
  ],
}
