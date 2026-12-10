import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Tag',
  title: 'Tag',
  aliases: ['Filter chip', 'Removable chip'],
  tier: 'atoms',
  slug: 'tag',
  summary:
    "A removable chip for filters and selections. Its dismiss button is named after the thing it removes, so a row of them doesn't sound like six identical 'Remove' buttons to a screen reader.",
  anatomy: [
    { part: 'Chip', description: "28px (pixels) tall. The cut corner, the border.hairline-strong edge and the sunken fill sit on a backing layer, not on the chip itself. That layer is aria-hidden, a setting that hides it from screen readers." },
    {
      part: 'Text',
      description: "Required, and a plain string, because the dismiss name is built from it.",
    },
    {
      part: 'Dismiss button',
      description:
        "A ghost IconButton at 24×24. That's the minimum target size in WCAG 2.2 (the Web Content Accessibility Guidelines, the public rulebook for making websites usable by people with disabilities). It only appears when onDismiss is given.",
    },
  ],
  props: [
    { name: 'children', type: 'string', description: 'The tag text. Required.' },
    {
      name: 'onDismiss',
      type: '() => void',
      description:
        "Adds the dismiss button. It runs once the tag has faded out, not on the click. Remove the tag from your list here, and the tags after it slide into its place (M7, a motion token). With reduced motion turned on, it runs at once.",
    },
    {
      name: 'dismissLabel',
      type: '(text: string) => string',
      default: 't => `Remove ${t}`',
      description: "Replaces the built dismiss name, for example with another verb or another language.",
    },
    { name: 'className', type: 'string', description: "Merged with the component's classes. Later Tailwind utilities (the small styling classes this system uses) win." },
    { name: 'ref', type: 'Ref<HTMLSpanElement>', description: 'Forwarded to the span element.' },
    { name: '...rest', type: "Omit<HTMLAttributes<HTMLSpanElement>, 'children'>", description: 'Every native span attribute except children, spread onto the root span.' },
  ],
  traits: [],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the dismiss button, the tag’s only stop, when onDismiss is given. Without it the tag is plain text and not a stop.' },
    { key: 'Enter', does: 'Presses the dismiss button as the key goes down: the tag fades out, then onDismiss runs. The Tag does not move focus itself, so onDismiss has to put it on the next tag, or on the container when the row is empty; otherwise focus falls to the page body.' },
    { key: 'Space', does: 'Presses the dismiss button when the key is released, with the same result as Enter: the tag fades out, onDismiss runs, and onDismiss has to move focus to the next tag or the container.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'A removable chip, such as an active filter or a selected value.' },
    {
      level: 'should-not',
      statement: 'A status.',
      alternatives: [
        { to: 'Badge', note: 'the chip shows a state and cannot be removed.' },
      ],
    },
  ],
  alternatives: [
    { to: 'StatusChip', note: 'the chip is one short state word in a dense row and cannot be removed.' },
  ],
  rules: [
    {
      id: 'focus-after-dismiss',
      level: 'must',
      statement:
        'Move focus somewhere sensible after a dismissal, to the next tag or to the container if the row is now empty.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Focus" line (a button that removes its own item moves focus to the next one)',
        },
      ],
    },
    {
      id: 'short-text',
      level: 'should',
      statement: 'Keep the text short enough to read as a chip.',
    },
    {
      id: 'dismiss-label-verb',
      level: 'should',
      statement: 'Override `dismissLabel` when ‘Remove’ is the wrong verb, for example ‘Clear filter’.',
    },
    {
      id: 'no-clickable-chip',
      level: 'should-not',
      statement:
        'Make the whole chip clickable as well as its dismiss button, because two targets in one chip leave people guessing.',
    },
    {
      id: 'no-tag-for-status',
      level: 'should-not',
      statement: 'Use a `Tag` for a status, which is a `Badge`.',
    },
    {
      id: 'no-small-dismiss',
      level: 'must-not',
      statement: 'Shrink the dismiss button below 24×24 pixels.',
    },
    {
      id: 'no-bevel-on-chip',
      level: 'must-not',
      statement:
        "Move the bevel from the backing layer onto the chip, because `clip-path` on the chip would clip the dismiss button's focus ring off the corner it sits in.",
    },
  ],
}
