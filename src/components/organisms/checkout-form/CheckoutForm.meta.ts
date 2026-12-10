import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'CheckoutForm',
  title: 'Checkout form',
  aliases: ['Checkout'],
  tier: 'organisms',
  slug: 'checkout-form',
  summary:
    "Shipping, delivery and payment in three steps, with the order summary beside them. It's a demo: no payment is ever taken, and the card fields say so.",
  anatomy: [
    { part: 'Stepper', description: "Shows where the person is. It isn't clickable, so nobody can skip to a step whose fields don't exist yet." },
    { part: 'Step heading', description: "Read as 'Step 2 of 3: Delivery' by a screen reader. Focus (where keyboard input goes) lands here on Continue and Back." },
    { part: 'Error summary', description: "Lists the step's missing or wrong fields and takes focus. Each entry jumps to its field." },
    { part: 'Delivery options', description: 'A radio group with prices, and nothing picked in advance.' },
    { part: 'Billing', description: 'Uses the shipping address by default. Unticking the box asks for a billing address.' },
    { part: 'Demo notice', description: 'An info Alert above the card fields saying no payment is taken.' },
    { part: 'Order summary', description: 'Lines, subtotal, delivery and total, formatted by formatMoney.' },
    { part: 'Confirmation', description: "A status line that's always on the page and confirms the order." },
    {
      part: 'Placement alert',
      description:
        "Also always on the page. If onPlaceOrder rejects, or resolves { error } with a specific message, this alert says so, instead of the button just quietly stopping being busy. Everything already typed stays put for another try.",
    },
  ],
  props: [
    { name: 'lines', type: 'CartLine[]', description: "Required. What's being bought. The order summary lists them." },
    { name: 'countries', type: 'SelectOption[]', description: 'Required. The options for the country Select.' },
    { name: 'deliveryOptions', type: 'DeliveryOption[]', default: 'DELIVERY_OPTIONS', description: "Prices in the currency's smallest unit. Zero shows as Free." },
    {
      name: 'onPlaceOrder',
      type: '(order: CheckoutOrder) => void | { error: string } | Promise<void | { error: string }>',
      description:
        "Required. Gets the contact details, addresses, delivery id and total, and never a card field. If it rejects, an alert appears that lets the person try again, so the failure isn't lost. Resolving { error } shows that specific message in the same alert.",
    },
    { name: 'headingLevel', type: '2 | 3', default: '2', description: "The level of the 'Checkout' heading. Steps and the order summary sit one level below it, and never below ErrorSummary's own fixed h4 (level-4 heading)." },
    { name: 'currency', type: 'string', default: "'EUR'", description: 'Passed to formatMoney.' },
    { name: 'locale', type: 'string', default: "'en-IE'", description: 'Passed to formatMoney.' },
    { name: 'className', type: 'string', description: 'Merged with the root classes. Later Tailwind utilities win.' },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'The root.' },
  ],
  traits: [
    {
      id: 'headingLevel',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description:
        'Which heading element the Checkout title renders. The steps and the order summary sit one level below it, so 3 is the lowest: below that they would drop under the error summary\'s fixed h4. The look stays the same.',
      values: ['2', '3'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves through the current step's form in order: the error summary entries after a failed Continue, the step's fields, then Back (from the second step on) and Continue, or Place order on the last step. The delivery options are one stop, on the chosen option or else the first. The step heading and the summary box take focus only when the form sends it there, and the order summary beside the form has no stops." },
    { key: 'Enter', does: "In a text field or on Continue, checks the step's fields: if one fails, focus moves to the error summary; if they pass, the next step shows with focus on its heading, and on the last step the order is placed. On Back, the previous step shows with focus on its heading. On an error summary entry, focus moves to that field. On a country field, opens its list. On a delivery option or the billing checkbox, nothing happens, as on native radios and checkboxes. While an order is being placed, and once it is placed, Back and Place order do nothing." },
    { key: 'Space', does: 'On Continue, Place order or Back, does what Enter does, when the key is released. On the billing checkbox, ticks or clears it: cleared, the billing address fields appear right after it; ticked again, they are taken away. Focus stays on the checkbox. On a delivery option, chooses it. On a country field, opens its list. On an error summary entry, which is a link, Space scrolls the page instead.' },
    { key: 'ArrowDown', does: 'In the delivery options, moves focus to the next option and chooses it, wrapping from the last to the first; the total updates. On a country field, opens its list.' },
    { key: 'ArrowUp', does: 'In the delivery options, moves focus to the previous option and chooses it, wrapping from the first to the last; the total updates. On a country field, opens its list.' },
    { key: 'ArrowRight', does: 'In the delivery options, moves focus to the next option and chooses it, as ArrowDown does.' },
    { key: 'ArrowLeft', does: 'In the delivery options, moves focus to the previous option and chooses it, as ArrowUp does.' },
    { key: 'Escape', does: 'In an open country list, closes it without changing the country and returns focus to the country field.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'A demo checkout, with shipping, delivery and payment in three steps beside the order summary.',
    },
    { level: 'should-not', statement: 'Taking a real payment, since it is a demo and never charges.' },
  ],
  alternatives: [
    { to: 'Cart', note: 'the person is still choosing what to buy and how many.' },
  ],
  rules: [
    {
      id: 'pass-cart-lines',
      level: 'must',
      statement: 'Pass the cart lines, so the order summary and the total come from the same numbers.',
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/organisms/checkout-form/CheckoutForm.tsx',
          note: 'TypeScript rejects a CheckoutForm without `lines`, and it takes no total of its own; that the lines are the cart\'s own is not checked',
        },
      ],
    },
    {
      id: 'keep-demo-notice',
      level: 'must',
      statement: 'Keep the demo notice whenever the card fields are fake.',
    },
    {
      id: 'prices-in-minor-units',
      level: 'must',
      statement: "Store prices in the currency's smallest unit (cents for EUR).",
    },
    {
      id: 'no-clickable-stepper',
      level: 'should-not',
      statement: 'Make the `Stepper` clickable, because Back and Continue move between steps.',
    },
    {
      id: 'no-billing-same-as-shipping',
      level: 'should-not',
      statement: "Ask for the billing address unless it's different from shipping.",
    },
    {
      id: 'no-card-validation-in-demo',
      level: 'should-not',
      statement: "Validate a card number in a demo, because nothing's charged.",
    },
  ],
}
