import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Card',
  title: 'Card',
  aliases: ['Tile'],
  tier: 'molecules',
  slug: 'card',
  summary:
    "A surface that groups related content. It gets the crosshair corners, the visual mark this system uses for a frame around several things. It never gets the cut corner, because cards hold buttons.",
  anatomy: [
    {
      part: 'Card',
      description: 'The root. An article element by default, named by its title. Uses the .panel and .crosshair classes.',
    },
    {
      part: 'Interactive state',
      description:
        "Only with interactive. On hover, and while anything inside has keyboard focus, the thin border turns accent.signal.fill and the whole card slides up 4px (four pixels). It slides back down when the pointer leaves or focus moves on. It's a CSS transform, so nothing around it moves. When someone has turned on reduced motion (prefers-reduced-motion), the border still changes but the card doesn't move.",
    },
    {
      part: 'CardMedia',
      description:
        "A picture across the full width of the card, flush with the top and side edges inside the border, cropped to an aspect ratio. It's the first child, before CardHeader or CardBody. Without a src, its children fill the box instead (a placeholder).",
    },
    { part: 'CardHeader', description: 'Groups the title and description.' },
    {
      part: 'CardTitle',
      description: 'A heading at whatever level the page needs, 3 by default.',
    },
    { part: 'CardDescription', description: 'A short secondary line under the title.' },
    {
      part: 'CardBody',
      description: "Grows to fill the space, so the footers in a row of cards line up.",
    },
    {
      part: 'CardFooter',
      description:
        "The action bar: right-aligned, with the primary button last (rightmost), above a thin line that runs edge to edge. It's where a task ends, the same position as DialogFooter.",
    },
    {
      part: 'CardActions',
      description:
        "Actions inside the content, placed in CardBody after the text. A row that wraps, left-aligned, primary first and secondary after it, with no line and no bar. It's on the left because people read a body down its left edge, so the button stays next to the text it acts on at any card width.",
    },
  ],
  props: [
    {
      name: 'as',
      type: "'article' | 'section' | 'div'",
      default: "'article'",
      description:
        'article for an item that stands on its own, section for a group inside a page, div for neither.',
    },
    {
      name: 'interactive',
      type: 'boolean',
      default: 'false',
      description:
        "Says the whole card is one click target, through a link or button stretched over it. Adds the hover and focus border and a 4px lift. It adds no role and no Tab stop: the link inside is still the control.",
    },
    {
      name: 'level (CardTitle)',
      type: '2 | 3 | 4',
      default: '3',
      description: "The heading level, set on CardTitle only. Card itself takes no level. The page decides its own outline.",
    },
    {
      name: 'src (CardMedia)',
      type: 'string',
      description: "The picture, drawn with object-cover (it fills the box and crops the overflow) and loaded lazily (only when it's about to scroll into view). Leave it out to show CardMedia's children instead, such as a placeholder.",
    },
    {
      name: 'alt (CardMedia)',
      type: 'string',
      default: "''",
      description: "The alt text screen readers read for the picture. Empty by default: the picture is decorative because the card title already names it. Write real text only when the picture says something the title doesn't.",
    },
    {
      name: 'aspect (CardMedia)',
      type: "'16/9' | '4/3' | '1/1'",
      default: "'16/9'",
      description: 'The shape of the box the picture is cropped to.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Merged onto any part.',
    },
    {
      name: '...rest',
      type: 'HTMLAttributes<...>',
      description:
        "Standard HTML attributes on every part, except aria-labelledby on Card: the Card points that at its CardTitle itself, and the types won't accept one passed in. Give CardTitle an id only if something else needs it.",
    },
    {
      name: 'ref',
      type: 'Ref<HTMLElement>',
      description: 'Passed through to the Card root DOM element.',
    },
  ],
  traits: [
    {
      id: 'as',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'element',
      description:
        'Which element the card renders as its root. The look stays the same. An article or section is named by its CardTitle automatically.',
      values: [
        'article',
        'section',
        {
          id: 'div',
          description: 'A plain container with no meaning of its own, and no name from its title.',
          useWhen: 'The card is neither a self-contained item nor a section of the page.',
        },
      ],
    },
    {
      id: 'interactive',
      traitType: 'variant',
      kind: 'boolean',
      description:
        'Marks the whole card as one click target: the border takes the signal accent and the card lifts 4px on hover and while something inside has keyboard focus. Adds no role, no tab stop and no click handler.',
      useWhen:
        'The card holds a link or button stretched over it, so a click anywhere does something, as on ProductCard or a category tile. Never on a card that is not a click target.',
    },
    {
      id: 'aspect',
      traitType: 'variant',
      kind: 'enum',
      appliesTo: ['CardMedia'],
      description: 'The shape of the box the picture is cropped to. The picture fills it and the overflow is cut off.',
      values: [
        { id: '16/9', description: 'A wide box, sixteen units across for every nine down.', useWhen: 'Photos, screenshots and video stills, which are usually wide.' },
        { id: '4/3', description: 'A slightly wide box, four across for every three down.', useWhen: 'Product shots or pictures that lose too much at 16/9.' },
        { id: '1/1', description: 'A square box, as wide as it is tall.', useWhen: 'Logos, avatars or items shown in a grid of equal tiles.' },
      ],
    },
    {
      id: 'level',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      appliesTo: ['CardTitle'],
      values: ['3', '2', '4'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves focus through the buttons and links you put in the card, in order. The card itself is never a stop, interactive or not. In an interactive card, focus on anything inside lights its border and lifts it 4px (the lift is left out with reduced motion), and a title link with cardLinkClass draws its focus ring around the whole card.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'Related content with a title, a body and actions, grouped on one surface.' },
    { level: 'should', statement: 'One item in a grid whose whole surface is one link, set `interactive`.' },
    { level: 'should-not', statement: 'A card inside another card, since cards do not nest.' },
    {
      level: 'should-not',
      statement: 'Framing content with no title, body or footer, such as a feature tile.',
      alternatives: [
        { to: 'Panel', note: 'the content has no header, body and footer of its own.' },
      ],
    },
  ],
  alternatives: [
    { to: 'ProductCard', note: 'the item is a product in a shop grid, with a price and Add to cart.' },
  ],
  rules: [
    {
      sameAs: 'card-border-inline',
      level: 'must',
      example: {
        wrong: `<Card className="border-2 border-[var(--color-accent-signal-fill)]">`,
        right: `<Card style={{ border: '2px solid var(--color-accent-signal-fill)' }}>`,
      },
    },
    {
      id: 'title-every-card',
      level: 'must',
      statement: 'Give every card a title, even a short one, because it names the card for screen readers.',
    },
    {
      id: 'stretched-title-link',
      level: 'must',
      statement:
        'Make the click target a real link stretched over the card from its title, so the name, the focus ring and middle-click all belong to the link.',
    },
    {
      id: 'footer-for-action-bar',
      level: 'should',
      statement:
        'Put actions in `CardFooter` when the card ends in an action bar, a right-aligned row with the gap between buttons already set and the primary last; a `fullWidth` button fills it.',
    },
    {
      id: 'card-actions-for-inline-buttons',
      level: 'should',
      statement:
        'Put actions in `CardActions`, inside `CardBody`, when the button belongs to the text above it and there should be no bar, with the primary first and then the secondary.',
    },
    {
      id: 'secondary-beside-primary',
      level: 'should',
      statement:
        "Put a secondary or ghost button (Details, Cancel) beside a card's primary button, unless the card really has only one action.",
    },
    {
      id: 'media-first-same-aspect',
      level: 'should',
      statement: 'Put `CardMedia` first in the card, and give a row of cards the same `aspect`, so the titles line up.',
    },
    {
      id: 'same-parts-in-a-row',
      level: 'should',
      statement: 'Give every card in a row the same parts, so they line up.',
    },
    {
      id: 'section-or-article',
      level: 'should',
      statement: 'Use `section` for a group inside a page and `article` for an item that stands on its own.',
    },
    {
      id: 'interactive-only-whole-link',
      level: 'should',
      statement:
        'Set `interactive` only on a card whose whole surface is one link, such as a product or a category tile, because the lit border promises that a click anywhere does something.',
    },
    {
      id: 'no-own-hover-treatment',
      level: 'should-not',
      statement:
        "Add your own hover border, lift or glow to a card, because there's one prop and one treatment, so every clickable card responds the same way.",
    },
    {
      id: 'no-clipping-interactive',
      level: 'should-not',
      statement:
        'Clip an interactive card, because it lifts 4px and its crosshair arms reach 5px outside it; `Carousel` leaves that room by itself.',
    },
    {
      id: 'no-actions-and-footer',
      level: 'should-not',
      statement:
        'Put `CardActions` and `CardFooter` in the same card, because two places to act, with opposite alignment and order, read as two different decisions.',
    },
    {
      id: 'no-right-aligned-actions',
      level: 'should-not',
      statement:
        'Right-align `CardActions` or put the primary last in it, because the two parts differ on purpose: the bar is on the right with the primary last, the inline row is on the left with the primary first.',
    },
    {
      id: 'no-fake-media',
      level: 'should-not',
      statement:
        'Pad around a picture to fake `CardMedia`, or wrap it in `CardBody`, because the picture runs edge to edge, so it goes directly in the `Card`.',
    },
    {
      id: 'no-bevel',
      level: 'should-not',
      statement: 'Bevel a card.',
    },
    {
      id: 'no-nested-cards',
      level: 'should-not',
      statement: 'Nest cards.',
    },
    {
      id: 'no-wrapping-link',
      level: 'must-not',
      statement:
        'Make the whole card a link by wrapping it in an `a` element, because that puts clickable things inside a clickable thing.',
    },
  ],
}
