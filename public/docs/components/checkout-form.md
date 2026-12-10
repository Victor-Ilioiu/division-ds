# CheckoutForm

> Shipping, delivery and payment in three steps, with the order summary beside them. It's a demo: no payment is ever taken, and the card fields say so.

- **Other names:** Checkout
- Organism. Source: `src/components/organisms/checkout-form/CheckoutForm.tsx`
- Rendered docs page: `/components/checkout-form`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A demo checkout, with shipping, delivery and payment in three steps beside the order summary.
- **SHOULD NOT** · Taking a real payment, since it is a demo and never charges.

### Similar components

- Use [Cart](cart.md) instead when the person is still choosing what to buy and how many.

## Import

```tsx
import { CheckoutForm, DELIVERY_OPTIONS } from 'src/components/organisms/checkout-form/CheckoutForm'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `lines` | `CartLine[]` |  | Required. What's being bought. The order summary lists them. |
| `countries` | `SelectOption[]` |  | Required. The options for the country Select. |
| `deliveryOptions` | `DeliveryOption[]` | `DELIVERY_OPTIONS` | Prices in the currency's smallest unit. Zero shows as Free. |
| `onPlaceOrder` | `(order: CheckoutOrder) => void \| { error: string } \| Promise<void \| { error: string }>` |  | Required. Gets the contact details, addresses, delivery id and total, and never a card field. If it rejects, an alert appears that lets the person try again, so the failure isn't lost. Resolving { error } shows that specific message in the same alert. |
| `headingLevel` | `2 \| 3` | `2` | The level of the 'Checkout' heading. Steps and the order summary sit one level below it, and never below ErrorSummary's own fixed h4 (level-4 heading). |
| `currency` | `string` | `'EUR'` | Passed to formatMoney. |
| `locale` | `string` | `'en-IE'` | Passed to formatMoney. |
| `className` | `string` |  | Merged with the root classes. Later Tailwind utilities win. |
| `ref` | `Ref<HTMLDivElement>` |  | The root. |

## Variants

Chosen by the caller. Every allowed value is listed; the first is the default.

### `headingLevel`

Which heading element the Checkout title renders. The steps and the order summary sit one level below it, so 3 is the lowest: below that they would drop under the error summary's fixed h4. The look stays the same.

| Value | Meaning | Use when |
|---|---|---|
| `2` (default) | Renders an h2 element, so the outline a screen reader lists puts it at level 2. | It sits directly under the page title. |
| `3` | Renders an h3 element, so the outline a screen reader lists puts it at level 3. | It sits inside a section that has an h2. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through the current step's form in order: the error summary entries after a failed Continue, the step's fields, then Back (from the second step on) and Continue, or Place order on the last step. The delivery options are one stop, on the chosen option or else the first. The step heading and the summary box take focus only when the form sends it there, and the order summary beside the form has no stops. |
| `Enter` | In a text field or on Continue, checks the step's fields: if one fails, focus moves to the error summary; if they pass, the next step shows with focus on its heading, and on the last step the order is placed. On Back, the previous step shows with focus on its heading. On an error summary entry, focus moves to that field. On a country field, opens its list. On a delivery option or the billing checkbox, nothing happens, as on native radios and checkboxes. While an order is being placed, and once it is placed, Back and Place order do nothing. |
| `Space` | On Continue, Place order or Back, does what Enter does, when the key is released. On the billing checkbox, ticks or clears it: cleared, the billing address fields appear right after it; ticked again, they are taken away. Focus stays on the checkbox. On a delivery option, chooses it. On a country field, opens its list. On an error summary entry, which is a link, Space scrolls the page instead. |
| `ArrowDown` | In the delivery options, moves focus to the next option and chooses it, wrapping from the last to the first; the total updates. On a country field, opens its list. |
| `ArrowUp` | In the delivery options, moves focus to the previous option and chooses it, wrapping from the first to the last; the total updates. On a country field, opens its list. |
| `ArrowRight` | In the delivery options, moves focus to the next option and chooses it, as ArrowDown does. |
| `ArrowLeft` | In the delivery options, moves focus to the previous option and chooses it, as ArrowUp does. |
| `Escape` | In an open country list, closes it without changing the country and returns focus to the country field. |

## Types and helpers

Exported beside the component, from the same file. Import a type with `import type { ... }`.

```ts
export type DeliveryOption = {
  id: string
  label: string
  detail: string
  /** In the currency's minor unit (cents for EUR). Zero shows as "Free". */
  price: number
}
```

```ts
export const DELIVERY_OPTIONS: DeliveryOption[] = [
  { id: 'standard', label: 'Standard', detail: '3 to 5 working days', price: 0 },
  { id: 'express', label: 'Express', detail: 'Next working day', price: 1200 },
]
```

```ts
export type CheckoutAddress = { line1: string; line2: string; city: string; postalCode: string; country: string }
```

```ts
/** What the form hands over. No card field ever leaves it, demo or not. */
export type CheckoutOrder = {
  email: string
  name: string
  phone: string
  shipping: CheckoutAddress
  deliveryId: string
  billing: CheckoutAddress | 'same-as-shipping'
  /** In the currency's minor unit: the lines plus delivery. */
  total: number
}
```

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### Three steps, a demo order

```tsx
const LINES: CartLine[] = [
  { id: 'kestrel-c', name: 'Kestrel C carbine replica', unitPrice: 13900, quantity: 1 },
  { id: 'prism-holo-sight', name: 'Prism holo sight', unitPrice: 4900, quantity: 2 },
  { id: 'beam-600', name: 'Beam 600 rail light', unitPrice: 2400, quantity: 1 },
]

