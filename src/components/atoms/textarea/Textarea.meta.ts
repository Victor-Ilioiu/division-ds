import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Textarea',
  title: 'Textarea',
  aliases: ['Multiline text field'],
  tier: 'atoms',
  slug: 'textarea',
  summary:
    "A text box for several lines. It has the same chrome (border, fill and states) as Input, resizes vertically and shows four rows by default. Like Input, it doesn't label itself.",
  requires: [
    "A <FormField> around it. On its own the control has no label. FormField supplies the label, the help text and the error, and links up their ids.",
  ],
  anatomy: [
    { part: 'Textarea', description: "Four rows, never shorter than 88px (pixels), vertical resize only." },
    { part: 'Border', description: 'The same three states as Input.' },
    { part: 'Focus ring', description: "The outline that shows keyboard focus. It sits on the control itself." },
  ],
  props: [
    { name: 'invalid', type: 'boolean', default: 'false', description: "Sets aria-invalid and the invalid border. aria-invalid is an ARIA (Accessible Rich Internet Applications) attribute that tells screen readers the value has a problem. It doesn't render error text." },
    { name: 'rows', type: 'number', default: '4', description: "The browser's own rows attribute. Size it to the answer you expect." },
    {
      name: 'aiValue',
      type: 'string',
      description:
        "The value an AI proposed, with the same contract as Input. The mark and the revert button sit in the top right corner. While the field holds exactly this value it shows the AI-filled state: an ai.border edge, a faint ai.wash tint and a sparkle mark that describes the field as Filled by AI. Once the person changes it, the field looks normal again and a Revert to suggestion button puts the value back through onChange (no button on a disabled or read-only field). An invalid field keeps its invalid border.",
    },
    { name: 'className', type: 'string', description: "Merged with the control's classes. Later Tailwind utilities (the small styling classes this system uses) win." },
    { name: 'ref', type: 'Ref<HTMLTextAreaElement>', description: 'Forwarded to the textarea element.' },
    {
      name: '...rest',
      type: "Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'aria-invalid'>",
      description:
        "Every native textarea prop except aria-invalid, spread onto the element. aria-invalid is removed from the type instead of being quietly overridden at runtime. invalid is the only source of both the attribute and the border, so letting a caller set one directly would let what people see and what screen readers hear drift apart.",
    },
  ],
  traits: [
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
      description: 'The text can be read, selected and copied but not changed: it turns secondary, and a value the assistant filled (aiValue) shows no revert button.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus into the text area, and the next Tab leaves it: Tab never types a tab character here. With aiValue, once you change the AI text, the Revert to suggestion button is the next stop. A disabled text area is skipped.' },
    { key: 'Enter', does: 'In the text area, starts a new line and never submits the form. On the Revert to suggestion button, puts the AI text back as the key goes down and returns focus to the text area.' },
    { key: 'Space', does: 'In the text area, types a space. On the Revert to suggestion button, puts the AI text back when the key is released and returns focus to the text area.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'Free text over several lines, such as a description or a note, inside a FormField.',
    },
    {
      level: 'should-not',
      statement: 'A single line, such as a name.',
      alternatives: [
        { to: 'Input', note: 'the answer fits on one line.' },
      ],
    },
  ],
  alternatives: [
    { to: 'PromptInput', note: 'the text is a message to the assistant, under a ChatThread.' },
  ],
  rules: [
    {
      id: 'counter-as-described-text',
      level: 'must',
      statement: 'Show a character counter as text the field points to with `aria-describedby`, not as a colour change.',
    },
    {
      id: 'rows-fit-the-answer',
      level: 'should',
      statement: 'Size `rows` to the answer you expect.',
    },
    {
      id: 'keep-vertical-resize',
      level: 'should',
      statement: "Leave vertical resize on, because taking it away doesn't help anyone.",
    },
    {
      id: 'no-horizontal-resize',
      level: 'should-not',
      statement: 'Allow horizontal resize, because it breaks the layout around it.',
    },
    {
      id: 'no-input-variants',
      level: 'should-not',
      statement:
        'Reach for `inputVariants` here, because the shared heights are wrong for a box with several lines and the small duplication is on purpose.',
    },
    {
      id: 'no-bevel',
      level: 'must-not',
      statement:
        'Bevel it, because the cut would land exactly where the resize grip is and `clip-path` would take the focus ring with it.',
    },
    {
      id: 'no-enter-trap',
      level: 'must-not',
      statement: "Trap `Enter` to submit unless there's another way to add a line.",
    },
  ],
}
