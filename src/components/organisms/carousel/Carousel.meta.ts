import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Carousel',
  title: 'Carousel',
  aliases: ['Slideshow'],
  tier: 'organisms',
  slug: 'carousel',
  summary:
    "A row of items that scrolls sideways. The browser does the scrolling, and Previous and Next move it a page at a time. Nothing ever moves on its own.",
  anatomy: [
    {
      part: 'Region',
      description: 'A section with aria-roledescription="carousel", named by the label. (ARIA, Accessible Rich Internet Applications, is a set of attributes that tell screen readers what an element is.)',
    },
    {
      part: 'Position',
      description: "Monospaced text such as \"1 to 3 of 8\", saying which items are showing. It updates on every scroll, but it isn't a live region, so screen readers don't read it out each time.",
    },
    {
      part: 'Previous / Next',
      description:
        "Secondary IconButtons, placed before the items in the Tab order. At the ends they're marked aria-disabled instead of disabled, so each stays a tab stop (a place the Tab key lands).",
    },
    {
      part: 'Track',
      description:
        "A list that's the browser's own scroll container, with scroll snap and no visible scrollbar. It's padded on all four sides, so an item at the edge draws its focus ring inside the track.",
    },
    { part: 'Item', description: 'A list item, one per child, at the item width. The edge of the next one always shows.' },
    {
      part: 'Status',
      description: "Hidden from view, read by screen readers. Says where the track stopped after a press on Previous or Next.",
    },
  ],
  props: [
    {
      name: 'label',
      type: 'string',
      description: "Required. The region's accessible name (the name a screen reader announces), for example \"Offers\". Leaving it out is a compile error.",
    },
    { name: 'children', type: 'ReactNode', description: 'Each child becomes one list item and keeps its own key.' },
    {
      name: 'itemWidth',
      type: 'string',
      default: "'min(18rem, 80%)'",
      description:
        "Any CSS length. A percentage is a share of the track's width. Keep it under the full width, so the edge of the next item shows.",
    },
    {
      name: 'gutter',
      type: 'string',
      default: "'0.5rem'",
      description:
        "The space between the track's edge and the first and last item, in any CSS length (rem is a unit tied to the base text size). It's never less than 0.5rem, whatever you pass, because an edge item draws its focus ring there. Set it to the page gutter to run the track edge to edge.",
    },
    { name: 'className', type: 'string', description: 'Merged onto the region.' },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'Forwarded to the region.' },
  ],
  traits: [],
  keyboard: [
    { key: 'Tab', does: 'Moves focus to Previous, then Next, then through each focusable thing in the items, in order; the browser scrolls each item into view as it takes focus. When no item holds anything focusable, the track itself is the one stop after Next. Previous and Next stay stops at the ends, where they are inert.' },
    { key: 'Enter', does: 'On Previous or Next, scrolls the track one page of items back or forward, and the new range ("4 to 6 of 8") is announced once the track comes to rest. Focus stays on the button. At the matching end the button is inert and nothing moves.' },
    { key: 'Space', does: 'On Previous or Next, does what Enter does, when the key is released: one page back or forward, with focus staying on the button, and nothing at the matching end.' },
    { key: 'ArrowLeft', does: 'With the track focused, scrolls it back towards the first item, and its snap points settle it on an item edge. Focus stays on the track, which is a stop only when no item holds anything focusable.' },
    { key: 'ArrowRight', does: 'With the track focused, scrolls it on towards the last item, and its snap points settle it on an item edge. Focus stays on the track, which is a stop only when no item holds anything focusable.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'A sideways preview of more items than fit, with a link to the full list nearby.' },
    { level: 'should-not', statement: 'A few items that fit, which read better as a grid.' },
    { level: 'should-not', statement: 'The only copy of anything, since people skip past slides.' },
  ],
  rules: [
    {
      id: 'name-for-contents',
      level: 'should',
      statement: 'Name it for what it holds, such as "Offers" or "Top-rated accessories".',
    },
    {
      id: 'enough-items',
      level: 'should',
      statement: 'Give it enough items to scroll, because three that fit are a grid.',
    },
    {
      id: 'link-full-list',
      level: 'should',
      statement:
        'Link to the full list nearby, because a carousel is a preview and should not be the only way to reach the rest.',
    },
    {
      id: 'page-gutter',
      level: 'should',
      statement: 'Set the `gutter` to the page gutter when the track should run to the edge of the page.',
    },
    {
      id: 'no-only-copy',
      level: 'should-not',
      statement: 'Put the only copy of anything in it, because what is off to the side is easy to miss.',
    },
    { sameAs: 'no-autoplay', level: 'must-not' },
    {
      id: 'no-hidden-buttons-on-touch',
      level: 'must-not',
      statement:
        'Hide the buttons on touch screens, because a pointer, a switch device or a screen magnifier may be all someone has.',
    },
    {
      id: 'no-overflow-hidden-wrapper',
      level: 'must-not',
      statement:
        'Wrap it in an element with overflow hidden to tidy the edges, because that clips the focus ring the gutter is there to show.',
    },
  ],
}
