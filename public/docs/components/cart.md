# Cart

> The lines someone means to buy, with quantities, line totals and a subtotal that screen readers announce as it changes. Removing a line can be undone, and focus (where keyboard input goes) is never lost.

- **Other names:** Shopping cart, Basket
- Organism. Source: `src/components/organisms/cart/Cart.tsx`
- Rendered docs page: `/components/cart`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · The lines someone means to buy, with quantities, line totals, a subtotal and removal that can be undone.
- **SHOULD NOT** · Collecting shipping and payment. Use [CheckoutForm](checkout-form.md) instead when the person has chosen and is entering shipping and payment.

## Import

```tsx
import { Cart } from 'src/components/organisms/cart/Cart'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `lines` | `CartLine[]` |  | Required. The cart doesn't keep any lines of its own. |
| `onQuantityChange` | `(id: string, quantity: number) => void` |  | Required. Called when a line's QuantityStepper changes. |
| `onRemove` | `(id: string) => void` |  | Required. Called when Remove is pressed. |
| `onRestore` | `(line: CartLine, index: number) => void` |  | Puts a removed line back at its old position. When you pass it, the removal toast offers Undo. |
| `title` | `string` | `'Cart'` | The heading's text, and the cart's accessible name (the name a screen reader announces). |
| `headingLevel` | `2 \| 3 \| 4` | `2` | Match the page's heading outline. |
| `emptyMessage` | `string` | `'Your cart is empty.'` | Shown in place of the list. |
| `footer` | `ReactNode` |  | Under the subtotal, such as a checkout button. Hidden while the cart's empty. |
| `currency` | `string` | `'EUR'` | Passed to formatMoney. |
| `locale` | `string` | `'en-IE'` | Passed to formatMoney. |
| `renderLink` | `(props: LinkRenderProps) => ReactNode` | `a plain anchor` | Draws a line name that has an href. |
| `className` | `string` |  | Merged with the root classes. Later Tailwind utilities win. |
| `ref` | `Ref<HTMLElement>` |  | The section. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `headingLevel`

Which heading element the cart title renders. The look stays the same at every level; pick the one that fits the page outline.

| Value | Meaning | Use when |
|---|---|---|
| `2` (default) | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `3` | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |
| `4` | Renders an h4 element, so the outline a screen reader lists puts it at level 4. | It sits inside a subsection that has an h3. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through each line in turn: its name link (when it has an href), its quantity field and its Remove button, then on to what you pass in footer. The quantity's Decrease and Increase buttons are skipped, and leaving the field confirms a number you typed. |
| `ArrowUp` | In a quantity field, raises the quantity by one, up to the line maximum (99 by default); the line total and the announced subtotal follow. Focus stays in the field. |
| `ArrowDown` | In a quantity field, lowers the quantity by one, never below 1; the line total and the announced subtotal follow. Focus stays in the field. |
| `PageUp` | In a quantity field, raises the quantity by ten, up to the line maximum. Focus stays in the field. |
| `PageDown` | In a quantity field, lowers the quantity by ten, never below 1. Focus stays in the field. |
| `Home` | In a quantity field, sets the quantity to 1, the lowest it can be. Focus stays in the field. |
| `End` | In a quantity field, sets the quantity to the line's maximum (99 by default). Focus stays in the field. |
| `Enter` | On a name link, follows it. In a quantity field, confirms the number you typed, kept between 1 and the line's maximum; focus stays in the field. On Remove, removes the line and shows a toast; once your lines update, focus moves to the next line's Remove button, to the previous line's when the last line went, or to the cart heading when the cart is empty. |
| `Space` | On Remove, removes the line as Enter does, when the key is released, and focus moves the same way. On a name link, Space scrolls the page instead, as on any link. |
| `F8` | Moves focus to the page toast region (the Toaster listens for F8), so you can reach Undo on the removal toast. Undo puts the line back and moves focus to its Remove button. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type CartLine = {
  /** Unique within lines: rows are keyed by it, and callbacks identify lines by it. */
  id: string
  name: string
  href?: string
  /** Size, colour and the like: "Size M · Ember". */
  detail?: string
  /** In the currency's minor unit (cents for EUR). */
  unitPrice: number
  quantity: number
  /** @default 99 */
  maxQuantity?: number
}
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### In the page

```tsx
const LINES: CartLine[] = [
  { id: 'kestrel-c', name: 'Kestrel C carbine replica', href: '#kestrel-c', detail: 'Black', unitPrice: 13900, quantity: 1 },
  {
    id: 'prism-holo-sight',
    name: 'Prism holo sight',
    href: '#prism-holo-sight',
    unitPrice: 4900,
    quantity: 2,
  },
  { id: 'beam-600', name: 'Beam 600 rail light', href: '#beam-600', unitPrice: 2400, quantity: 1 },
]

