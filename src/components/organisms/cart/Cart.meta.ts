import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Cart',
  title: 'Cart',
  aliases: ['Shopping cart', 'Basket'],
  tier: 'organisms',
  slug: 'cart',
  summary:
    "The lines someone means to buy, with quantities, line totals and a subtotal that screen readers announce as it changes. Removing a line can be undone, and focus (where keyboard input goes) is never lost.",
  anatomy: [
    { part: 'Heading', description: "Names the cart. Focus lands here once it's empty." },
    {
      part: 'Line',
      description: 'Name (a link when it has an href), detail, unit price, quantity, line total and Remove.',
    },
    { part: 'Quantity', description: "A QuantityStepper named '{name} quantity', starting at 1." },
    { part: 'Remove', description: "A ghost icon button named 'Remove {name}'." },
    {
      part: 'Subtotal',
      description: "A status line visible only to screen readers (sr-only), plus a visual twin. Screen readers announce the status as it changes. The twin, in tabular figures, is what sighted readers see, and it's aria-hidden (hidden from screen readers) so nothing is announced twice.",
    },
    { part: 'Footer', description: 'Optional actions, such as Check out.' },
  ],
  props: [
    { name: 'lines', type: 'CartLine[]', description: "Required. The cart doesn't keep any lines of its own." },
    {
      name: 'onQuantityChange',
      type: '(id: string, quantity: number) => void',
      description: "Required. Called when a line's QuantityStepper changes.",
    },
    { name: 'onRemove', type: '(id: string) => void', description: 'Required. Called when Remove is pressed.' },
    {
      name: 'onRestore',
      type: '(line: CartLine, index: number) => void',
      description: 'Puts a removed line back at its old position. When you pass it, the removal toast offers Undo.',
    },
    { name: 'title', type: 'string', default: "'Cart'", description: "The heading's text, and the cart's accessible name (the name a screen reader announces)." },
    { name: 'headingLevel', type: '2 | 3 | 4', default: '2', description: "Match the page's heading outline." },
    { name: 'emptyMessage', type: 'string', default: "'Your cart is empty.'", description: 'Shown in place of the list.' },
    { name: 'footer', type: 'ReactNode', description: "Under the subtotal, such as a checkout button. Hidden while the cart's empty." },
    { name: 'currency', type: 'string', default: "'EUR'", description: 'Passed to formatMoney.' },
    { name: 'locale', type: 'string', default: "'en-IE'", description: 'Passed to formatMoney.' },
    {
      name: 'renderLink',
      type: '(props: LinkRenderProps) => ReactNode',
      default: 'a plain anchor',
      description: 'Draws a line name that has an href.',
    },
    { name: 'className', type: 'string', description: 'Merged with the root classes. Later Tailwind utilities win.' },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'The section.' },
  ],
  traits: [
    {
      id: 'headingLevel',
      traitType: 'variant',
      kind: 'enum',
      vocabulary: 'heading-level',
      description: 'Which heading element the cart title renders. The look stays the same at every level; pick the one that fits the page outline.',
      values: ['2', '3', '4'],
    },
  ],
  keyboard: [
    { key: 'Tab', does: "Moves through each line in turn: its name link (when it has an href), its quantity field and its Remove button, then on to what you pass in footer. The quantity's Decrease and Increase buttons are skipped, and leaving the field confirms a number you typed." },
    { key: 'ArrowUp', does: 'In a quantity field, raises the quantity by one, up to the line maximum (99 by default); the line total and the announced subtotal follow. Focus stays in the field.' },
    { key: 'ArrowDown', does: 'In a quantity field, lowers the quantity by one, never below 1; the line total and the announced subtotal follow. Focus stays in the field.' },
    { key: 'PageUp', does: 'In a quantity field, raises the quantity by ten, up to the line maximum. Focus stays in the field.' },
    { key: 'PageDown', does: 'In a quantity field, lowers the quantity by ten, never below 1. Focus stays in the field.' },
    { key: 'Home', does: 'In a quantity field, sets the quantity to 1, the lowest it can be. Focus stays in the field.' },
    { key: 'End', does: "In a quantity field, sets the quantity to the line's maximum (99 by default). Focus stays in the field." },
    { key: 'Enter', does: "On a name link, follows it. In a quantity field, confirms the number you typed, kept between 1 and the line's maximum; focus stays in the field. On Remove, removes the line and shows a toast; once your lines update, focus moves to the next line's Remove button, to the previous line's when the last line went, or to the cart heading when the cart is empty." },
    { key: 'Space', does: 'On Remove, removes the line as Enter does, when the key is released, and focus moves the same way. On a name link, Space scrolls the page instead, as on any link.' },
    { key: 'F8', does: 'Moves focus to the page toast region (the Toaster listens for F8), so you can reach Undo on the removal toast. Undo puts the line back and moves focus to its Remove button.' },
  ],
  whenToUse: [
    {
      level: 'should',
      statement: 'The lines someone means to buy, with quantities, line totals, a subtotal and removal that can be undone.',
    },
    {
      level: 'should-not',
      statement: 'Collecting shipping and payment.',
      alternatives: [
        { to: 'CheckoutForm', note: 'the person has chosen and is entering shipping and payment.' },
      ],
    },
  ],
  rules: [
    {
      id: 'prices-in-minor-units',
      level: 'must',
      statement: "Store prices in the currency's smallest unit (cents for EUR).",
    },
    {
      id: 'pass-on-restore',
      level: 'should',
      statement: 'Pass `onRestore`, so a removal can be undone.',
    },
    {
      id: 'sheet-on-narrow-screens',
      level: 'should',
      statement: 'Put the cart in a `Sheet` on narrow screens, where the Undo toast shows inside it.',
    },
    {
      id: 'undo-focus-stays-in-sheet',
      level: 'should',
      statement:
        "Expect Undo pressed inside a sheet to leave focus on the sheet's own toast list, inside its focus trap (the sheet keeps keyboard focus inside itself), never on the page body, because the page's cart is hidden and can't take it.",
      checks: [
        {
          kind: 'programmatic',
          href: 'src/components/organisms/cart/Cart.test.tsx',
          role: 'test',
          note: '"leaves focus in an open sheet when Undo there restores a line on the page behind it" fails if Undo moves focus into the hidden page cart; where in the sheet focus lands is not asserted',
        },
      ],
    },
    {
      id: 'remove-then-open-sheet',
      level: 'may',
      statement:
        'Remove a line on the page and then open a sheet, because the Undo toast moves into the sheet and still works there.',
    },
    {
      id: 'no-zero-quantity',
      level: 'should-not',
      statement: 'Let a quantity reach zero, because Remove is how a line leaves.',
    },
    {
      id: 'no-removal-behind-the-cart',
      level: 'must-not',
      statement: "Remove a line without telling the cart, because it's controlled and shows only the lines you pass in.",
    },
  ],
}
