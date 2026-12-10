import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Footer',
  title: 'Footer',
  tier: 'organisms',
  slug: 'footer',
  summary:
    "The bottom of a site: where else to go, one more thing to say, the small print, and the name. Link groups sit on the left and a section of your own on the right. Under them is the wordmark, as wide as the footer and cut off by its bottom edge. One nav holds every group, so a screen reader meets one navigation landmark (a labelled region it can jump to), not six.",
  anatomy: [
    {
      part: 'footer',
      description:
        "On a real page, it's the contentinfo landmark at the top level (the region screen readers know as the page footer). The examples here sit inside <main>, so they aren't. It's a CSS container, so the two sections sit side by side based on the footer's own width, not the browser window's (the viewport).",
    },
    {
      part: 'Link section',
      description:
        "On the left. It's a container of its own: the grid below and the switch to an accordion both measure this section, so next to an aside the groups respond to the space they really have.",
    },
    {
      part: 'Brand and tagline',
      description:
        'Optional, above the groups. Leave brand out when there is a wordmark, since the wordmark is the name.',
    },
    {
      part: 'nav',
      description:
        "Named by label, holding every group. It's one column while the link section is under 28rem wide (rem is a unit tied to the base text size), then two, three from 42rem and four from 48rem.",
    },
    {
      part: 'Group title',
      description:
        "A heading in the monospaced face, in capitals, at the 11px (pixel) label size, followed by a slash. The slash is decoration and isn't part of any accessible name (the name a screen reader announces).",
    },
    {
      part: 'Group title, below 28rem',
      description:
        "The same heading holds a button instead of text, with aria-expanded, aria-controls, a 44px height and a chevron. (ARIA, Accessible Rich Internet Applications, is a set of attributes that tell screen readers what a control does.) CSS shows one form and removes the other from the accessibility tree, the page structure screen readers read, so from 28rem up there's no button to announce.",
    },
    {
      part: 'List',
      description:
        "Named by its title. Below 28rem a closed group's list is display: none, so it's out of the accessibility tree and out of the Tab order. Every group starts closed unless its defaultOpen says otherwise.",
    },
    {
      part: 'Corner mark',
      description:
        "Before each link: one corner of the crosshair, 7px in size with a 1px line, in text.muted, sitting on the text baseline. When the link's hovered it takes the signal colour. It's aria-hidden, so screen readers skip it.",
    },
    {
      part: 'Link',
      description: "The Link atom's quiet tone at 14px, with a 24px target. An external link says it opens a new tab.",
    },
    {
      part: 'Aside',
      description:
        "Only with aside. A heading drawn like a group title, then whatever you pass. It sits under the link section, and moves to its right at 21rem wide once the footer is 64rem wide. It isn't a landmark, because a form inside it already is one.",
    },
    { part: 'Small print', description: 'In text.muted at 12px, under a hairline and above the wordmark.' },
    {
      part: 'Wordmark',
      description:
        "Only with wordmark. The name in the display face, bold and in capitals, exactly as wide as the footer at every width, with its foot cut off by the bottom edge. Nothing sits under it. It's an image named by the string, so it's announced once. Its box is sized from the letters alone, so it's already at its final size before the font loads.",
    },
    {
      part: 'Backdrop layer',
      description:
        "Only with backdrop. A layer the full width of the footer behind the wordmark, with room above the letters so it can be seen. It's aria-hidden and ignores the pointer. Its height comes from the footer's width, so the space is there before the backdrop draws.",
    },
  ],
  props: [
    { name: 'label', type: 'string', description: "Required. The name of the nav landmark." },
    {
      name: 'columns',
      type: 'FooterColumn[]',
      description:
        'Required. Each has a title, links and an optional defaultOpen. A link can be external. The grid is laid out for up to six groups; more wrap onto extra rows.',
    },
    {
      name: 'aside',
      type: '{ title: string; content: ReactNode }',
      description:
        'The second section, such as a sign-up form, an address or opening hours. The footer draws the title as a heading at headingLevel, with the slash.',
    },
    {
      name: 'wordmark',
      type: 'string',
      description:
        "The name, drawn across the whole width at the bottom edge. It's a string, not a node, because the footer sizes the line from its letters and uses it to name the image.",
    },
    {
      name: 'wordmarkFit',
      type: "'bleed' | 'contained'",
      default: "'bleed'",
      description:
        "How the wordmark sits. bleed runs it edge to edge with its foot cut off by the bottom edge. contained keeps it inside the page gutter, with whole letters and the gutter's space under them.",
    },
    {
      name: 'wordmarkCaption',
      type: 'string',
      description:
        'A short line under the wordmark, in small lowercase mono letters aligned right. Shown only when wordmarkFit is contained, because a bled wordmark leaves no room under it.',
    },
    {
      name: 'backdrop',
      type: 'ReactNode',
      description:
        "Decoration behind the wordmark. Position it with absolute inset-0. It's hidden from assistive technology (screen readers and similar tools) and takes no pointer input, so it mustn't hold content or anything focusable.",
    },
    { name: 'brand', type: 'ReactNode', description: 'A small brand mark above the groups, for a footer with no wordmark.' },
    { name: 'tagline', type: 'string', description: 'A line under the brand, or on its own above the groups.' },
    { name: 'legal', type: 'ReactNode', description: 'The small print, such as a copyright line or a legal link.' },
    {
      name: 'headingLevel',
      type: '2 | 3 | 4',
      default: '2',
      description: "The level of the group headings and the aside's heading. Match the page's heading outline.",
    },
    {
      name: 'renderLink',
      type: '(props: LinkRenderProps) => ReactNode',
      default: 'a plain anchor',
      description:
        "Internal links only. An external link always renders through the Link atom. Pass your router's link component here, mapping href to its own prop and passing className through.",
    },
    {
      name: 'className',
      type: 'string',
      description:
        "Merged with the root classes. Later Tailwind utilities win. The side spacing is the page gutter, --page-gutter (1rem unless a shell sets it). The wordmark and the backdrop ignore it.",
    },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'The footer element.' },
  ],
  traits: [
    {
      id: 'wordmarkFit',
      traitType: 'variant',
      kind: 'enum',
      description: 'How the wordmark sits at the bottom of the footer.',
      values: [
        {
          id: 'bleed',
          description: 'Runs edge to edge, with the foot of the letters cut off by the footer\'s bottom edge. No caption is drawn.',
          useWhen: 'A brand-led footer where the name is part of the look.',
        },
        {
          id: 'contained',
          description: 'Kept inside the page gutter, with whole letters and the gutter\'s space under them. The only fit that shows wordmarkCaption.',
          useWhen: 'The letters must read whole, or a short caption goes under the name.',
        },
      ],
    },
    {
      id: 'headingLevel',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description:
        'Which heading element the link group headings and the aside\'s heading render. The look stays the same at every level; pick the one that fits the page outline.',
      values: ['2', '3', '4'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves through the brand when it holds a link, then each group's links, group by group, then whatever the aside and the legal line hold. When the link section is under 28rem wide the groups become an accordion: Tab stops on each group's button, and on the links of open groups only. The wordmark and the backdrop are never stops." },
    { key: 'Enter', does: "On a link, follows it. On a group's button, opens the group's links or folds them away again; focus stays on the button, and an opened group's links come next in the Tab order." },
    { key: 'Space', does: "On a group's button, does what Enter does, when the key is released: the group opens or folds and focus stays on the button. On a link, Space scrolls the page instead, as on any link." },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'The bottom of a site, with link groups, a section of your own, the small print and the wordmark.',
    },
    {
      level: 'should-not',
      statement: 'A copy of the main navigation, or the only route to a page.',
      alternatives: [
        { to: 'Navbar', note: 'the links are the main routes, which belong at the top.' },
      ],
    },
  ],
  rules: [
    {
      id: 'heading-level-outline',
      level: 'must',
      statement: "Set `headingLevel` so the headings carry on the page's outline.",
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line',
        },
      ],
    },
    {
      id: 'external-links',
      level: 'must',
      statement: 'Mark links that leave the site as `external`.',
    },
    {
      id: 'still-backdrop',
      level: 'must',
      statement:
        "Give the backdrop a still version for people who've asked for reduced motion, and pass none where it can't draw.",
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Motion" line, for the still version; passing none where it cannot draw is not on the list',
        },
      ],
    },
    {
      id: 'short-groups',
      level: 'should',
      statement: 'Keep groups short: four to six links each, and six groups at most.',
    },
    {
      id: 'accordion-closed',
      level: 'should',
      statement:
        'Leave the accordion closed unless one group is where most readers are heading, and give that one `defaultOpen`.',
    },
    {
      id: 'name-once',
      level: 'should',
      statement: 'Say the name once: a wordmark or a brand, not both.',
    },
    {
      id: 'no-navbar-copy',
      level: 'should-not',
      statement: 'Repeat the whole navbar here.',
    },
    {
      id: 'no-only-route',
      level: 'should-not',
      statement: 'Put the only route to a page in the footer.',
    },
    {
      id: 'no-content-under-wordmark',
      level: 'should-not',
      statement: 'Put anything under the wordmark, because the footer ends on it.',
    },
    {
      id: 'no-small-print-below-12px',
      level: 'must-not',
      statement: 'Shrink the small print below 12px.',
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Text size" line',
        },
      ],
    },
    {
      id: 'no-typed-slash',
      level: 'must-not',
      statement:
        'Type the slash into a title, because the footer draws it and a typed one would be read out.',
    },
    {
      id: 'no-content-in-backdrop',
      level: 'must-not',
      statement:
        "Put a control, a link or anything a reader needs in the backdrop, because it's `aria-hidden`, so a focusable element there fails axe, the automated accessibility checker (rule `aria-hidden-focus`).",
      checks: [
        {
          kind: 'programmatic',
          href: 'e2e/demo.spec.ts',
          role: 'test',
          note: 'axe (`aria-hidden-focus`) on the demo screens, whose Footer has a backdrop, in both themes: a link or a control in it fails; text a reader needs does not',
        },
      ],
    },
    {
      id: 'no-js-width-check',
      level: 'must-not',
      statement:
        'Switch to the accordion with a JavaScript width check, because the component does it in CSS, so the accessibility tree is right on the first paint and after every resize.',
    },
  ],
}
