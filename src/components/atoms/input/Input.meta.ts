import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Input',
  title: 'Input',
  aliases: ['Text field', 'Text input'],
  tier: 'atoms',
  slug: 'input',
  summary:
    "A single-line text field. It doesn't label itself. The label, help text, error text and the wiring between them are FormField's job. On its own, Input handles the box, its states and the focus ring (the outline that shows which element the keyboard is on). It also has three optional extras inside its right edge: a password reveal, a character counter and a clear button.",
  requires: [
    'A <FormField> around it. On its own the control has no label. FormField adds the label, the help text and the error, and connects their ids.',
  ],
  anatomy: [
    {
      part: 'Input',
      description: "40px (pixels) tall by default. The height comes from the control token, not a hand-picked number.",
    },
    {
      part: 'Border',
      description:
        "border.control at rest, text.muted on hover and hostile.text when invalid. A control's edge tells you something, it isn't decoration, so it doesn't use a hairline token.",
    },
    {
      part: 'Focus ring',
      description: "Drawn on the input itself. Form controls aren't bevelled (given a cut corner), so nothing clips it.",
    },
    {
      part: 'Adornments',
      description:
        "Optional extras inside the right edge, in this order: the AI mark or its revert button, the count in mono (a fixed-width typeface), the clear button and the reveal toggle. Turning on any of them wraps the input in a relative box (wrapperClassName styles it) and sizes the right padding to fit them, so text never runs underneath. With none on, the input is bare, with no wrapper.",
    },
    {
      part: 'Placeholder',
      description:
        "text.placeholder, with contrast measured against the control fill it sits on, not the page. It's never a stand-in for a label.",
    },
  ],
  props: [
    {
      name: 'inputSize',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: "Called inputSize because size is already a real HTML attribute on input.",
    },
    {
      name: 'invalid',
      type: 'boolean',
      default: 'false',
      description:
        "Sets aria-invalid (an ARIA attribute, from Accessible Rich Internet Applications, that tells screen readers the field has an error) and shows the invalid border. It doesn't show any error text.",
    },
    { name: 'size', type: 'number', description: "The browser's own attribute, still available." },
    {
      name: 'revealable',
      type: 'boolean',
      default: 'false',
      description:
        "On type=\"password\", adds a Show password toggle with aria-pressed. The name stays the same, and the pressed state says whether the password is showing. It goes back to hidden when the form submits. Other types ignore it.",
    },
    {
      name: 'showCount',
      type: 'boolean',
      default: 'false',
      description:
        "Works with maxLength. It shows 12/80 in mono inside the field and adds it to aria-describedby, the attribute that links extra description to a field. It's merged with any describedby you pass in, which is how FormField keeps its help and error text. It only announces the characters left near the limit (the last tenth, and at least the last three), through a polite live region, an area screen readers read out without interrupting.",
    },
    {
      name: 'clearable',
      type: 'boolean',
      default: 'false',
      description:
        "Shows a clear button while the field has a value (never when it's disabled or read-only). Clearing fires onChange with an empty value, so a controlled field clears through its own handler. Then it calls onClear, then puts focus back in the input.",
    },
    { name: 'onClear', type: '() => void', description: 'Called after the clear button empties the field.' },
    {
      name: 'clearLabel',
      type: 'string',
      default: "'Clear'",
      description: "The clear button’s name. If the page has more than one, say what it clears: ‘Clear call sign’.",
    },
    {
      name: 'aiValue',
      type: 'string',
      description:
        "The value an AI proposed. While the field holds exactly this value it shows the AI-filled state: an ai.border edge, a faint ai.wash tint and a sparkle mark that describes the field as Filled by AI. Once the person changes it, the field looks normal again and a Revert to suggestion button puts the value back through onChange (no button on a disabled or read-only field). An invalid field keeps its invalid border.",
    },
    {
      name: 'wrapperClassName',
      type: 'string',
      description:
        "Classes for the wrapper a field with extras renders. Put width classes here when an extra is on. It does nothing on a bare input.",
    },
    {
      name: 'className',
      type: 'string',
      description:
        'Merged with the input’s classes. If two clash, the later Tailwind utility wins (Tailwind is the CSS framework this system styles with).',
    },
    { name: 'ref', type: 'Ref<HTMLInputElement>', description: 'Passed through to the input element.' },
    {
      name: '...rest',
      type: "Omit<InputHTMLAttributes<HTMLInputElement>, 'aria-invalid' | 'size'>",
      description:
        "Every native input prop except aria-invalid, spread onto the element. aria-invalid is removed from the type, so you can't pass it, instead of being quietly overwritten while the page runs. invalid is the only thing that sets both the attribute and the border. If a caller could set one directly, what you see and what screen readers hear could drift apart. size is declared again above as the native number attribute, because inputSize controls the variant.",
    },
  ],
  traits: [
    {
      id: 'inputSize',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'control-size',
      description: 'The field height and text step, shared with Button and Select so a row of controls lines up.',
      values: ['md', 'sm', 'lg'],
    },
    {
      id: 'revealable',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'On type="password", adds a Show password toggle inside the field, with aria-pressed saying whether the password is showing. It hides again when the form submits. Other types ignore it.',
      useWhen: 'A password field where people need to check what they typed, like sign-up or a password change.',
    },
    {
      id: 'showCount',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'With maxLength, shows a 12/80 counter in mono inside the field and links it through aria-describedby. Screen readers hear the characters left only near the limit.',
      useWhen: 'The field has a length limit people are likely to reach, like a title or a short bio.',
    },
    {
      id: 'clearable',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'Adds a clear button inside the field while it has a value, never when disabled or read-only. It empties the field through onChange, calls onClear and returns focus to the input.',
      useWhen: 'A search or filter field that people empty often to start again.',
    },
    {
      id: 'invalid',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'invalid',
      description: 'The value has a problem: sets aria-invalid and shows the invalid border, with no error text of its own. FormField sets it from its error.',
    },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
    },
    {
      id: 'readOnly',
      traitType: 'state',
      kind: 'boolean',
      description: 'The value can be read, selected and copied but not changed: the text turns secondary and the clear button does not appear.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus into the field, then to its buttons in the order they sit: Revert to suggestion (once you change an AI-filled value), Clear (while there is a value), then Show password. The count and the AI mark are not stops. A disabled field is skipped with its Show password button; a read-only one is still a stop but shows no Clear or Revert button.' },
    { key: 'Enter', does: 'In the field, the Input adds nothing: in a form the browser may submit it, as from any text field. On a button it presses that button as the key goes down: Clear empties the field and puts focus back in it, Revert to suggestion puts the AI value back and puts focus back in the field, and Show password shows or hides the password with focus staying on the toggle.' },
    { key: 'Space', does: 'In the field, types a space. On a button it presses that button when the key is released, with the same result as Enter: Clear and Revert to suggestion put focus back in the field, and focus stays on the Show password toggle.' },
    { key: 'Escape', does: 'The Input adds nothing on Escape, even with clearable, and focus stays in the field. Clearing on Escape is search behaviour, and it lives in the Search molecule.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'One line of text in a form, such as a name, an email or an amount, inside a FormField.',
    },
    { level: 'should', statement: 'A number with a unit, such as a duration in minutes.' },
    {
      level: 'should-not',
      statement: 'Text that runs over several lines, such as a description.',
      alternatives: [
        { to: 'Textarea', note: 'the answer can run longer than one line.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Searching the content of the page.',
      alternatives: [
        { to: 'Search', note: 'typing finds results on this page, inside a search landmark.' },
      ],
    },
  ],
  alternatives: [
    { to: 'AiLabel', note: 'the AI wrote a block of text or a value that is not in a form field.' },
    { to: 'TimeField', note: 'the value is a time of day, such as a pickup slot.' },
    { to: 'QuantityStepper', note: 'the value is a whole number between real limits, such as a quantity in a cart.' },
    { to: 'Slider', note: 'the rough position on a range matters more than the exact value.' },
  ],
  rules: [
    {
      id: 'label-it',
      level: 'must',
      statement: 'Label every input through `FormField` or a `<label htmlFor>`.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Forms" line; `division-ds check` does not flag an unlabelled `Input`',
        },
      ],
    },
    {
      id: 'invalid-with-error-text',
      level: 'must',
      statement:
        'Pair `invalid` with visible error text that the input points to through `aria-describedby`, so it always says what is wrong.',
    },
    {
      id: 'type-and-autocomplete',
      level: 'should',
      statement:
        'Set the right `type` and `autocomplete`, because they do more for usability than any styling here.',
    },
    {
      id: 'size-to-input',
      level: 'should',
      statement: 'Size the field to the expected input, so a four-digit code does not get a full-width box.',
    },
    {
      id: 'show-count',
      level: 'should',
      statement:
        'Use `showCount` with `maxLength` instead of building a counter next to the field, so you get the describedby wiring and the near-limit announcement for free.',
    },
    {
      id: 'no-clearable-search',
      level: 'should-not',
      statement:
        'Add `clearable` to a search field, because search already has its own clear button and the Escape key.',
    },
    {
      id: 'no-own-reveal-button',
      level: 'should-not',
      statement:
        'Build your own show-password button next to a `revealable` field, because you end up with two.',
    },
    {
      id: 'no-ai-value-on-own-input',
      level: 'should-not',
      statement:
        'Set `aiValue` on a field the person filled in themselves, because the AI look says the machine wrote it.',
    },
    {
      id: 'no-wrapping-label',
      level: 'must-not',
      statement:
        "Wrap a `<label>` around a field with extras, because a wrapping label pulls the clear and reveal buttons into the field's name.",
    },
    {
      id: 'no-placeholder-label',
      level: 'must-not',
      statement: 'Use the placeholder as the label, because it disappears the moment someone types.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Forms" line: an input labelled only by its placeholder is not inside a `FormField`',
        },
      ],
    },
    {
      id: 'no-bevel',
      level: 'must-not',
      statement:
        'Bevel an input, because a cut corner on a 40px box looks like damage and clips the focus ring.',
    },
    {
      id: 'no-disabled-for-read-only',
      level: 'must-not',
      statement: 'Disable a field to make it read-only, because `readOnly` keeps it focusable and copyable.',
    },
  ],
}
