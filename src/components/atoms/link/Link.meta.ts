import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Link',
  title: 'Link',
  aliases: ['Anchor', 'Hyperlink'],
  tier: 'atoms',
  slug: 'link',
  summary:
    "A link inside text. It's underlined, because in a paragraph colour alone isn't enough to show that something is a link.",
  anatomy: [
    { part: 'Anchor', description: "The browser's own <a> element. You can focus it and use it from the keyboard without any extra work." },
    {
      part: 'Underline',
      description: '1px (pixel) thick, sitting 2px below the text. It gets thicker on hover in the signal tone.',
    },
    {
      part: 'External icon',
      description:
        "Hidden from screen readers with aria-hidden (an ARIA attribute, from Accessible Rich Internet Applications). It only shows when external is set.",
    },
    {
      part: 'Hidden warning',
      description:
        '‘(opens in a new tab)’, added to the accessible name, which is what screen readers announce for the link.',
    },
  ],
  props: [
    {
      name: 'tone',
      type: "'signal' | 'quiet' | 'neutral'",
      default: "'signal'",
      description:
        'Which colour treatment to use. neutral is primary text with no underline until hover or keyboard focus, for a clickable title in a list or on a card, where it is clear from position that the title is a link. Keep signal for links inside running text.',
    },
    {
      name: 'external',
      type: 'boolean',
      default: 'false',
      description:
        "Opens the link in a new tab. It adds target=\"_blank\", the rel hardening (attributes that stop the new page reaching back into yours), a trailing icon and the hidden \"(opens in a new tab)\" warning. Using it together with target or rel is a type error, so it can't fail silently. external already sets those values, so those props are removed from the type instead of being quietly overwritten while the page runs.",
    },
    { name: 'href', type: 'string', description: 'Where the link goes.' },
    {
      name: 'className',
      type: 'string',
      description:
        'Merged with the component classes. If two clash, the later Tailwind utility wins (Tailwind is the CSS framework this system styles with).',
    },
    { name: 'ref', type: 'Ref<HTMLAnchorElement>', description: 'Passed through to the anchor element.' },
    { name: '...rest', type: 'AnchorHTMLAttributes<HTMLAnchorElement>', description: 'Every native anchor prop.' },
  ],
  traits: [
    {
      id: 'tone',
      traitType: 'variant',
      kind: 'enum',
      description: 'The colour and underline treatment.',
      values: [
        {
          id: 'signal',
          description: 'Orange signal text, underlined, with a thicker underline on hover.',
          useWhen: 'Links inside running text, where the underline and colour are what mark them out.',
        },
        {
          id: 'quiet',
          description: 'Secondary text, underlined, that turns primary on hover.',
          useWhen: 'Dense lists where every row is a link anyway, and orange on each would be loud.',
        },
        {
          id: 'neutral',
          description: 'Primary text with no underline until hover or keyboard focus.',
          useWhen: 'A clickable title in a list or on a card, where its position already says it is a link.',
        },
      ],
    },
    {
      id: 'external',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'Opens the link in a new tab: adds target="_blank", the rel hardening, a trailing icon and a hidden "(opens in a new tab)" for screen readers.',
      useWhen: 'The link leaves the app for another site.',
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to the link in page order. The focus ring (the outline that shows which element the keyboard is on) is drawn on the link itself, and nothing clips it here. A link without an href is not a stop.' },
    { key: 'Enter', does: 'Follows the href: the page navigates and focus moves to the new page. With external, the page opens in a new tab and focus goes to that tab, while this page keeps focus on the link.' },
    { key: 'Space', does: 'Scrolls the page down, as on any link, and does not follow it. Focus stays on the link.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'Text that takes the person somewhere: another page, a section or another site.' },
    { level: 'should', statement: 'A link inside running text, such as a sentence of help.' },
    {
      level: 'should-not',
      statement: 'Something that does an action on this page, such as Save.',
      alternatives: [
        { to: 'Button', note: 'activating it does something here rather than going somewhere; its `link` variant keeps the look inside running text.' },
      ],
    },
    {
      level: 'should-not',
      statement: 'A control that is only an icon and acts on this page.',
      alternatives: [
        { to: 'IconButton', note: 'the control is only an icon and does something on this page.' },
      ],
    },
  ],
  rules: [
    {
      id: 'underline-in-text',
      level: 'must',
      statement:
        'Keep the underline on links inside running text, even when a paragraph would look tidier without it.',
    },
    {
      id: 'external-leaves-app',
      level: 'must',
      statement: 'Set `external` on anything that leaves the app, so screen readers announce the new tab.',
    },
    {
      id: 'destination-in-text',
      level: 'should',
      statement: "Put the destination in the link text: 'the field kit index', not 'click here'.",
    },
    {
      id: 'quiet-in-dense-lists',
      level: 'should',
      statement: 'Use `tone="quiet"` in dense lists where every row is a link anyway.',
    },
    {
      id: 'no-link-for-actions',
      level: 'must-not',
      statement: 'Use a link for something that does an action, because that is a `Button`.',
    },
    {
      id: 'no-new-tab-without-external',
      level: 'must-not',
      statement:
        'Open a new tab without `external`, because the rel hardening and the warning both come with it.',
    },
    {
      id: 'no-target-rel-with-external',
      level: 'must-not',
      statement:
        'Pass `target` or `rel` together with `external`, because those props are removed from the type; render a plain anchor yourself if you need different values.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/atoms/link/Link.tsx',
          note: 'TypeScript rejects `target` or `rel` on a Link with `external`: the external props type both `never`; `division-ds check` does not catch it in plain JavaScript',
        },
      ],
    },
  ],
}
