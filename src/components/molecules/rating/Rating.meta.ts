import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Rating',
  title: 'Rating',
  aliases: ['Star rating', 'Stars'],
  tier: 'molecules',
  slug: 'rating',
  summary:
    "A score out of five, either shown or collected. The display is one image that a screen reader reads as one sentence. The input is a radio group, because picking a rating means picking one value.",
  anatomy: [
    {
      part: 'Rating',
      description: 'Has role=img and the name "4.5 out of 5", so a screen reader treats it as one picture. The stars are aria-hidden (screen readers skip them).',
    },
    {
      part: 'Star',
      description:
        'Full, half or empty. Filled ones use the signal colour; empty ones are a border.selection outline.',
    },
    {
      part: 'Value',
      description: "An optional printed number. It's aria-hidden because the name already says it.",
    },
    {
      part: 'RatingInput',
      description:
        'A radiogroup named by label, built straight on Radix RadioGroup (Radix is the library of ' +
        'unstyled, accessible building blocks this system uses) instead of the Radio atom. Radio ' +
        'draws a 20px (pixel) square box with a filled inner square to show it\'s selected, and a ' +
        'star can\'t be drawn inside a square without either cropping it or leaving the box empty ' +
        'around it.',
    },
    { part: 'Star option', description: 'A 28px radio named "3 stars".' },
  ],
  props: [
    { name: 'value (Rating)', type: 'number', description: 'From 0 up to max, rounded to the nearest half for both the drawing and what screen readers say.' },
    { name: 'max (Rating)', type: 'number', default: '5', description: 'Number of stars.' },
    { name: 'label (Rating)', type: 'string', description: 'What is being rated, read out as "<label> rated 4.5 out of 5".' },
    { name: 'showValue (Rating)', type: 'boolean', default: 'false', description: 'Prints the rounded value beside the stars, aria-hidden.' },
    { name: 'size (Rating)', type: "'sm' | 'md'", default: "'md'", description: 'Star size.' },
    { name: 'className (Rating)', type: 'string', description: 'Combined with the root classes. Where Tailwind utility classes clash, the later one wins.' },
    { name: 'ref (Rating)', type: 'Ref<HTMLSpanElement>', description: 'Passed through to the root span.' },
    { name: 'label (RatingInput)', type: 'string', description: 'Required. The radiogroup\'s name, for example "Rate the Prism holo sight".' },
    { name: 'value (RatingInput)', type: 'number', description: 'The selected value, when your page holds it (controlled).' },
    { name: 'defaultValue (RatingInput)', type: 'number', description: 'Starting value when the component holds it itself (uncontrolled).' },
    { name: 'onValueChange (RatingInput)', type: '(value: number) => void', description: 'Fires when a star is picked by click or arrow key.' },
    { name: 'max (RatingInput)', type: 'number', default: '5', description: 'Number of stars.' },
    { name: 'disabled (RatingInput)', type: 'boolean', description: 'Disables every star.' },
    { name: 'className (RatingInput)', type: 'string', description: 'Combined with the root classes.' },
    { name: 'ref (RatingInput)', type: 'Ref<HTMLDivElement>', description: 'Passed through to the Radix radiogroup root. It\'s built straight on that, not on the Radio atom: see the anatomy row above.' },
  ],
  traits: [
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description: 'How big the stars of the display are. RatingInput has one size.',
      values: [
        {
          id: 'md',
          description: '20px stars, the same as the stars in RatingInput.',
          useWhen: 'The rating stands on its own, like on a product page or in a review.',
        },
        {
          id: 'sm',
          description: '14px stars, a smaller footprint that sits on one line with body text.',
          useWhen: 'Beside a price or a product name, where 20px stars would outweigh the text.',
        },
      ],
    },
    {
      id: 'showValue',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Prints the rounded number beside the stars in small mono text. Screen readers skip it, since the name already says it.',
      useWhen: 'People compare scores across items, where a number reads faster than counting half stars.',
    },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      appliesTo: ['RatingInput'],
      description: 'Turned off: no star can be picked, and assistive tech says the group is unavailable. Say why in text nearby.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'On RatingInput, moves into the stars as one stop, landing on the chosen star, or on the first star when none is chosen; the next Tab leaves the group. A disabled RatingInput is skipped. The read-only Rating is never a stop.' },
    { key: 'Shift+Tab', does: 'Leaves the stars in one step, back to the control before them, from whichever star has focus.' },
    { key: 'ArrowLeft', does: 'Moves focus one star down and chooses it, so the rating drops by one. From the first star it wraps to the last.' },
    { key: 'ArrowRight', does: 'Moves focus one star up and chooses it, so the rating rises by one. From the last star it wraps to the first.' },
    { key: 'ArrowUp', does: 'The same as ArrowLeft: focus moves one star down and chooses it, wrapping from the first star to the last.' },
    { key: 'ArrowDown', does: 'The same as ArrowRight: focus moves one star up and chooses it, wrapping from the last star to the first.' },
    { key: 'Home', does: 'Moves focus to the first star without choosing it; press Space to choose it.' },
    { key: 'End', does: 'Moves focus to the last star without choosing it; press Space to choose it.' },
    { key: 'Space', does: 'Chooses the star that has focus, setting the rating to its number. Focus stays on it.' },
    { key: 'Enter', does: 'Does nothing on a star, as in any radio group: choose with Space or the arrow keys.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'Showing or collecting a score out of five, such as a product review.' },
    { level: 'should-not', statement: 'Anything that is not a rating, such as a difficulty grade.' },
  ],
  rules: [
    {
      id: 'name-what-is-rated',
      level: 'must',
      statement: "Name what is rated in the display's `label` when the surrounding page doesn't.",
    },
    {
      id: 'show-review-count',
      level: 'should',
      statement: 'Show the number of reviews next to the stars: "4.5 (212)".',
    },
    {
      id: 'input-label-is-the-action',
      level: 'should',
      statement: 'Label an input with the action: "Rate the Prism holo sight".',
    },
    {
      id: 'no-more-than-five-stars',
      level: 'should-not',
      statement: 'Use more than five stars.',
    },
    {
      id: 'no-stars-for-non-ratings',
      level: 'should-not',
      statement: "Use stars for anything that isn't a rating, such as a difficulty grade.",
    },
    {
      id: 'no-select-on-hover',
      level: 'must-not',
      statement: 'Let hovering over a star select anything.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/molecules/rating/Rating.test.tsx',
          role: 'test',
          note: '"previews on hover without filling or selecting" fails if hovering a star in `RatingInput` changes the value; a star input built by hand is not covered',
        },
      ],
    },
  ],
}
