import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Navbar',
  title: 'Navbar',
  aliases: ['Top bar', 'App bar', 'Navigation bar'],
  tier: 'organisms',
  slug: 'navbar',
  summary:
    "The top of a page: the brand, the main links and a few actions. When its container gets narrow, the links move into a menu sheet. Nothing gets cut off, and nothing is hidden for good.",
  anatomy: [
    {
      part: 'Header',
      description: "The page's banner landmark, a region screen readers can jump straight to, at the top level of the page.",
    },
    { part: 'Brand', description: 'The wordmark or logo, usually a link to the home page.' },
    {
      part: 'Links',
      description:
        'A named navigation region. The current page sits on the neutral selected surface with a 2px signal underline, plus aria-current, an ARIA attribute (Accessible Rich Internet Applications, the labels screen readers rely on) that tells screen readers this is the page you are on.',
    },
    { part: 'Actions', description: 'They stay visible at every width.' },
    {
      part: 'Menu',
      description:
        "When the container is narrower than 42rem (rem is a unit based on the root text size, usually 16 pixels), an icon button opens the same links in a Sheet. If the container widens past that breakpoint while the sheet is open, the sheet stays open. It doesn't close itself when the links reappear in the bar.",
    },
  ],
  props: [
    { name: 'label', type: 'string', description: 'Required. The name screen readers give the navigation region.' },
    { name: 'brand', type: 'ReactNode', description: 'Required. The wordmark or logo, usually a link to the home page.' },
    {
      name: 'items',
      type: 'NavbarItem[]',
      description:
        "Required. A link is { label, href, current }. A menu among the links is { label, menu, current }: menu lists { label, href, description } entries, opened from a dropdown on a wide bar and listed as a labelled group in the menu sheet on a narrow one.",
    },
    {
      name: 'actions',
      type: 'ReactNode',
      description:
        "Controls on the right: icon buttons, a cart link, an account menu. Keep them small, because they stay visible at every width.",
    },
    {
      name: 'renderLink',
      type: '(props: LinkRenderProps) => ReactNode',
      default: 'a plain anchor',
      description:
        "Pass your router's link component here. Map href to its own prop, and pass className, aria-current and onClick through.",
    },
    {
      name: 'menuLabel',
      type: 'string',
      default: "'Menu'",
      description: "The menu button's name for screen readers, and the sheet's title.",
    },
    {
      name: 'menuFooter',
      type: 'ReactNode',
      description:
        "Shown in the menu sheet under the links. Use it for an action that doesn't fit in actions on a narrow bar. Hide the matching copy in actions below the breakpoint by wrapping it in an element with the classes hidden @2xl:flex (hidden @4xl:flex when collapseBelow is '4xl').",
    },
    {
      name: 'collapseBelow',
      type: "'2xl' | '4xl'",
      default: "'2xl'",
      description:
        "The bar's own width below which the links fold into the menu sheet: 2xl is 42rem, 4xl is 56rem. Pick the one at which the brand, every link and the actions still fit on one row with room to spare.",
    },
    {
      name: 'className',
      type: 'string',
      description: 'Added to the root classes. Where two Tailwind utility classes clash, the later one wins.',
    },
    { name: 'ref', type: 'Ref<HTMLElement>', description: 'The header element.' },
  ],
  traits: [
    {
      id: 'collapseBelow',
      traitType: 'variant',
      kind: 'enum',
      description: 'The bar\'s own width below which the links fold into the menu sheet. It measures the bar, not the window.',
      values: [
        {
          id: '2xl',
          description: 'Folds the links when the bar is narrower than 42rem.',
          useWhen: 'A short set of links, so the brand, the links and the actions fit on one row down to 42rem.',
        },
        {
          id: '4xl',
          description: 'Folds the links when the bar is narrower than 56rem.',
          useWhen: 'Four or more links next to a labelled search, which would crowd the row below 56rem.',
        },
      ],
    },
  ],
  keyboard: [
    { key: 'Tab', does: 'Moves through the brand, then each link and menu button in the bar, then the actions. When the bar is narrower than collapseBelow, the links are hidden and the menu button after the actions takes their place. With the menu sheet open, Tab stays inside it, looping through its links, the menuFooter content and Close.' },
    { key: 'Shift+Tab', does: 'Moves focus back through the bar the same way. In the open menu sheet it loops from the first link back to Close, never out to the page.' },
    { key: 'Enter', does: "On a link, follows it. On a menu's button in the bar, opens its dropdown with focus on the first entry; on an entry, follows that link, and the dropdown closes with focus back on its button. On the menu button, opens the menu sheet with focus on its first link. A link followed from the sheet closes it, and focus returns to the menu button." },
    { key: 'Space', does: "On a menu's button or the menu button, opens it as Enter does. On a dropdown entry, follows its link. On a plain link, Space scrolls the page instead, as on any link." },
    { key: 'ArrowDown', does: 'On a menu button in the bar, opens its dropdown with focus on the first entry. In an open dropdown, moves focus to the next entry, stopping at the last.' },
    { key: 'ArrowUp', does: 'In an open dropdown, moves focus to the previous entry, stopping at the first.' },
    { key: 'Home', does: 'In an open dropdown, moves focus to its first entry.' },
    { key: 'End', does: 'In an open dropdown, moves focus to its last entry.' },
    { key: 'Escape', does: 'In an open dropdown, closes it and returns focus to its button. In the open menu sheet, closes the sheet and returns focus to the menu button.' },
  ],
  whenToUse: [
    { level: 'should', statement: 'The top of a site, with the brand, up to about six main links and a few actions.' },
    {
      level: 'should-not',
      statement: 'App navigation across many grouped pages.',
      alternatives: [
        { to: 'Sidebar', note: 'there are many pages in groups, with icons and counts.' },
      ],
    },
  ],
  alternatives: [
    { to: 'Footer', note: 'the links are secondary, such as legal pages, at the bottom of the site.' },
    { to: 'Tabs', note: 'the sections are views of one page, not pages of their own.' },
  ],
  rules: [
    {
      id: 'one-current-item',
      level: 'must',
      statement: 'Mark exactly one item as current.',
    },
    {
      id: 'label-each-navbar',
      level: 'must',
      statement: 'Give each navbar its own label when a page has more than one.',
    },
    {
      id: 'few-actions',
      level: 'should',
      statement: 'Keep actions to icon buttons with names, or one short button.',
    },
    {
      id: 'no-more-than-six-links',
      level: 'should-not',
      statement: 'Put more than about six links in the bar; group the rest under a page.',
    },
    {
      id: 'no-action-only-in-menu',
      level: 'should-not',
      statement: 'Hide an action inside the menu that the bar shows at wide widths only.',
    },
    {
      id: 'no-colour-only-current',
      level: 'must-not',
      statement:
        'Mark a link as current with colour alone, because the selected surface, the underline and `aria-current` all move with it.',
    },
  ],
}
