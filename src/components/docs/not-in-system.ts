/** Names agents and people reach for that Division DS does not have, each with what to use
 *  instead and why. The one source for the "Not in this system" list: the generator writes it into
 *  the component index (`public/docs/components/README.md`), `llms.txt` and the component manifest,
 *  and the MCP tools answer from it (`get_component Popover` says what to use instead).
 *
 *  The list started from the names other libraries ship (shadcn/ui, Radix, MUI) that this one does
 *  not, plus TreeView, which zeroheight ARC asked for on 2026-12-09. The agent-eval runs under
 *  `docs/agent-eval/` never imported a component that does not exist, so no name here comes from a
 *  failure; add one when an agent asks for it.
 *
 *  A name that is only another word for a component that exists (Modal for Dialog) is not here:
 *  it is that component's `aliases` in its meta. The generator fails when a name here is a
 *  component, an export or an alias, and when an alternative's `to` resolves to nothing.
 *
 *  Loaded in plain Node by `scripts/build-agent-docs.mjs`: erasable TypeScript only, no imports
 *  but types. */

/** Where to go instead, in the shape of DSDS 0.25 `alternatives`: `to` is a component's name
 *  (`Select`) or a system rule's address (`division-ds#type-recipes`), and `note` says when this
 *  one is the answer. */
export type Alternative = { to: string; note: string }

export type NotInSystem = {
  /** The name as agents write it: `Popover`, `TreeView`. */
  name: string
  /** Other names for the same missing thing (`Autocomplete` for Combobox). Same rules as a
   *  component's `aliases`. */
  aliases?: string[]
  /** One sentence: why the system does without it. */
  why: string
  /** At least one; the most common answer first. */
  alternatives: Alternative[]
}

