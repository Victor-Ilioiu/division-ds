# Card

> A surface that groups related content. It gets the crosshair corners, the visual mark this system uses for a frame around several things. It never gets the cut corner, because cards hold buttons.

- **Other names:** Tile
- Molecule. Source: `src/components/molecules/card/Card.tsx`
- Rendered docs page: `/components/card`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · Related content with a title, a body and actions, grouped on one surface.
- **SHOULD** · One item in a grid whose whole surface is one link, set `interactive`.
- **SHOULD NOT** · A card inside another card, since cards do not nest.
- **SHOULD NOT** · Framing content with no title, body or footer, such as a feature tile. Use [Panel](panel.md) instead when the content has no header, body and footer of its own.

### Similar components

- Use [ProductCard](product-card.md) instead when the item is a product in a shop grid, with a price and Add to cart.

## Import

```tsx
import { Card, CardActions, CardBody, CardDescription, CardFooter, CardHeader, CardMedia, CardTitle, cardLinkClass } from 'src/components/molecules/card/Card'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `as` | `'article' \| 'section' \| 'div'` | `'article'` | article for an item that stands on its own, section for a group inside a page, div for neither. |
| `interactive` | `boolean` | `false` | Says the whole card is one click target, through a link or button stretched over it. Adds the hover and focus border and a 4px lift. It adds no role and no Tab stop: the link inside is still the control. |
| `level (CardTitle)` | `2 \| 3 \| 4` | `3` | The heading level, set on CardTitle only. Card itself takes no level. The page decides its own outline. |
| `src (CardMedia)` | `string` |  | The picture, drawn with object-cover (it fills the box and crops the overflow) and loaded lazily (only when it's about to scroll into view). Leave it out to show CardMedia's children instead, such as a placeholder. |
| `alt (CardMedia)` | `string` | `''` | The alt text screen readers read for the picture. Empty by default: the picture is decorative because the card title already names it. Write real text only when the picture says something the title doesn't. |
| `aspect (CardMedia)` | `'16/9' \| '4/3' \| '1/1'` | `'16/9'` | The shape of the box the picture is cropped to. |
| `className` | `string` |  | Merged onto any part. |
| `...rest` | `HTMLAttributes<...>` |  | Standard HTML attributes on every part, except aria-labelledby on Card: the Card points that at its CardTitle itself, and the types won't accept one passed in. Give CardTitle an id only if something else needs it. |
| `ref` | `Ref<HTMLElement>` |  | Passed through to the Card root DOM element. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `as`

Which element the card renders as its root. The look stays the same. An article or section is named by its CardTitle automatically.

| Value | Meaning | Use when |
|---|---|---|
| `article` (default) | A self-contained item that would make sense on its own, announced as an article. | It is one entry in a feed or a grid: a post, a product, a comment. |
| `section` | A themed part of the page, a region when it has a heading. | It groups a part of the page that has its own heading. |
| `div` | A plain container with no meaning of its own, and no name from its title. | The card is neither a self-contained item nor a section of the page. |

### `aspect` on `CardMedia`

The shape of the box the picture is cropped to. The picture fills it and the overflow is cut off.

| Value | Meaning | Use when |
|---|---|---|
| `16/9` (default) | A wide box, sixteen units across for every nine down. | Photos, screenshots and video stills, which are usually wide. |
| `4/3` | A slightly wide box, four across for every three down. | Product shots or pictures that lose too much at 16/9. |
| `1/1` | A square box, as wide as it is tall. | Logos, avatars or items shown in a grid of equal tiles. |

### `level` on `CardTitle`

Which heading element it renders. The look stays the same at every level; pick the level that fits the page outline, one below the heading the component sits under.

| Value | Meaning | Use when |
|---|---|---|
| `3` (default) | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `2` | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |

### On or off

Boolean props, off by default unless the props table says otherwise.

| Prop | When true | Use when |
|---|---|---|
| `interactive` | Marks the whole card as one click target: the border takes the signal accent and the card lifts 4px on hover and while something inside has keyboard focus. Adds no role, no tab stop and no click handler. | The card holds a link or button stretched over it, so a click anywhere does something, as on ProductCard or a category tile. Never on a card that is not a click target. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves focus through the buttons and links you put in the card, in order. The card itself is never a stop, interactive or not. In an interactive card, focus on anything inside lights its border and lifts it 4px (the lift is left out with reduced motion), and a title link with cardLinkClass draws its focus ring around the whole card. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
/** The stretched link an interactive card needs, for the `a` (or button) in its title: the link
 *  is the name's own, its `::after` covers the card, and the focus ring is drawn there, around the
 *  whole card. The shape ProductCard uses. Exported so a consumer never copies the string. */
export const cardLinkClass =
  "outline-none hover:underline underline-offset-2 after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[var(--color-focus-ring)]"
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Depot

```tsx
function Depot({ title = 'North field depot' }: { title?: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Open until 18:00.</CardDescription>
      </CardHeader>
      <CardBody>Twelve kits ready for collection.</CardBody>
      <CardFooter>
        <Button size="sm" variant="ghost">
          Details
        </Button>
        <Button size="sm">Collect</Button>
      </CardFooter>
    </Card>
  )
}

