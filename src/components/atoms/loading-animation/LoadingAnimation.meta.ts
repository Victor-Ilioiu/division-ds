import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'LoadingAnimation',
  title: 'Loading animation',
  tier: 'atoms',
  slug: 'loading-animation',
  summary:
    "A loading state that fills a whole panel, drawn as an animated instrument dial in WebGL (the browser's graphics engine for drawing with the graphics card). The three dials follow the same rules. They draw themselves from the outside in, and their structure drifts. One mechanism clicks to its next detent using the system's snap easing (the motion where things arrive a little large and settle), and the signal accent colour only appears on the part that shows progress.",
  anatomy: [
    {
      part: 'div',
      description:
        "The root: a square box at the size you pick. It gets role=\"status\", which makes screen readers announce it, only when it has a label.",
    },
    {
      part: 'Stage',
      description:
        "A layer that holds the WebGL canvas, hidden from screen readers with aria-hidden (an ARIA attribute, from Accessible Rich Internet Applications). It fades in once the first frame is drawn.",
    },
    {
      part: 'Dial',
      description:
        'Rings, tick crowns and arcs in text.primary, text.secondary, border.control and border.hairline.strong. One moving part is in accent.signal.fill.',
    },
    {
      part: 'Fallback',
      description:
        "If WebGL isn't available, the Conveyor spinner shows in the same box. It's aria-hidden, so the label is still read only once.",
    },
    {
      part: 'sr-only label',
      description: "The text screen readers announce (sr-only means it's for screen readers only). It's only there when you pass label.",
    },
  ],
  props: [
    {
      name: 'variant',
      type: "'aperture' | 'gyro' | 'reticle'",
      default: "'aperture'",
      description:
        'Aperture: shaded blades stepping round a spinning core. Gyro: nested rings turning against each other. Reticle: a progress ring filling up from a marker at 12 o’clock.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      description: "A 96px, 160px or 240px square (px means pixels). It shrinks with its container below that size, but never grows.",
    },
    {
      name: 'label',
      type: 'string',
      description:
        'Status text that is hidden on screen. Passing it turns the loader into a live region, an area screen readers announce when it changes.',
    },
    {
      name: 'className',
      type: 'string',
      description:
        'Merged with the component classes. If two clash, the later Tailwind utility wins (Tailwind is the CSS framework this system styles with).',
    },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the root div.' },
    {
      name: '...rest',
      type: "Omit<HTMLAttributes<HTMLDivElement>, 'role'>",
      description:
        'Every native div prop except role, for the same reason as Spinner: label is the only thing that sets role="status".',
    },
  ],
  traits: [
    {
      id: 'variant',
      traitType: 'variant',
      kind: 'enum',
      description: 'Which of the three dials it draws. They share one set of rules, so they read as a family; pick one per product surface.',
      values: [
        {
          id: 'aperture',
          description: 'Shaded blades stepping round a spinning core, like a lens stopping down.',
          useWhen: 'The product surface has not chosen a dial yet, or has chosen this one.',
        },
        {
          id: 'gyro',
          description: 'Nested rings turning against each other.',
          useWhen: 'The product surface has chosen the gyro dial. Use it for every full-panel wait there.',
        },
        {
          id: 'reticle',
          description: 'A progress ring filling up from a marker at 12 o’clock.',
          useWhen: 'The product surface has chosen the reticle dial. Use it for every full-panel wait there.',
        },
      ],
    },
    {
      id: 'size',
      traitType: 'variant',
      kind: 'enum',
      description: 'The largest square the dial draws in. It shrinks with a smaller container but never grows past this.',
      values: [
        { id: 'md', description: 'Up to a 160px square: the everyday size.', useWhen: 'A panel or a card that is waiting on its content.' },
        { id: 'sm', description: 'Up to a 96px square: the smallest dial.', useWhen: 'A small panel or a narrow column where 160px would crowd the space.' },
        { id: 'lg', description: 'Up to a 240px square: the largest dial.', useWhen: 'A whole page or route that is loading, with nothing else on screen.' },
      ],
    },
  ],
  keyboard: { none: 'Not focusable: it only shows that a panel is loading, so focus stays wherever it was.' },
  whenToUse: [
    {
      level: 'should',
      statement: 'A wait that takes over a whole panel or page, such as a route loading, a report building or a first sync.',
    },
    {
      level: 'should-not',
      statement: 'A wait inside a button or a line of text.',
      alternatives: [
        { to: 'Spinner', note: 'the wait sits inside a control or a line of text.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A wait with a known end.',
      alternatives: [
        { to: 'Progress', note: 'the work is measurable, so a bar can show how far it has got.' },
      ],
    },
  ],
  alternatives: [
    { to: 'Skeleton', note: 'the layout of the coming content is known, so placeholders in its shape can stand in for it.' },
  ],
  rules: [
    {
      id: 'panel-or-page-waits',
      level: 'should',
      statement:
        'Use it for a wait that takes over a panel or a page, like a route loading, a report building or a first sync.',
    },
    {
      id: 'label-says-what',
      level: 'should',
      statement: 'Pass `label`, and say what is loading: ‘Loading field kits’, not ‘Loading’.',
    },
    {
      id: 'one-dial-per-surface',
      level: 'should',
      statement:
        'Pick one dial for each product surface and stick with it, because the three are a family and are not meant to rotate.',
    },
    {
      id: 'no-inline-use',
      level: 'should-not',
      statement: 'Put it in a button or a line of text, because that is `Spinner`, which does not use up a WebGL context.',
    },
    {
      id: 'no-known-end',
      level: 'should-not',
      statement: 'Use it for a wait with a known end, because that is `Progress`.',
    },
    {
      id: 'no-many-at-once',
      level: 'must-not',
      statement:
        "Show more than a handful at once, because each one uses a WebGL context (one slot of the browser's graphics engine), and browsers cap how many you get.",
    },
    {
      id: 'no-meaning-in-motion',
      level: 'must-not',
      statement:
        'Rely on the motion, because when someone has reduced motion turned on it shows one still frame, so the label has to carry the meaning.',
    },
  ],
}
