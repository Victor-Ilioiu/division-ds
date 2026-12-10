# ProductCard

> One product as one link. Clicking anywhere on the card opens it, Add to cart stays a separate control, and a grid of cards adapts to the space it's given.

- **Other names:** Product tile
- **Also on this page:** `ProductGrid`
- Organism. Source: `src/components/organisms/product-card/ProductCard.tsx`
- Rendered docs page: `/components/product-card`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · One product in a shop grid, where the whole card opens it and Add to cart sits on it.
- **SHOULD NOT** · A general content panel. Use [Card](card.md) instead when the item is not a product for sale.

## Import

```tsx
import { ProductCard, ProductGrid } from 'src/components/organisms/product-card/ProductCard'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `product (ProductCard)` | `Product` |  | Required. id, name, href and price (in the currency's minor unit, so cents for EUR). rating, image, badge and soldOut are optional. |
| `onAddToCart` | `(product: Product) => void` |  | Draws Add to cart. Leave it out for a card that only links to the product. |
| `headingLevel` | `2 \| 3 \| 4` | `3` | Pick the level that fits the page's heading outline. |
| `currency` | `string` | `'EUR'` | Passed to formatMoney. |
| `locale` | `string` | `'en-IE'` | Passed to formatMoney. |
| `renderLink` | `(props: LinkRenderProps) => ReactNode` | `a plain anchor` | Draws the name's link. It must pass className through, because that class carries the stretched click area and the focus ring. |
| `renderMedia` | `(product: Product) => ReactNode` | `the product's image, 4:3, cover` | Draws the picture instead of the image or the placeholder, for example a staged cutout. Keep the 4:3 box and keep it decorative. The badge still sits over it. |
| `className (ProductCard)` | `string` |  | Merged with the root classes. Later Tailwind utilities win. |
| `ref (ProductCard)` | `Ref<HTMLElement>` |  | Points at the article element. |
| `products (Grid)` | `Product[]` |  | Required. |
| `label (Grid)` | `string` |  | Required. The list's accessible name, the name a screen reader announces for it. |
| `emptyMessage (Grid)` | `string` | `'No products match.'` | Announced by a status message that's always on the page when products is empty. The list itself keeps rendering (so its ref stays stable), but it's hidden while there's nothing in it. |
| `className (Grid)` | `string` |  | Merged with the list's own classes. Later Tailwind utilities win. |
| `ref (Grid)` | `Ref<HTMLUListElement>` |  | Points at the list element. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `headingLevel` on `ProductCard`, `ProductGrid`

Which heading element the product name renders. ProductGrid passes it to every card. The look stays the same at every level; pick the one that fits the page outline.

| Value | Meaning | Use when |
|---|---|---|
| `3` (default) | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `2` | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves to the product's name link (its focus ring is drawn round the whole card), then to Add to cart when onAddToCart is given, then on to the next card. A sold-out product's button is disabled and skipped. |
| `Enter` | On the name link, follows it to the product. On Add to cart, runs onAddToCart with the product; focus stays on the button. |
| `Space` | On Add to cart, does what Enter does, when the key is released, and focus stays on the button. On the name link, Space scrolls the page instead, as on any link. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type Product = {
  id: string
  name: string
  href: string
  /** In the currency's minor unit (cents for EUR). */
  price: number
  /** The price before a sale, in the currency's minor unit (cents for EUR): struck through, and
   *  read as "was". */
  compareAtPrice?: number
  rating?: { value: number; count: number }
  /** Without one, the card draws a decorative placeholder. `alt` defaults to '': the title names
   *  the product. */
  image?: { src: string; alt?: string }
  /** A short solid tag, e.g. "New" or "Sale". */
  badge?: string
  soldOut?: boolean
}
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### One product

```tsx
const REPLICA: Product = {
  id: 'kestrel-k',
  name: 'Kestrel K compact replica',
  href: '#kestrel-k',
  price: 12900,
  compareAtPrice: 14900,
  rating: { value: 4.5, count: 128 },
  badge: 'Sale',
}

function OneProductExample() {
  const { toast } = useToast()
  return (
    <div className="max-w-xs">
      <ProductCard
        product={REPLICA}
        headingLevel={4}
        onAddToCart={product => toast({ title: 'Added to cart', description: product.name, tone: 'ok' })}
      />
    </div>
  )
}

<OneProductExample />
```

