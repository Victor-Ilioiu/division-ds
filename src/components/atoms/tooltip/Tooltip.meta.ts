import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Tooltip',
  title: 'Tooltip',
  tier: 'atoms',
  slug: 'tooltip',
  summary:
    "Extra text that shows on hover or focus. It never holds information people can only get there. It doesn't appear on touch screens, it goes away, and someone may never trigger it.",
  requires: [
    "One <TooltipProvider> near the root of the app. AppShell and the demo layout each mount one, so a screen doesn't add its own.",
  ],
  anatomy: [
    {
      part: 'Provider',
      description:
        "Mounted once in AppShell. It sets the 300ms (millisecond) delay, and the 150ms skip window for moving between triggers.",
    },
    {
      part: 'Trigger',
      description: "Uses asChild, so no wrapper element is added and the focus order stays as it was.",
    },
    {
      part: 'Content',
      description:
        "Portalled, meaning it's rendered in a separate layer of the page, outside its trigger. It enters with motion token M1, is capped at 260px (pixels) wide and has the cut bottom-right corner. It's a single object with its own fill and holds nothing that takes focus, so the cut doesn't need an unclipped wrapper. The trigger, not the panel, is what takes focus.",
    },
  ],
  props: [
    { name: 'content', type: 'string', description: 'Required. The extra text.' },
    { name: 'children', type: 'ReactElement', description: 'A single element that can take focus.' },
    {
      name: 'side',
      type: "'top' | 'right' | 'bottom' | 'left'",
      default: "'top'",
      description: 'Which side of the trigger the content opens on.',
    },
    { name: 'className', type: 'string', description: 'Merged with the content’s classes. Later Tailwind utilities (the small styling classes this system uses) win.' },
  ],
  traits: [
    {
      id: 'side',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'popup-side',
      description: 'Which side of the trigger the tooltip opens on, 2px away. It moves to the opposite side when there is no room.',
      values: ['top', 'right', 'bottom', 'left'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the trigger, the element you wrap, and the tooltip shows at once, with no hover delay. Moving focus on hides it again. The tooltip itself never takes focus.' },
    { key: 'Escape', does: 'Hides the tooltip without moving the pointer, as WCAG success criterion 1.4.13 requires; focus stays on the trigger. Inside a Dialog, the first Escape hides only the tooltip and the dialog stays open.' },
    { key: 'Enter', does: 'Hides the tooltip and runs the trigger’s own action (a button clicks, a link is followed). Focus stays on the trigger unless that action moves it.' },
    { key: 'Space', does: 'On a button trigger, hides the tooltip and clicks the button when the key is released. Focus stays on the trigger.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'Extra detail on hover or focus for an element that can take focus, such as an IconButton.',
    },
    {
      level: 'should-not',
      statement: 'The only label of a control, which belongs in its `label` prop or visible text.',
    },
    { level: 'should-not', statement: 'The only explanation of an error, which belongs in visible text next to it.' },
  ],
  rules: [
    {
      id: 'extra-detail-only',
      level: 'must',
      statement: 'Use it for the extra detail, never the essential one.',
    },
    {
      id: 'focusable-trigger',
      level: 'must',
      statement:
        "Put it on an element that can take focus, because a tooltip on a `<div>` doesn't reach anyone using a keyboard.",
    },
    {
      id: 'one-sentence',
      level: 'should',
      statement: 'Keep it to one sentence.',
    },
    {
      id: 'pair-with-icon-button',
      level: 'should',
      statement:
        'Pair it with an `IconButton` whose `label` already names the action, so the tooltip adds detail instead of repeating the name.',
    },
    {
      id: 'no-tooltip-on-disabled',
      level: 'must-not',
      statement:
        "Put a tooltip on a disabled control, because it can't take focus, so nobody can reach the tooltip.",
    },
    {
      id: 'no-interactive-content',
      level: 'must-not',
      statement: 'Put interactive content inside one, because a tooltip is text only and never takes focus.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/atoms/tooltip/Tooltip.tsx',
          note: 'TypeScript rejects anything but a string in `content`, so a link or a button cannot go inside',
        },
      ],
    },
    { sameAs: 'tooltip-not-label', level: 'must-not' },
    {
      id: 'no-error-only-in-tooltip',
      level: 'must-not',
      statement: 'Make it the only place an error is explained.',
    },
  ],
}