function useCart(initial: CartLine[]) {
  const [lines, setLines] = useState(initial)
  return {
    lines,
    onQuantityChange: (id: string, quantity: number) =>
      setLines(all => all.map(line => (line.id === id ? { ...line, quantity } : line))),
    onRemove: (id: string) => setLines(all => all.filter(line => line.id !== id)),
    onRestore: (line: CartLine, index: number) => setLines(all => [...all.slice(0, index), line, ...all.slice(index)]),
  }
}

function InThePageExample() {
  const cart = useCart(LINES)
  return <Cart {...cart} title="Cart" headingLevel={4} footer={<Button>Check out</Button>} />
}

<InThePageExample />
```

### In a sheet

```tsx
const LINES: CartLine[] = [
  { id: 'kestrel-c', name: 'Kestrel C carbine replica', href: '#kestrel-c', detail: 'Black', unitPrice: 13900, quantity: 1 },
  {
    id: 'prism-holo-sight',
    name: 'Prism holo sight',
    href: '#prism-holo-sight',
    unitPrice: 4900,
    quantity: 2,
  },
  { id: 'beam-600', name: 'Beam 600 rail light', href: '#beam-600', unitPrice: 2400, quantity: 1 },
]

function useCart(initial: CartLine[]) {
  const [lines, setLines] = useState(initial)
  return {
    lines,
    onQuantityChange: (id: string, quantity: number) =>
      setLines(all => all.map(line => (line.id === id ? { ...line, quantity } : line))),
    onRemove: (id: string) => setLines(all => all.filter(line => line.id !== id)),
    onRestore: (line: CartLine, index: number) => setLines(all => [...all.slice(0, index), line, ...all.slice(index)]),
  }
}

function InASheetExample() {
  const cart = useCart(LINES)
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary">Open cart</Button>
      </SheetTrigger>
      <SheetContent title="Your cart">
        <Cart {...cart} title="Items" headingLevel={3} footer={<Button>Check out</Button>} />
      </SheetContent>
    </Sheet>
  )
}

<InASheetExample />
```

### Empty

```tsx
<Cart lines={[]} onQuantityChange={() => {}} onRemove={() => {}} headingLevel={4} title="Saved for later" />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Store prices in the currency's smallest unit (cents for EUR). (cart#prices-in-minor-units)
- **SHOULD** · Pass `onRestore`, so a removal can be undone. (cart#pass-on-restore)
- **SHOULD** · Put the cart in a `Sheet` on narrow screens, where the Undo toast shows inside it. (cart#sheet-on-narrow-screens)
- **SHOULD** · Expect Undo pressed inside a sheet to leave focus on the sheet's own toast list, inside its focus trap (the sheet keeps keyboard focus inside itself), never on the page body, because the page's cart is hidden and can't take it. (cart#undo-focus-stays-in-sheet)
  - Checked by: test `src/components/organisms/cart/Cart.test.tsx` ("leaves focus in an open sheet when Undo there restores a line on the page behind it" fails if Undo moves focus into the hidden page cart; where in the sheet focus lands is not asserted).
- **MAY** · Remove a line on the page and then open a sheet, because the Undo toast moves into the sheet and still works there. (cart#remove-then-open-sheet)
- **SHOULD NOT** · Let a quantity reach zero, because Remove is how a line leaves. (cart#no-zero-quantity)
- **MUST NOT** · Remove a line without telling the cart, because it's controlled and shows only the lines you pass in. (cart#no-removal-behind-the-cart)

## Anatomy

- **Heading**: Names the cart. Focus lands here once it's empty.
- **Line**: Name (a link when it has an href), detail, unit price, quantity, line total and Remove.
- **Quantity**: A QuantityStepper named '{name} quantity', starting at 1.
- **Remove**: A ghost icon button named 'Remove {name}'.
- **Subtotal**: A status line visible only to screen readers (sr-only), plus a visual twin. Screen readers announce the status as it changes. The twin, in tabular figures, is what sighted readers see, and it's aria-hidden (hidden from screen readers) so nothing is announced twice.
- **Footer**: Optional actions, such as Check out.