<div className="max-w-sm w-full">
  <Depot />
</div>
```

### With an image: edge to edge, no padding around it. The title already names the picture, so its alt text (the description a screen reader reads out) is empty

```tsx
<div className="max-w-sm w-full">
  <Card>
    <CardMedia src="/media/hero-poster-960.webp" aspect="16/9" />
    <CardHeader className="pt-5">
      <CardTitle>Range hall depot</CardTitle>
      <CardDescription>Open until 18:00.</CardDescription>
    </CardHeader>
    <CardBody>Twelve kits ready for collection.</CardBody>
  </Card>
</div>
```

### A row of three

```tsx
function Depot({ title = 'North field depot' }: { title?: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Open until 18:00.</CardDescription>
      </CardHeader>
      <CardBody>Twelve kits ready for collection.</CardBody>
      <CardFooter>
        <Button size="sm" variant="ghost">
          Details
        </Button>
        <Button size="sm">Collect</Button>
      </CardFooter>
    </Card>
  )
}

<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
  <Depot title="West site depot" />
  <Card>
    <CardHeader>
      <CardTitle>South gate depot</CardTitle>
      <CardDescription>Open until 20:00.</CardDescription>
    </CardHeader>
    <CardBody>Four kits ready for collection, three on order.</CardBody>
    <CardFooter>
      <Button size="sm" variant="ghost">
        Details
      </Button>
      <Button size="sm">Collect</Button>
    </CardFooter>
  </Card>
  <Card>
    <CardHeader>
      <CardTitle>Harbour depot</CardTitle>
      <CardDescription>Closed today.</CardDescription>
    </CardHeader>
    <CardBody>Nothing ready. Next opening tomorrow, 08:00.</CardBody>
    <CardFooter>
      <Button size="sm" variant="secondary">
        Notify me
      </Button>
    </CardFooter>
  </Card>
</div>
```

### Actions inside the content, no action bar: left-aligned, primary first, secondary after

```tsx
<div className="max-w-sm w-full">
  <Card>
    <CardHeader>
      <CardTitle>Marsh depot</CardTitle>
      <CardDescription>Open until 17:00.</CardDescription>
    </CardHeader>
    <CardBody>
      Twelve kits ready for collection. Bring your booking number.
      <CardActions>
        <Button size="sm">Collect</Button>
        <Button size="sm" variant="secondary">
          Details
        </Button>
      </CardActions>
    </CardBody>
  </Card>
</div>
```

### Interactive: the whole card is one link. Hover over it, or press Tab to reach it

```tsx
function DepotLink({ title, note, href }: { title: string; note: string; href: string }) {
  return (
    <Card interactive className="h-full">
      <CardBody className="flex flex-col gap-1">
        <CardTitle>
          <a href={href} className={cardLinkClass}>
            {title}
          </a>
        </CardTitle>
        <CardDescription>{note}</CardDescription>
      </CardBody>
    </Card>
  )
}

<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
  <DepotLink title="Ridge depot" note="Open until 18:00. Twelve kits ready." href="#ridge-depot" />
  <DepotLink title="Quarry depot" note="Open until 20:00. Four kits ready." href="#quarry-depot" />
  <DepotLink title="Mill depot" note="Closed today. Opens tomorrow, 08:00." href="#mill-depot" />
</div>
```

### As a section

```tsx
<div className="max-w-sm w-full">
  <Card as="section">
    <CardHeader>
      <CardTitle level={2}>Totals</CardTitle>
      <CardDescription>This week, all depots.</CardDescription>
    </CardHeader>
    <CardBody>128 kits collected, 6 outstanding.</CardBody>
  </Card>
