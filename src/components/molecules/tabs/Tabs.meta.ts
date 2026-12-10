import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Tabs',
  title: 'Tabs',
  aliases: ['Tab bar'],
  tier: 'molecules',
  slug: 'tabs',
  summary:
    'Sections of one view, with only one visible at a time. The active tab has the selected look the NavRail and the Sidebar share: a neutral surface with a 2px signal underline.',
  anatomy: [
    { part: 'Tabs', description: 'The root. Holds which tab is active, whether the page controls that or the component does.' },
    {
      part: 'TabsList',
      description:
        'The tablist, the row of tabs. It needs an aria-label (a name read out by screen readers). When the tabs don\'t fit, it scrolls sideways inside itself with no scrollbar: the edge that still hides tabs fades out, a swipe snaps the leftmost tab into place on touch, and with a mouse a chevron button sits over each fade.',
    },
    {
      part: 'TabsTrigger',
      description:
        'A single tab. Fill variant: the active tab sits on the neutral surface.selected, with primary text in semibold and a 2px (pixel) signal underline; orange is only that line, never a fill. Hovering an inactive tab adds a 12% signal tint. Line variant: the active tab is primary text over the 2px signal bar alone. In both, the line moves to the inline end (the side text runs towards) when the tabs are vertical, and slides to the new tab when the active one changes.',
    },
    { part: 'Icon', description: 'Optional, before the label. aria-hidden, so screen readers skip it.' },
    { part: 'Count', description: 'Optional, after the label. You see it as a number, and screen readers read it as part of the name: Open (12).' },
    {
      part: 'TabsContent',
      description:
        'A tabpanel, the area a tab shows. It\'s labelled by its tab and can take focus, so a keyboard user can reach panels that hold only text.',
    },
  ],
  props: [
    { name: 'value (Root)', type: 'string', description: 'The active tab, when the page controls it.' },
    {
      name: 'variant',
      type: "'fill' | 'line'",
      default: "'fill'",
      description: "How the active tab is shown (Root). 'fill' puts it on the neutral selected surface with a signal underline; 'line' keeps only the underline, for a row inside a panel that already has lots of fills.",
    },
    { name: 'defaultValue', type: 'string', description: 'The tab that starts active, when the component manages it (Root).' },
    {
      name: 'onValueChange',
      type: '(value: string) => void',
      description: 'Called when the active tab changes (Root).',
    },
    {
      name: 'orientation',
      type: "'horizontal' | 'vertical'",
      default: "'horizontal'",
      description: 'Which arrow keys move between tabs (Root). Vertical also puts the list beside the panels.',
    },
    {
      name: 'activationMode',
      type: "'automatic' | 'manual'",
      default: "'automatic'",
      description:
        "'manual' waits for Enter or Space before switching, for panels that are slow to draw (Root).",
    },
    { name: 'value (Trigger)', type: 'string', description: "This tab's own value." },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Turns off one tab (Trigger).' },
    { name: 'icon (Trigger)', type: 'ReactNode', description: 'A small symbol before the label, hidden from screen readers (aria-hidden).' },
    { name: 'count (Trigger)', type: 'number', description: 'A number after the label, included in the name screen readers announce.' },
    {
      name: 'className',
      type: 'string',
      description: 'Merged with the root classes. If two Tailwind utilities clash, the later one wins. Available on every part.',
    },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'Passed through to the underlying page element. Available on every part.' },
  ],
  traits: [
    {
      id: 'variant',
      traitType: 'variant',
      kind: 'enum',
      description: 'How the active tab is marked. Every TabsTrigger in the row follows the root, so a trigger needs no prop of its own.',
      values: [
        {
          id: 'fill',
          description:
            'The active tab sits on the neutral selected surface with primary text in semibold and a 2px signal underline. Inactive tabs take a signal tint on hover.',
          useWhen: 'The tabs sit at the top of a view and switch its main sections.',
        },
        {
          id: 'line',
          description: 'No surface behind the active tab: primary text in semibold over the 2px signal bar alone, and no hover tint.',
          useWhen: 'The row sits inside a card or a settings panel that already has plenty of fills, and must stay quiet.',
        },
      ],
    },
    {
      id: 'orientation',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'orientation',
      description: 'Which way the tab row runs, and which arrow keys move along it.',
      values: [
        {
          id: 'horizontal',
          description: 'A row of tabs above the panels. Left and Right move between tabs, and the row scrolls sideways when it does not fit.',
        },
        {
          id: 'vertical',
          description:
            'A column of tabs beside the panels, with its hairline and the active line on the inline end. Up and Down move between tabs.',
        },
      ],
    },
    {
      id: 'disabled',
      traitType: 'state',
      kind: 'boolean',
      vocabulary: 'disabled',
      appliesTo: ['TabsTrigger'],
      description: 'This one tab is turned off: the arrow keys skip it and it can not be chosen. Say why in text nearby.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves into the tab row as one stop, landing on the active tab. The next Tab moves onto the panel itself, which is a stop so it can be read and scrolled, then into the controls inside it. The scroll chevrons over a long row are never stops.' },
    { key: 'Shift+Tab', does: 'From the panel, moves back into the tab row, onto the tab that last had focus (the active tab, unless activationMode is manual). From any tab, leaves the tab row in one step.' },
    { key: 'ArrowLeft', does: 'In a horizontal row, moves focus to the previous tab and shows its panel, skipping turned-off tabs and wrapping from the first to the last. With activationMode manual, it moves focus only. In a vertical list it does nothing.' },
    { key: 'ArrowRight', does: 'In a horizontal row, moves focus to the next tab and shows its panel, skipping turned-off tabs and wrapping from the last to the first. With activationMode manual, it moves focus only. In a vertical list it does nothing.' },
    { key: 'ArrowUp', does: 'In a vertical list (orientation vertical), moves focus to the tab above and shows its panel, skipping turned-off tabs and wrapping from the top to the bottom. In a horizontal row it does nothing.' },
    { key: 'ArrowDown', does: 'In a vertical list (orientation vertical), moves focus to the tab below and shows its panel, skipping turned-off tabs and wrapping from the bottom to the top. In a horizontal row it does nothing.' },
    { key: 'Home', does: 'Moves focus to the first tab that is not turned off and shows its panel (focus only, with activationMode manual).' },
    { key: 'End', does: 'Moves focus to the last tab that is not turned off and shows its panel (focus only, with activationMode manual).' },
    { key: 'Enter', does: 'Shows the panel of the tab that has focus; focus stays on the tab. It matters with activationMode manual, where the arrows only move focus; by default the panel already showed when the tab took focus.' },
    { key: 'Space', does: 'Shows the panel of the tab that has focus, the same as Enter; focus stays on the tab.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'Switching between equally important sections of one view.' },
    {
      level: 'should-not',
      statement: 'Steps in a sequence.',
      alternatives: [
        { to: 'Stepper', note: 'the sections are steps taken in order.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'Moving between pages.',
      alternatives: [
        { to: 'Navbar', note: 'each section is a page of its own, with its own URL.' },
      ],
    },
  ],
  alternatives: [
    { to: 'Accordion', note: 'people scan sections by heading and open one or two of them.' },
    { to: 'SegmentedControl', note: 'the options are views of the same content, such as Board or Table.' },
  ],
  rules: [
    {
      id: 'name-the-tab-row',
      level: 'must',
      statement: 'Give the tab row an `aria-label` that names the whole set.',
    },
    {
      id: 'short-labels',
      level: 'should',
      statement: 'Keep tab labels to one or two words.',
    },
    {
      id: 'tabs-for-equals',
      level: 'should',
      statement: 'Use tabs for equals: sections a person would move between freely.',
    },
    {
      id: 'line-or-fill',
      level: 'should',
      statement: "Use the `'line'` variant inside a card or settings panel, and the `'fill'` variant at the top of a view.",
    },
    {
      id: 'count-for-actionable',
      level: 'should',
      statement: 'Use a count for something a person would act on, like open orders or unread reports.',
    },
    {
      id: 'icons-on-all-or-none',
      level: 'should',
      statement: 'Put icons on all the tabs or on none of them.',
    },
    {
      id: 'no-tabs-for-steps',
      level: 'should-not',
      statement: "Use tabs for steps in a sequence, because that's what `Stepper` is for.",
    },
    {
      id: 'no-nested-tab-rows',
      level: 'should-not',
      statement: 'Put a second row of tabs inside a panel.',
    },
    {
      id: 'no-mixed-variants',
      level: 'should-not',
      statement: 'Mix fill and line tabs on one page.',
    },
    {
      id: 'no-tabs-for-navigation',
      level: 'must-not',
      statement: "Use tabs to move between pages, because a tab changes what's shown, not where you are.",
    },
  ],
}
