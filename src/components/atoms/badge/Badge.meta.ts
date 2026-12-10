import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Badge',
  title: 'Badge',
  aliases: ['Status badge', 'Pill'],
  tier: 'atoms',
  slug: 'badge',
  summary:
    "A small chip that shows a status. It comes in six tones and two emphases, and it always carries a word. A colour on its own isn't a status anyone can read.",
  anatomy: [
    {
      part: 'Chip',
      description:
        "Set in mono (a fixed-width typeface), uppercase. That's the tertiary type role. By default it's 22px tall with 11px text (px means pixels); at size md it's 32px tall with 14px text.",
    },
    {
      part: 'Icon',
      description:
        "Optional, and placed before the text. It's aria-hidden (an ARIA attribute, from Accessible Rich Internet Applications, that hides it from screen readers) and uses the current text colour. It's 12px, or 14px at size md.",
    },
    {
      part: 'Dot',
      description: "An optional square, also aria-hidden, in the current text colour. It's 6px, or 8px at size md.",
    },
    { part: 'Label', description: "Required. The word is what makes the badge accessible." },
  ],
  props: [
    {
      name: 'tone',
      type: "'neutral' | 'signal' | 'ok' | 'warning' | 'hostile' | 'info'",
      default: "'neutral'",
      description: 'The status the badge shows. Leave it out when you pass color.',
    },
    {
      name: 'color',
      type: "'gray' | 'brown' | 'orange' | 'yellow' | 'green' | 'teal' | 'blue' | 'purple' | 'pink' | 'red'",
      description:
        "A category colour for a label people make themselves, like a project tag or a topic. It replaces tone: the types reject passing both, or passing it with severity. A category colour means 'these belong together', never good or bad. The list is exported as CATEGORY_COLORS, so an app can give each new label one at random. Works with both emphases and both sizes.",
    },
    {
      name: 'severity',
      type: '1 | 2 | 3 | 4 | 5 | 6',
      description:
        "A step on the ordered severity scale, from 1 (lowest) to 6, for a measure with more levels than the four status tones, like air quality from Good to Hazardous. The fill goes from green to maroon. It replaces tone and color: the types reject passing two. The steps are exported as SEVERITY_STEPS. The badge still needs the level's word: the step's colour is never the message on its own. Works with both emphases and both sizes.",
    },
    {
      name: 'emphasis',
      type: "'solid' | 'subtle'",
      default: "'subtle'",
      description:
        "Solid uses the invariant fill (the same in light and dark themes) with its matching ink. Subtle is the outline badge: a 1px border and text in the tone’s theme-adaptive text token, with no fill. There's no separate outline emphasis, because it would be this same look under a second name.",
    },
    {
      name: 'size',
      type: "'sm' | 'md'",
      default: "'sm'",
      description:
        "sm (small) is the chip for everyday interface: rows, cards, tables. md (medium) takes the small control height (32px) and the 14px text step. Use it for a badge next to display-size type, like a price.",
    },
    { name: 'dot', type: 'boolean', default: 'false', description: 'Adds a marker next to the text.' },
    {
      name: 'icon',
      type: 'ReactNode',
      description:
        "An icon before the text, hidden from screen readers with aria-hidden and sized to the badge. It takes the badge’s colour, so the same contrast pair that covers the text covers it too. It adds to the word. It never replaces it.",
    },
    {
      name: 'className',
      type: 'string',
      description:
        'Merged with the component classes. If two clash, the later Tailwind utility wins (Tailwind is the CSS framework this system styles with).',
    },
    { name: 'ref', type: 'Ref<HTMLSpanElement>', description: 'Passed through to the span element.' },
    {
      name: '...rest',
      type: 'HTMLAttributes<HTMLSpanElement>',
      description:
        'Any other span attribute. For example, aria-hidden on a count that a label next to it already reads out.',
    },
  ],
  traits: [
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'status-tone',
      description: 'The status the badge shows, from the six status tones. Leave it out when you pass color or severity.',
      values: ['neutral', 'signal', 'ok', 'warning', 'hostile', 'info'],
    },
    {
      id: 'emphasis',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'emphasis',
      values: ['subtle', 'solid'],
    },
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description: 'The chip height and text step.',
      values: [
        { id: 'sm', description: '22px tall with 11px uppercase mono text: the everyday chip.', useWhen: 'Rows, cards and tables.' },
        {
          id: 'md',
          description: '32px tall, the small control height, with 14px text.',
          useWhen: 'Next to display-size type, like a price or a headline figure. Never in a table row.',
        },
      ],
    },
    {
      id: 'color',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'category-color',
      description:
        'A category colour for a label someone made, in place of tone. The types reject passing it with tone or severity.',
      values: ['gray', 'brown', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink', 'red'],
    },
    {
      id: 'severity',
      traitType: 'variant',
      kind: 'enum',
      description:
        'A step on the ordered severity scale, in place of tone, for a measure with more levels than the status tones. The fill runs from green to maroon, and the badge still carries the level’s word.',
      values: [
        { id: '1', description: 'The lowest step, in green: the best level the scale has.', useWhen: 'The first level, like air quality Good.' },
        { id: '2', description: 'The second step, in yellow: one level above the best.', useWhen: 'The second level, like Moderate.' },
        { id: '3', description: 'The third step, in orange: the middle of the scale.', useWhen: 'The third level, like Unhealthy for sensitive groups.' },
        { id: '4', description: 'The fourth step, in red: past the middle of the scale.', useWhen: 'The fourth level, like Unhealthy.' },
        { id: '5', description: 'The fifth step, in dark red: one level below the worst.', useWhen: 'The fifth level, like Very unhealthy.' },
        { id: '6', description: 'The highest step, in maroon: the worst level the scale has.', useWhen: 'The sixth level, like Hazardous.' },
      ],
    },
    {
      id: 'dot',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Adds a small square marker before the text, in the badge’s colour.',
      useWhen: 'A column of badges needs a marker that scans faster than the words. Never together with an icon.',
    },
  ],
  combos: [
    {
      subject: 'color',
      level: 'must-not',
      items: ['tone', 'severity'],
      note: 'A badge carries one meaning at a time: a category `color` groups, a `tone` states a status and a `severity` places a level on a scale.',
      enforcedBy: 'types',
      example: {
        wrong: `<Badge color="blue" tone="ok">Design</Badge>`,
        right: `<Badge color="blue">Design</Badge>`,
      },
    },
    {
      subject: 'severity',
      level: 'must-not',
      items: ['tone'],
      note: 'A `severity` step replaces the status tone, so the scale’s colour and a tone’s colour never compete on one chip.',
      enforcedBy: 'types',
      example: {
        wrong: `<Badge severity={4} tone="hostile">Unhealthy</Badge>`,
        right: `<Badge severity={4}>Unhealthy</Badge>`,
      },
    },
  ],
  keyboard: { none: 'Not focusable: a status word, read in place with the row or value it sits beside.' },
  whenToUse: [
    { level: 'should', statement: 'A status shown as a word and a tone, such as an order state or a sync result.' },
    {
      level: 'should',
      statement: 'A label someone made, such as a project tag, coloured with `color` instead of `tone`.',
    },
    {
      level: 'should-not',
      statement: 'A filter or a selected value the person can remove.',
      alternatives: [
        { to: 'Tag', note: 'the chip has a remove button, such as an active filter.' },
      ],
    },
  ],
  alternatives: [
    { to: 'StatusChip', note: 'the state is one short word beside a row in a dense panel, such as NEW.' },
    { to: 'AiLabel', note: 'the label says that an AI wrote the content, not what state it is in.' },
    { to: 'StatusTracker', note: 'the history of a status over days matters, not only the status now.' },
  ],
  rules: [
    {
      id: 'word-on-every-badge',
      level: 'must',
      statement: 'Give every badge a word, even one that has a tooltip.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Status" line, for a badge that shows a status; a category badge is not on that line',
        },
      ],
    },
    {
      id: 'sparing-solid',
      level: 'should',
      statement:
        'Go easy on `emphasis="solid"`, because one solid badge in a row reads as the exception and six read as noise.',
    },
    {
      id: 'same-tone-mapping',
      level: 'should',
      statement:
        'Keep the tone mapping the same across the product, so `ok` never means ‘in progress’ on one screen and ‘done’ on another.',
    },
    {
      id: 'md-beside-figure',
      level: 'should',
      statement:
        'Use `size="md"` when the badge sits next to a headline figure, so the two read as one statement.',
    },
    {
      id: 'tone-for-status-color-for-labels',
      level: 'should',
      statement:
        'Use `tone` for a status the system knows (paid, failed, syncing) and `color` for a label a person made (Design, Q3, Home).',
    },
    {
      id: 'severity-for-scales',
      level: 'should',
      statement:
        'Use `severity` rather than the four status tones when a measure has more than four ordered levels, like air quality, so each level gets its own step and no two share a colour.',
    },
    {
      id: 'same-severity-step',
      level: 'should',
      statement: 'Use the same `severity` step for the same level on every screen.',
    },
    {
      id: 'solid-for-severity',
      level: 'should',
      statement:
        'Prefer solid for a severity scale, because the fills darken step by step in both themes so the order reads at a glance, while the subtle text steps in the dark theme are ordered by hue, not lightness.',
    },
    {
      id: 'store-label-colour',
      level: 'should',
      statement:
        'Store the colour with the label, picked from `CATEGORY_COLORS` when the label is created, so it stays the same on every screen.',
    },
    {
      id: 'no-badge-in-button',
      level: 'should-not',
      statement: 'Put a badge inside a button, because it muddies what the clickable target is.',
    },
    {
      id: 'no-hostile-for-pending',
      level: 'should-not',
      statement: 'Use `tone="hostile"` for something that is only pending.',
    },
    {
      id: 'no-category-colour-for-status',
      level: 'should-not',
      statement:
        'Use a category `color` to show a status, because a colour on its own is not a status and an error is `tone="hostile"`, so it means the same thing on every screen.',
    },
    {
      id: 'no-severity-for-status',
      level: 'should-not',
      statement:
        'Use `severity` for a status that is not on a scale, such as a failed payment, which is `tone="hostile"` and not `severity={5}`.',
    },
    {
      id: 'no-bevel',
      level: 'should-not',
      statement:
        'Bevel a badge (give it a cut corner), because at 22px a badge is chrome, the frame around content, not an object with its own footprint.',
    },
    {
      id: 'no-resize-with-classes',
      level: 'should-not',
      statement:
        'Resize a badge with height or text classes, because the two sizes are the `size` prop and a third size is a change to the system.',
    },
    {
      id: 'no-md-in-rows',
      level: 'should-not',
      statement:
        'Use `size="md"` in a table row or on a card, because it is as tall as a small button and starts to look like one.',
    },
    {
      id: 'no-icon-and-dot',
      level: 'should-not',
      statement: 'Give one badge both an `icon` and a `dot`, because two markers say the same thing twice.',
    },
    {
      id: 'no-own-icon-colour',
      level: 'must-not',
      statement:
        "Colour a badge's icon yourself, because it inherits the badge's tone and that is the pair the contrast gate (the automated colour-contrast check) measures.",
    },
  ],
}
