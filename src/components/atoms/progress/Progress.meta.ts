import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Progress',
  title: 'Progress',
  aliases: ['Progress bar', 'Loading bar'],
  tier: 'atoms',
  slug: 'progress',
  summary:
    "A progress bar that's either determinate (it knows how far along the task is) or indeterminate (it doesn't). The readout is real text in the DOM (the Document Object Model, the live page structure the browser builds) from the very first render. That's motion token M3's rule, and it means a screen reader, the software that reads the page aloud for blind and low-vision people, never hears a number roll.",
  anatomy: [
    { part: 'Label', description: 'Required. Set in mono (a monospaced font, where every character is the same width) and uppercase. It’s also the bar’s accessible name, the name assistive tech such as a screen reader announces for it.' },
    { part: 'Readout', description: 'Optional, and the star of the row: 24px (pixels) Oxanium against an 11px label. It uses tabular figures, digits that all take the same width, so the number doesn’t jitter as it changes.' },
    { part: 'Leading zeros', description: 'These are padding, not part of the value. They’re dimmed to numeral.pad and marked aria-hidden (an ARIA attribute, from Accessible Rich Internet Applications, that hides an element from assistive tech). So the readout keeps a fixed three-digit width, while a screen reader still hears 40%, not zero four zero percent.' },
    { part: 'Track', description: '6px tall, a sunken surface, no border. It’s the same track as Slider.' },
    { part: 'Indicator', description: 'It’s moved rather than resized. That way the browser animates a transform, which is cheap, instead of recalculating the layout.' },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. The bar’s accessible name.' },
    { name: 'value', type: 'number | null', description: 'null means indeterminate. The value is clamped to [0, max], so an out-of-range value shows as complete instead of overflowing the track. Set allowOverMax to show a value above max as it is.' },
    { name: 'max', type: 'number', default: '100', description: 'The value at which the bar is complete.' },
    { name: 'showValue', type: 'boolean', default: 'false', description: 'Shows the percentage (or "In progress") as a readout.' },
    { name: 'tone', type: "'signal' | 'ok' | 'warning' | 'hostile'", default: "'signal'", description: 'The fill colour. signal paints accent.signal.indicator to match Slider. On the track in light theme that’s a 2.80:1 contrast ratio, below the 3:1 a bar needs when it’s the only sign of progress. So set showValue there.' },
    { name: 'allowOverMax', type: 'boolean', default: 'false', description: 'Shows a value above max as it is instead of clamping it, for a budget at 112%. The track rescales to span the value, a marker shows where max sits, the part past it paints hostile, and the readout shows the real value (112%) in hostile. aria-valuenow is the real value, and aria-valuetext reads "112%, 12% over".' },
    { name: 'shape', type: "'bar' | 'ring'", default: "'bar'", description: 'ring draws a circular indicator with the readout in its centre and the label beneath, for a countdown or session timer. It takes the same value and max, It is not a live region, so a ticking timer stays quiet; announce milestones from your own status message. allowOverMax does not apply to it: the value is clamped.' },
    { name: 'className', type: 'string', description: 'Merged with the outer wrapper’s classes. Later Tailwind utilities (Tailwind is the CSS framework the system is styled with) win.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'Passed through to the Radix Progress root, which is the bar itself. Radix is the library of accessible building blocks this component sits on.' },
    {
      name: '...rest',
      type: "Omit<HTMLAttributes<HTMLDivElement>, 'children'>",
      description:
        'Every native div prop except children, spread onto the outer wrapper, so a molecule can attach a data-testid there. children is typed away because this component draws its own label row and track, and a children prop would be thrown away without any warning.',
    },
  ],
  traits: [
    {
      id: 'shape',
      traitType: 'variant',
      kind: 'enum',
      description: 'Whether progress fills a straight track or a circle. Both take the same value and max.',
      values: [
        {
          id: 'bar',
          description: 'A 6px sunken track that fills left to right, with the label and readout in a row above it.',
          useWhen: 'Most progress: an upload, a setup step, a budget against its limit.',
        },
        {
          id: 'ring',
          description: 'A 96px circle that fills clockwise, with the readout in its centre and the label beneath. allowOverMax does not apply: the value is clamped.',
          useWhen: 'A countdown or a session timer that stands on its own.',
        },
      ],
    },
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'status-tone',
      description: 'The fill colour. Say what it means in text too: the colour alone does not.',
      values: [
        {
          id: 'signal',
          description: 'The orange signal indicator, matching Slider. On the light track it is below the 3:1 a bar needs on its own, so set showValue.',
          useWhen: 'Ordinary progress with no status to report, like an upload or a sync.',
        },
        'ok',
        'warning',
        'hostile',
      ],
    },
    {
      id: 'showValue',
      traitType: 'variant',
      kind: 'boolean',
      description: 'Adds the percentage as a large readout with tabular figures, or "In progress" when the value is null.',
      useWhen: 'The number itself is useful to the reader, and always with the signal tone in the light theme.',
    },
    {
      id: 'allowOverMax',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'Shows a value above max as it is instead of clamping it: the track rescales, a marker shows where max sits, the part past it and the readout turn hostile, and a screen reader hears "112%, 12% over".',
      useWhen: 'The bar shows spend or use against a limit, so an overspend reads as over and not as exactly 100%.',
    },
  ],
  keyboard: { none: 'Not focusable: a read-only bar whose value screen readers reach by reading, not by Tab.' },
  whenToUse: [
    { level: 'should', statement: 'How far a measurable task has got, such as an upload or an import.' },
    {
      level: 'should',
      statement: 'How much of a limit is used, with `allowOverMax` so a budget at 112% reads as over.',
    },
    {
      level: 'should-not',
      statement: 'A wait with no measurable work.',
      alternatives: [
        { to: 'Spinner', note: 'there is nothing to measure and the wait is short.' },
      ],
    },
  ],
  alternatives: [
    { to: 'LoadingAnimation', note: 'the wait takes over a whole panel or page and has no known end.' },
    { to: 'Skeleton', note: 'content is loading into a layout that is already known.' },
    { to: 'ScoreRing', note: 'the number is a score from 0 to 100 read against good and bad bands.' },
    { to: 'SegmentedMeter', note: 'the total is small, such as 3 of 5, and each unit matters.' },
    { to: 'MeterRow', note: 'several values are ranked against one max.' },
  ],
  rules: [
    { sameAs: 'status-with-word', level: 'must' },
    {
      id: 'name-what-progresses',
      level: 'should',
      statement: 'Name what is progressing, not the act of progressing.',
    },
    {
      id: 'show-value-when-useful',
      level: 'should',
      statement: 'Use `showValue` whenever the number itself is useful to the reader.',
    },
    {
      id: 'null-when-unknown',
      level: 'should',
      statement: 'Switch `value` to `null` the moment you stop knowing how much is left, rather than freezing at 90%.',
    },
    {
      id: 'no-progress-for-unmeasured-wait',
      level: 'should-not',
      statement: 'Use `Progress` for a wait with no measurable work, because that is a `Spinner`.',
    },
    {
      id: 'no-animated-readout',
      level: 'must-not',
      statement:
        'Animate the number up from zero and use that animated value as the readout, because the real value belongs in the DOM straight away.',
    },
    {
      id: 'no-padded-readout-in-name',
      level: 'must-not',
      statement:
        'Put the padded readout into the accessible name, because the pad is a separate `aria-hidden` span for exactly that reason and `label` is what Radix announces.',
    },
    {
      id: 'no-clamped-spend-bar',
      level: 'must-not',
      statement:
        'Leave `allowOverMax` off on a spend-against-limit bar, because clamped, an overspent category reads as exactly on budget.',
    },
  ],
}