</div>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Highlight or select a `Card` by setting its border inline with a token, as `style={{ border: '2px solid var(--color-accent-signal-fill)' }}`, because a border utility class does not win against the panel's own border. (division-ds#card-border-inline)
- **MUST** · Give every card a title, even a short one, because it names the card for screen readers. (card#title-every-card)
- **MUST** · Make the click target a real link stretched over the card from its title, so the name, the focus ring and middle-click all belong to the link. (card#stretched-title-link)
- **SHOULD** · Put actions in `CardFooter` when the card ends in an action bar, a right-aligned row with the gap between buttons already set and the primary last; a `fullWidth` button fills it. (card#footer-for-action-bar)
- **SHOULD** · Put actions in `CardActions`, inside `CardBody`, when the button belongs to the text above it and there should be no bar, with the primary first and then the secondary. (card#card-actions-for-inline-buttons)
- **SHOULD** · Put a secondary or ghost button (Details, Cancel) beside a card's primary button, unless the card really has only one action. (card#secondary-beside-primary)
- **SHOULD** · Put `CardMedia` first in the card, and give a row of cards the same `aspect`, so the titles line up. (card#media-first-same-aspect)
- **SHOULD** · Give every card in a row the same parts, so they line up. (card#same-parts-in-a-row)
- **SHOULD** · Use `section` for a group inside a page and `article` for an item that stands on its own. (card#section-or-article)
- **SHOULD** · Set `interactive` only on a card whose whole surface is one link, such as a product or a category tile, because the lit border promises that a click anywhere does something. (card#interactive-only-whole-link)
- **SHOULD NOT** · Add your own hover border, lift or glow to a card, because there's one prop and one treatment, so every clickable card responds the same way. (card#no-own-hover-treatment)
- **SHOULD NOT** · Clip an interactive card, because it lifts 4px and its crosshair arms reach 5px outside it; `Carousel` leaves that room by itself. (card#no-clipping-interactive)
- **SHOULD NOT** · Put `CardActions` and `CardFooter` in the same card, because two places to act, with opposite alignment and order, read as two different decisions. (card#no-actions-and-footer)
- **SHOULD NOT** · Right-align `CardActions` or put the primary last in it, because the two parts differ on purpose: the bar is on the right with the primary last, the inline row is on the left with the primary first. (card#no-right-aligned-actions)
- **SHOULD NOT** · Pad around a picture to fake `CardMedia`, or wrap it in `CardBody`, because the picture runs edge to edge, so it goes directly in the `Card`. (card#no-fake-media)
- **SHOULD NOT** · Bevel a card. (card#no-bevel)
- **SHOULD NOT** · Nest cards. (card#no-nested-cards)
- **MUST NOT** · Make the whole card a link by wrapping it in an `a` element, because that puts clickable things inside a clickable thing. (card#no-wrapping-link)

### Example: division-ds#card-border-inline

MUST · Highlight or select a `Card` by setting its border inline with a token, as `style={{ border: '2px solid var(--color-accent-signal-fill)' }}`, because a border utility class does not win against the panel's own border.

Wrong:

```tsx
<Card className="border-2 border-[var(--color-accent-signal-fill)]">
```

Right:

```tsx
<Card style={{ border: '2px solid var(--color-accent-signal-fill)' }}>
```

## Anatomy

- **Card**: The root. An article element by default, named by its title. Uses the .panel and .crosshair classes.
- **Interactive state**: Only with interactive. On hover, and while anything inside has keyboard focus, the thin border turns accent.signal.fill and the whole card slides up 4px (four pixels). It slides back down when the pointer leaves or focus moves on. It's a CSS transform, so nothing around it moves. When someone has turned on reduced motion (prefers-reduced-motion), the border still changes but the card doesn't move.
- **CardMedia**: A picture across the full width of the card, flush with the top and side edges inside the border, cropped to an aspect ratio. It's the first child, before CardHeader or CardBody. Without a src, its children fill the box instead (a placeholder).
- **CardHeader**: Groups the title and description.
- **CardTitle**: A heading at whatever level the page needs, 3 by default.
- **CardDescription**: A short secondary line under the title.
- **CardBody**: Grows to fill the space, so the footers in a row of cards line up.
- **CardFooter**: The action bar: right-aligned, with the primary button last (rightmost), above a thin line that runs edge to edge. It's where a task ends, the same position as DialogFooter.
- **CardActions**: Actions inside the content, placed in CardBody after the text. A row that wraps, left-aligned, primary first and secondary after it, with no line and no bar. It's on the left because people read a body down its left edge, so the button stays next to the text it acts on at any card width.