export const NOT_IN_SYSTEM: NotInSystem[] = [
  {
    name: 'Popover',
    aliases: ['Flyout'],
    why: 'An open-ended floating panel is how a picker, a menu or a dialog gets rebuilt without its keyboard and focus rules, so each of those exists on its own instead.',
    alternatives: [
      { to: 'DropdownMenu', note: 'A short list of actions behind a button.' },
      { to: 'Tooltip', note: 'A short hint on hover or focus.' },
      { to: 'Select', note: 'One value from a list.' },
      { to: 'Dialog', note: 'A form or a task, which needs focus held inside it.' },
    ],
  },
  {
    name: 'Combobox',
    aliases: ['Autocomplete', 'Typeahead', 'Autosuggest'],
    why: 'Typing to filter a list exists once, in MultiSelect; a single value is a Select, which keeps the choice to the listed options.',
    alternatives: [
      { to: 'Select', note: 'One value from a list.' },
      { to: 'MultiSelect', note: 'Several values, with the list filtered as you type: it is the combobox for several values.' },
      { to: 'CommandPalette', note: 'Jumping to an action or a page by typing its name.' },
      { to: 'Search', note: 'Free text that finds results on the page.' },
    ],
  },
  {
    name: 'TreeView',
    aliases: ['Tree'],
    why: 'There is no nested tree that opens node by node: a hierarchy is shown as grouped navigation or as sections that open in place.',
    alternatives: [
      { to: 'Sidebar', note: 'Navigation through grouped pages.' },
      { to: 'Accordion', note: 'Sections that open and close in place.' },
      { to: 'ListItem', note: 'Rows of a list, with a nested list for a second level.' },
    ],
  },
  {
    name: 'HoverCard',
    aliases: ['Preview card'],
    why: 'Content that only appears on hover is out of reach on a touch screen and easy to miss with a keyboard.',
    alternatives: [
      { to: 'Tooltip', note: 'A short line of extra text, also shown on focus.' },
      { to: 'Link', note: 'The page that holds the details.' },
    ],
  },
  {
    name: 'ContextMenu',
    aliases: ['Right-click menu'],
    why: 'A right-click menu stays hidden until someone guesses it is there, and a touch screen has no right click.',
    alternatives: [{ to: 'DropdownMenu', note: 'The same actions behind a visible button, such as an IconButton on the row.' }],
  },
  {
    name: 'Menubar',
    why: 'A desktop-style menu bar puts the main actions two clicks deep; the system shows the main links and puts the rest behind one button.',
    alternatives: [
      { to: 'Navbar', note: 'The brand, the main links and a few actions across the top.' },
      { to: 'DropdownMenu', note: 'A group of actions behind one button.' },
      { to: 'CommandPalette', note: 'Every action, found by typing.' },
    ],
  },
  {
    name: 'NavigationMenu',
    aliases: ['Mega menu'],
    why: 'Links that open into large hover panels hide the structure of the site; the system puts many pages in a sidebar instead.',
    alternatives: [
      { to: 'Navbar', note: 'A few top-level links.' },
      { to: 'Sidebar', note: 'Many pages in named groups.' },
    ],
  },
  {
    name: 'ToggleGroup',
    aliases: ['Button group', 'Toggle buttons'],
    why: 'A row of pressed and unpressed buttons is either one choice or several on-off settings, and each has its own control.',
    alternatives: [
      { to: 'SegmentedControl', note: 'One of two to five options in one framed row.' },
      { to: 'Checkbox', note: 'Several settings, each on or off.' },
    ],
  },
  {
    name: 'Toolbar',
    why: 'A row of actions needs nothing but a parent with a gap, so there is no component for it.',
    alternatives: [
      { to: 'division-ds#button-gap', note: 'Put the buttons in a parent with a gap, such as `flex flex-wrap gap-3`.' },
      { to: 'IconButton', note: 'Each action that is only an icon, with its label.' },
    ],
  },
  {
    name: 'Resizable',
    aliases: ['Split pane', 'Splitter'],
    why: 'Panes the reader drags to resize make every layout depend on a width nobody designed for, down to 320px.',
    alternatives: [
      { to: 'SidePanel', note: 'One item open beside the list it came from.' },
      { to: 'Sheet', note: 'A full-height panel from the side, on a narrow screen or for filters.' },
    ],
  },
  {
    name: 'Typography',
    aliases: ['Text', 'Heading'],
    why: 'Type is set with utility classes (`font-display`, `text-sm`), so there is no text component to import.',
    alternatives: [
      { to: 'division-ds#type-recipes', note: 'The classes for a page title, body text and a label.' },
      { to: 'PageHeader', note: 'The page title, which renders the h1.' },
      { to: 'SectionHeading', note: 'The heading that opens a section.' },
    ],
  },
  {
    name: 'Stack',
    aliases: ['Box', 'Flex', 'Grid'],
    why: 'Layout is written with Tailwind utilities; only colour is held to tokens.',
    alternatives: [
      { to: 'division-ds#tailwind-utilities', note: 'Flex, grid, gap and spacing utilities.' },
      { to: 'Panel', note: 'A framed surface around a group.' },
    ],
  },
  {
    name: 'Container',
    why: 'A screen sets its own width with a `max-w-*` class, so there is no wrapper to import.',
    alternatives: [{ to: 'division-ds#screen-sets-width', note: 'Give the screen its own `max-w-*` and vertical spacing.' }],
  },
  {
    name: 'Icon',
    why: 'Icons come straight from lucide-react, so there is no wrapper component.',
    alternatives: [{ to: 'division-ds#icons-aria-hidden', note: 'Import the icon from lucide-react, with `aria-hidden="true"` beside a label.' }],
  },
  {
    name: 'Form',
    aliases: ['Label'],
    why: 'A form is a native `<form>`; what the system adds is the field around each control and the error helpers.',
    alternatives: [
      { to: 'FormField', note: 'The label, help text and error text for one control.' },
      { to: 'division-ds#error-summary', note: 'The summary at the top of a form after a failed submit.' },
    ],
  },
  {
    name: 'RichTextEditor',
    aliases: ['WYSIWYG', 'Text editor'],
    why: 'There is no editor with formatting buttons; people write markdown and the system renders it.',
    alternatives: [
      { to: 'Textarea', note: 'Several lines of text to write.' },
      { to: 'Markdown', note: 'Rendering that text in the system type.' },
    ],
  },
  {
    name: 'ColorPicker',
    aliases: ['Colour picker'],
    why: 'Colours in the system are tokens, not free picks; a choice among a few named colours is an ordinary choice.',
    alternatives: [
      { to: 'SegmentedControl', note: 'Two to five named colours.' },
      { to: 'Select', note: 'More named colours than fit in one row.' },
    ],
  },
  {
    name: 'NumberInput',
    aliases: ['Number field'],
    why: 'A number is either a small whole count, a value on a scale or free text, and each has its own control.',
    alternatives: [
      { to: 'QuantityStepper', note: 'A whole number between a lowest and a highest value.' },
      { to: 'Slider', note: 'A value on a scale, where a near value is good enough.' },
      { to: 'Input', note: 'Any other number, such as a price with decimals.' },
    ],
  },
  {
    name: 'InputOTP',
    aliases: ['OTP input', 'PIN input', 'One-time code'],
    why: 'A row of one-digit boxes breaks pasting and password managers; a code is one field.',
    alternatives: [
      { to: 'AuthForm', note: 'Its two-step code mode, for a sign-in code.' },
      { to: 'Input', note: 'One field, with `inputMode="numeric"` and `autoComplete="one-time-code"`.' },
    ],
  },
  {
    name: 'DateTimePicker',
    why: 'A date and a time are two fields that sit side by side.',
    alternatives: [
      { to: 'DatePicker', note: 'The date.' },
      { to: 'TimeField', note: 'The time of day, beside it.' },
    ],
  },
  {
    name: 'Lightbox',
    aliases: ['Image viewer'],
    why: 'There is no full-screen image viewer with its own controls.',
    alternatives: [
      { to: 'Carousel', note: 'A row of images that scrolls sideways.' },
      { to: 'Dialog', note: 'One image shown large, on top of the page.' },
    ],
  },
]
