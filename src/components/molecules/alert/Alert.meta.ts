import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Alert',
  title: 'Alert',
  aliases: ['Banner', 'Callout', 'Notice'],
  tier: 'molecules',
  slug: 'alert',
  summary:
    "A message that sits in the page. It shows its tone three ways, as an icon, a word and a colour, so it still reads on a greyscale screen and through a screen reader.",
  anatomy: [
    {
      part: 'Container',
      description: "A raised surface with a 1px (one pixel) border in the tone's text colour on all four sides. There's no stripe down one side.",
    },
    { part: 'Icon', description: 'Shows the tone without relying on colour. Marked aria-hidden, so screen readers skip it.' },
    { part: 'Tone word', description: "'Warning:' before the title. It's hidden on screen and read out by screen readers." },
    { part: 'Title', description: 'Required.' },
    { part: 'Body', description: 'In secondary text, not in the tone colour.' },
    { part: 'Action', description: 'Optional, usually a small Button.' },
    { part: 'Dismiss', description: 'Optional. A ghost IconButton (an icon-only button with no fill).' },
    {
      part: 'Compact layout',
      description: "One line: a 16px icon, then the title and body as one sentence, then the action and dismiss button. Long text wraps onto a new line instead of being cut off.",
    },
  ],
  props: [
    { name: 'tone', type: "'info' | 'ok' | 'warning' | 'hostile'", default: "'info'", description: 'Which colour, icon and word the alert carries.' },
    { name: 'title', type: 'string', description: 'Required. Screen readers hear the tone word in front of it.' },
    { name: 'children', type: 'ReactNode', description: 'The body text.' },
    {
      name: 'live',
      type: 'boolean',
      default: 'false',
      description: "Only for an alert added after the page has loaded. It sets the role screen readers use to announce it: hostile and warning get role=alert (announced at once), info and ok get role=status (announced politely).",
    },
    { name: 'onDismiss', type: '() => void', description: "Adds the dismiss button. It runs once the alert has faded and its height has collapsed (M7), not on the click itself, so remove the alert from the page here. With reduced motion it runs straight away." },
    { name: 'dismissLabel', type: 'string', default: "'Dismiss'", description: 'The name screen readers give the dismiss button.' },
    { name: 'action', type: 'ReactNode', description: 'For example, a small Button.' },
    {
      name: 'compact',
      type: 'boolean',
      default: 'false',
      description: "One line, for a toolbar, table header or card. The body sits inside the title paragraph, so pass plain inline text, not blocks.",
    },
    { name: 'className', type: 'string', description: 'Merged onto the root.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the root DOM element.' },
    {
      name: '...rest',
      type: "Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'role'>",
      description: "You can't set role yourself: live decides it.",
    },
  ],
  traits: [
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'status-tone',
      description:
        'The status the alert carries, three ways at once: an icon, a hidden word before the title ("Warning:") and the border colour. The body text stays neutral.',
      values: ['info', 'ok', 'warning', 'hostile'],
    },
    {
      id: 'compact',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'Puts the icon, title and body on one line as a single sentence, with the action and the dismiss button at the end. Every tone cue stays.',
      useWhen: 'The notice sits in a toolbar, a table header or a card, where the full alert is too tall.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the action you pass in, then to the dismiss button when onDismiss is set. The alert itself is never a stop, so an alert with neither has no stops at all.' },
    { key: 'Enter', does: 'On the dismiss button: starts the dismiss as the key goes down. The alert fades and collapses, then onDismiss runs. The alert does not move focus itself: once it leaves the page, focus falls back to the page body unless you move it to the next sensible control.' },
    { key: 'Space', does: 'On the dismiss button: the same dismiss as Enter, started when the key is released. Focus is not moved for you; move it to the next sensible control once the alert is gone.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'A message that sits in the page and stays, such as a warning about this screen.' },
    { level: 'should', statement: 'A failed load, in the `hostile` tone with a retry.' },
    {
      level: 'should-not',
      statement: 'Something that goes away on its own.',
      alternatives: [
        { to: 'Toast', note: 'the message confirms something the person just did and can leave after a few seconds.' },
      ],
    },
  ],
  alternatives: [
    { to: 'AlertDialog', note: 'the person must decide before anything else can happen, such as confirming a delete.' },
    { to: 'EmptyState', note: 'the load worked and there is simply nothing to show yet.' },
  ],
  rules: [
    {
      id: 'live-for-responses',
      level: 'must',
      statement: 'Set `live` only when the alert appears in response to something the person did.',
    },
    {
      id: 'dismiss-names-what',
      level: 'must',
      statement:
        'Name the dismiss button for what it closes (`dismissLabel`) when there is more than one alert on a page.',
    },
    {
      id: 'focus-after-dismiss',
      level: 'must',
      statement:
        "Move keyboard focus to the next sensible control after a dismiss, because the alert's own dismiss button disappears with it and focus would otherwise drop back to the top of the page.",
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Focus" line (a Dismiss button that removes its own item moves focus on; focus never drops to the page)',
        },
      ],
    },
    {
      id: 'title-then-action',
      level: 'should',
      statement: 'Start the title with what happened, and the body with what to do.',
    },
    {
      id: 'compact-short',
      level: 'should',
      statement:
        'Use `compact` where a full alert would push the content it describes out of view, with the body kept to one short phrase and no paragraphs or lists.',
    },
    {
      id: 'no-alert-for-transient',
      level: 'should-not',
      statement: 'Use an alert for something that will go away on its own, because that is a `Toast`.',
    },
    {
      id: 'no-tone-body-text',
      level: 'should-not',
      statement: 'Colour the body text in the tone.',
    },
    {
      id: 'no-more-than-two',
      level: 'should-not',
      statement: 'Stack more than two alerts, because the second one is usually detail for the first.',
    },
  ],
}