const COUNTRIES = [
  { value: 'ie', label: 'Ireland' },
  { value: 'ro', label: 'Romania' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'es', label: 'Spain' },
]

const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms))

<CheckoutForm lines={LINES} countries={COUNTRIES} onPlaceOrder={() => wait(800).then(() => undefined)} headingLevel={3} />
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Pass the cart lines, so the order summary and the total come from the same numbers. (checkout-form#pass-cart-lines)
  - Checked by: the type checker, on `src/components/organisms/checkout-form/CheckoutForm.tsx` (TypeScript rejects a CheckoutForm without `lines`, and it takes no total of its own; that the lines are the cart's own is not checked).
- **MUST** · Keep the demo notice whenever the card fields are fake. (checkout-form#keep-demo-notice)
- **MUST** · Store prices in the currency's smallest unit (cents for EUR). (checkout-form#prices-in-minor-units)
- **SHOULD NOT** · Make the `Stepper` clickable, because Back and Continue move between steps. (checkout-form#no-clickable-stepper)
- **SHOULD NOT** · Ask for the billing address unless it's different from shipping. (checkout-form#no-billing-same-as-shipping)
- **SHOULD NOT** · Validate a card number in a demo, because nothing's charged. (checkout-form#no-card-validation-in-demo)

## Anatomy

- **Stepper**: Shows where the person is. It isn't clickable, so nobody can skip to a step whose fields don't exist yet.
- **Step heading**: Read as 'Step 2 of 3: Delivery' by a screen reader. Focus (where keyboard input goes) lands here on Continue and Back.
- **Error summary**: Lists the step's missing or wrong fields and takes focus. Each entry jumps to its field.
- **Delivery options**: A radio group with prices, and nothing picked in advance.
- **Billing**: Uses the shipping address by default. Unticking the box asks for a billing address.
- **Demo notice**: An info Alert above the card fields saying no payment is taken.
- **Order summary**: Lines, subtotal, delivery and total, formatted by formatMoney.
- **Confirmation**: A status line that's always on the page and confirms the order.
- **Placement alert**: Also always on the page. If onPlaceOrder rejects, or resolves { error } with a specific message, this alert says so, instead of the button just quietly stopping being busy. Everything already typed stays put for another try.