### A grid

```tsx
const RANGE: Product[] = [
  { id: 'kestrel-c', name: 'Kestrel C carbine replica', href: '#kestrel-c', price: 13900, rating: { value: 4.5, count: 212 } },
  { id: 'prism-holo-sight', name: 'Prism holo sight', href: '#prism-holo-sight', price: 4900, badge: 'New' },
  { id: 'speed-loader', name: 'Speed loader, 150 BBs', href: '#speed-loader', price: 790, rating: { value: 4, count: 87 } },
  { id: 'kestrel-l', name: 'Kestrel L rifle replica', href: '#kestrel-l', price: 15900, soldOut: true },
  { id: 'bbs-028', name: 'Precision BBs 0.28 g, 2,700', href: '#bbs-028', price: 590 },
  { id: 'field-goggles', name: 'Field goggles', href: '#field-goggles', price: 3400, compareAtPrice: 3900, badge: 'Sale' },
]

function AGridExample() {
  const { toast } = useToast()
  return (
    <ProductGrid
      label="Hexline range"
      products={RANGE}
      headingLevel={4}
      onAddToCart={product => toast({ title: 'Added to cart', description: product.name, tone: 'ok' })}
    />
  )
}

<AGridExample />
```

### A custom picture through renderMedia

```tsx
const STAGED: Product = { id: 'harrier-lr', name: 'Harrier LR bolt-action replica', href: '#harrier-lr', price: 17900, rating: { value: 4.5, count: 37 } }

<div className="max-w-xs">
  <ProductCard
    product={STAGED}
    headingLevel={4}
    renderMedia={product => (
      <div aria-hidden="true" className="flex aspect-[4/3] items-center justify-center bg-[var(--color-surface-sunken)] p-4">
        <img src={`/media/products/cutout/${product.id}-640.webp`} alt="" loading="lazy" className="max-h-full w-full object-contain" />
      </div>
    )}
  />
</div>
```

### Nothing matches

```tsx
<ProductGrid label="Hexline range, filtered" products={[]} emptyMessage="No products match these filters." />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Store prices in the currency's minor unit (cents for EUR), because the card formats them. (product-card#minor-unit-prices)
- **MUST** · Pass `headingLevel` so the names fit the page's heading outline. (product-card#heading-level)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line, where the card names have to continue the outline; nothing automated, since `headingLevel` defaults to 3).
- **SHOULD** · Give the grid a `label` that says what it holds. (product-card#label-grid)
  - Checked by: the type checker, on `src/components/organisms/product-card/ProductCard.tsx` (TypeScript rejects a `ProductGrid` with no `label`; it does not read whether the label says what the grid holds).
- **SHOULD NOT** · Colour the price, because it is `text.primary`. (product-card#no-price-colour)
- **SHOULD NOT** · Write alt text (the image description for screen readers) that repeats the name. (product-card#no-alt-repeating-name)
- **MUST NOT** · Put another link or button in the card body, because only Add to cart sits above the stretched link. (product-card#no-second-action)

## Anatomy

- **Image**: Optional. Without one, there's a decorative placeholder. renderMedia can draw something else in the same box.
- **Badge**: Optional. A short solid tag over the corner of the picture, like New or Sale. It sits outside the text flow, so names line up along a row of cards.
- **Name**: The heading, and the link. Its click area and its focus ring (the outline keyboard users see) cover the whole card.
- **Rating**: Optional. Screen readers hear the stars as 'rated 4.5 out of 5', and the review count is plain text.
- **Price**: In text.primary, with tabular (equal-width) figures. A sale adds the old price struck through, which screen readers hear as "was".
- **Add to cart**: A secondary button (a grid repeats it on every card, and a page has at most one primary). Sits above the link as its own target, and it's named after the product.
