# Division DS components

> 88 components: 26 atoms, 39 molecules, 23 organisms. This list is complete: a component that is not named here, by its name or by one of its other names, is not in Division DS.

Generated from each component's `<Name>.meta.ts` and from `src/components/docs/not-in-system.ts` by `npm run agent-docs`. The same list, one line each with best for and not for, is [`llms.txt`](../../llms.txt); as data, [`manifest/components.json`](../../manifest/components.json).

Looking for something by another name? Search this page for it: [Other names](#other-names) maps the names other libraries use (Modal, Toggle, Drawer) to the component here, and [Not in this system](#not-in-this-system) lists what Division DS does not have, with what to use instead.

## Atoms (26)

| Component | Other names | What it is |
|---|---|---|
| [AiLabel](ai-label.md) | AI badge, AI disclosure | Marks content as made by AI, and on request says why. |
| [Avatar](avatar.md) | Profile picture | A small square that shows who someone is. |
| [Badge](badge.md) | Status badge, Pill | A small chip that shows a status. |
| [Button](button.md) |  | The main control for taking an action. |
| [Checkbox](checkbox.md) |  | A checkbox with three states: off, on and mixed. |
| [Divider](divider.md) | Separator, Horizontal rule | A thin line, with an optional legend (a short text label). |
| [IconButton](icon-button.md) | Icon-only button | A square button with one icon. |
| [Input](input.md) | Text field, Text input | A single-line text field. |
| [Kbd](kbd.md) | Keycap, Keyboard key | A small keycap that shows a key's name. |
| [Link](link.md) | Anchor, Hyperlink | A link inside text. |
| [LoadingAnimation](loading-animation.md) |  | A loading state that fills a whole panel, drawn as an animated instrument dial in WebGL (the browser's graphics engine for drawing with the graphics card). |
| [Panel](panel.md) | Surface, Frame | The system's framed surface: a thin border around a fill, with the crosshair corner marks and the cut corner as options. |
| [Progress](progress.md) | Progress bar, Loading bar | A progress bar that's either determinate (it knows how far along the task is) or indeterminate (it doesn't). |
| [Radio](radio.md) | Radio button | Pick one choice from a set. |
| [ScoreRing](score-ring.md) | Gauge, Score gauge | One 0 to 100 score shown as a ring with the number in its centre, split into bands the way Lighthouse (Google’s website audit tool) bands its scores. |
| [SegmentedMeter](segmented-meter.md) |  | A row of small squares for a count out of a small total: filled, empty, or struck through for a step that does not apply. |
| [Select](select.md) | Single select | A single choice from a list, shown in a portalled listbox (a pop-up list rendered at the top level of the page, so nothing around it can clip it). |
| [Skeleton](skeleton.md) | Shimmer, Loading placeholder | A loading placeholder shaped like the content it stands in for: lines of text, a cut-corner block, or an Avatar’s footprint. |
| [Slider](slider.md) | Range slider | A value or a range picked on a track. |
| [Sparkline](sparkline.md) | Mini chart, Trend line | A small trend line with no axes. |
| [Spinner](spinner.md) | Loader, Loading indicator | A busy indicator for an indeterminate wait, meaning one with no known end or percentage. |
| [StatusChip](status-chip.md) |  | A small filled tag with one short uppercase word in the data font, beside a row or a value: NEW, CAP, TREND. |
| [Switch](switch.md) | Toggle, Toggle switch | An on/off control that acts right away. |
| [Tag](tag.md) | Filter chip, Removable chip | A removable chip for filters and selections. |
| [Textarea](textarea.md) | Multiline text field | A text box for several lines. |
| [Tooltip](tooltip.md) |  | Extra text that shows on hover or focus. |

## Molecules (39)

| Component | Other names | What it is |
|---|---|---|
| [Accordion](accordion.md) | Collapsible, Disclosure, Expander | Sections that open and close in place, each under its own heading. |
| [Alert](alert.md) | Banner, Callout, Notice | A message that sits in the page. |
| [ApprovalRequest](approval-request.md) | Approval prompt, Tool approval | A pause before an action that changes something in the real world (a side effect). |
| [Attachments](attachments.md) | File upload, Dropzone, File list | The files attached to one item: a grid of tiles, each with a preview for an image, the name as a link, the size and a Remove button, and a drop zone with a Choose files button. |
| [AvatarGroup](avatar-group.md) | Avatar stack, Facepile | Overlapping avatars (small profile pictures) with a “+N” for the rest. |
| [Breadcrumbs](breadcrumbs.md) | Breadcrumb, Breadcrumb trail | Shows where this page sits among the pages above it. |
| [Card](card.md) | Tile | A surface that groups related content. |
| [ChatMessage](chat-message.md) | Chat bubble, Message bubble | One turn in a conversation with an assistant: the person's words in a bubble, the reply at full width, or a centred system line. |
| [CodeBlock](code-block.md) | Code snippet | Code or a command in a panel, with a title bar that names the file or language and a button that copies the text. |
| [DatePicker](date-picker.md) | Date input | One date, typed or picked. |
| [DatePresets](date-presets.md) | Quick ranges, Date shortcuts | Named periods such as Last 7 days, one click each. |
| [DateRangePicker](date-range-picker.md) | Date range | A start and an end date in one field, an add-on to DatePicker. |
| [DescriptionList](description-list.md) | Key-value list, Definition list, Property list | Pairs of a term and its value, all about one thing, in one to three columns. |
| [DropdownMenu](dropdown-menu.md) | Menu, Action menu, Overflow menu, Kebab menu | A short list of actions behind a button. |
| [EmptyState](empty-state.md) | Zero state, Blank slate, No results | What a list, a table or a page region shows when it has nothing in it: an icon, a title that names what is empty, a sentence on why, and the action that fills it. |
| [FormField](form-field.md) | Field, Form control | The label, help text and error text for one form control. |
| [ListItem](list-item.md) | List row | One row of a list: something at the start (a picture or icon), a title and description, extra details on the right, and actions at the end. |
| [LogFeed](log-feed.md) | Event log, Log viewer | A short, read-only list of recent events in the data font: "01 name → detail", the newest line bright and the older ones at rest, with an optional prompt line on top. |
| [Markdown](markdown.md) | Prose, Markdown renderer | Renders a markdown string in the system's type. |
| [MeterRow](meter-row.md) | Bar list, Ranked list | A ranked-list row: a label at the left, its value at the right in the data font, and a 2px bar under both showing the value against the list’s max. |
| [MultiSelect](multi-select.md) | Tags input, Multi-value combobox | Pick several choices from a list. |
| [PageHeader](page-header.md) | Page title | The top of a screen. |
| [Pagination](pagination.md) | Pager | Moves through a long list one page at a time. |
| [PanelHeader](panel-header.md) |  | The header bar of a dense panel: an optional numbered tag in the accent, a tracked uppercase title in the display font, and a quiet readout at the right in the data font. |
| [PromptInput](prompt-input.md) | Chat input, Composer, Message input | The box where a person writes to an assistant. |
| [QuantityStepper](quantity-stepper.md) | Number stepper, Spin button | A whole number between a lowest and a highest value, with a button on each side. |
| [Rating](rating.md) | Star rating, Stars | A score out of five, either shown or collected. |
| [Search](search.md) | Search field, Search bar, Search input | A search field inside a search landmark (a region of the page that screen readers can jump straight to). |
| [SectionHeading](section-heading.md) | Section title | The heading that opens a section of a page: a title under a hairline, with an optional description and an optional action. |
| [SegmentedControl](segmented-control.md) | Segmented button | Two to five options in one framed row, with one selected. |
| [ShortcutList](shortcut-list.md) | Keyboard shortcuts | Keyboard shortcuts in named groups. |
| [Stat](stat.md) | KPI, Metric, Statistic | One number that matters, and how it has moved. |
| [StatusTracker](status-tracker.md) | Uptime bar, Status history | Health over time, drawn as a row of thin bars with one bar per period. |
| [Stepper](stepper.md) | Steps, Step indicator | Shows where someone is in a flow of several steps. |
| [Tabs](tabs.md) | Tab bar | Sections of one view, with only one visible at a time. |
| [TimeField](time-field.md) | Time picker, Time input | A time of day, an add-on to the date pickers. |
| [Timeline](timeline.md) | Activity feed | Events in time order down a vertical line. |
| [Toast](toast.md) | Snackbar | A short message that pops up, stays a few seconds and goes away. |
| [ToolCall](tool-call.md) | Tool use | A tool the assistant ran, shown right where it ran. |

## Organisms (23)

| Component | Other names | What it is |
|---|---|---|
| [AlertDialog](alert-dialog.md) | Confirm dialog, Confirmation dialog | Asks for confirmation before something with real consequences. |
| [AuthForm](auth-form.md) | Login form, Sign-in form, Sign-up form | One form with four modes: sign in, create an account, reset a password, or enter a two-step code. |
| [Carousel](carousel.md) | Slideshow | A row of items that scrolls sideways. |
| [Cart](cart.md) | Shopping cart, Basket | The lines someone means to buy, with quantities, line totals and a subtotal that screen readers announce as it changes. |
| [ChartPanel](chart-panel.md) | Chart, Graph | One chart in a card. |
| [ChatDock](chat-dock.md) | Chat widget | A small chat window that floats in the bottom-right corner over any page, so a person can talk to the assistant without leaving their work. |
| [ChatThread](chat-thread.md) | Message list, Conversation | A scrolling log of ChatMessages. |
| [CheckoutForm](checkout-form.md) | Checkout | Shipping, delivery and payment in three steps, with the order summary beside them. |
| [CommandPalette](command-palette.md) | Command menu, Command bar, Spotlight | Every action in one place. |
| [CommentThread](comment-thread.md) | Comments | The comments on one item, as in an issue tracker: each with an avatar, the author, a time, the text and its actions (Reply, Edit, Delete), replies one level deep under the comment they answer, and a box to add a comment at the end. |
| [DataTable](data-table.md) | Table, Data grid | Rows of records that people read, compare and sort. |
| [Dialog](dialog.md) | Modal, Modal dialog | A panel for one focused task, shown on top of the page. |
| [Footer](footer.md) |  | The bottom of a site: where else to go, one more thing to say, the small print, and the name. |
| [KanbanBoard](kanban-board.md) | Kanban, Board | Cards in columns that people move between stages: by dragging with a pointer, by dragging with the keyboard, or from each card's Move menu. |
| [KnowledgeGraph](knowledge-graph.md) | Graph view, Network graph | A 3D map of linked notes. |
| [NavRail](nav-rail.md) | Navigation rail, Icon rail | A narrow bar, 64px wide, down the far left of an app. |
| [Navbar](navbar.md) | Top bar, App bar, Navigation bar | The top of a page: the brand, the main links and a few actions. |
| [NewsletterForm](newsletter-form.md) | Subscribe form, Email signup | An email field, a line saying what you're agreeing to, and a button. |
| [ProductCard](product-card.md) | Product tile | One product as one link. |
| [Sheet](sheet.md) | Drawer, Side sheet, Offcanvas | A dialog that slides in from the side and runs the full height of the screen. |
| [SidePanel](side-panel.md) | Detail panel, Inspector | A wide panel docked beside the page's content, for reading or editing one item while the list or board it came from stays in view. |
| [Sidebar](sidebar.md) | Side navigation, Side nav | The navigation down the side of an app. |
| [Terminal](terminal.md) | Console, Shell | A live terminal session in the page, built on xterm.js. |

## Other names

The name other libraries use, and the component that is that thing here.

| Other name | In Division DS |
|---|---|
| Action menu | [DropdownMenu](dropdown-menu.md) |
| Activity feed | [Timeline](timeline.md) |
| AI badge | [AiLabel](ai-label.md) |
| AI disclosure | [AiLabel](ai-label.md) |
| Anchor | [Link](link.md) |
| App bar | [Navbar](navbar.md) |
| Approval prompt | [ApprovalRequest](approval-request.md) |
| Avatar stack | [AvatarGroup](avatar-group.md) |
| Banner | [Alert](alert.md) |
| Bar list | [MeterRow](meter-row.md) |
| Basket | [Cart](cart.md) |
| Blank slate | [EmptyState](empty-state.md) |
| Board | [KanbanBoard](kanban-board.md) |
| Breadcrumb | [Breadcrumbs](breadcrumbs.md) |
| Breadcrumb trail | [Breadcrumbs](breadcrumbs.md) |
| Callout | [Alert](alert.md) |
| Chart | [ChartPanel](chart-panel.md) |
| Chat bubble | [ChatMessage](chat-message.md) |
| Chat input | [PromptInput](prompt-input.md) |
| Chat widget | [ChatDock](chat-dock.md) |
| Checkout | [CheckoutForm](checkout-form.md) |
| Code snippet | [CodeBlock](code-block.md) |
| Collapsible | [Accordion](accordion.md) |
| Command bar | [CommandPalette](command-palette.md) |
| Command menu | [CommandPalette](command-palette.md) |
| Comments | [CommentThread](comment-thread.md) |
| Composer | [PromptInput](prompt-input.md) |
| Confirm dialog | [AlertDialog](alert-dialog.md) |
| Confirmation dialog | [AlertDialog](alert-dialog.md) |
| Console | [Terminal](terminal.md) |
| Conversation | [ChatThread](chat-thread.md) |
| Data grid | [DataTable](data-table.md) |
| Date input | [DatePicker](date-picker.md) |
| Date range | [DateRangePicker](date-range-picker.md) |
| Date shortcuts | [DatePresets](date-presets.md) |
| Definition list | [DescriptionList](description-list.md) |
| Detail panel | [SidePanel](side-panel.md) |
| Disclosure | [Accordion](accordion.md) |
| Drawer | [Sheet](sheet.md) |
| Dropzone | [Attachments](attachments.md) |
| Email signup | [NewsletterForm](newsletter-form.md) |
| Event log | [LogFeed](log-feed.md) |
| Expander | [Accordion](accordion.md) |
| Facepile | [AvatarGroup](avatar-group.md) |
| Field | [FormField](form-field.md) |
| File list | [Attachments](attachments.md) |
| File upload | [Attachments](attachments.md) |
| Filter chip | [Tag](tag.md) |
| Form control | [FormField](form-field.md) |
| Frame | [Panel](panel.md) |
| Gauge | [ScoreRing](score-ring.md) |
| Graph | [ChartPanel](chart-panel.md) |
| Graph view | [KnowledgeGraph](knowledge-graph.md) |
| Horizontal rule | [Divider](divider.md) |
| Hyperlink | [Link](link.md) |
| Icon rail | [NavRail](nav-rail.md) |
| Icon-only button | [IconButton](icon-button.md) |
| Inspector | [SidePanel](side-panel.md) |
| Kanban | [KanbanBoard](kanban-board.md) |
| Kebab menu | [DropdownMenu](dropdown-menu.md) |
| Key-value list | [DescriptionList](description-list.md) |
| Keyboard key | [Kbd](kbd.md) |
| Keyboard shortcuts | [ShortcutList](shortcut-list.md) |
| Keycap | [Kbd](kbd.md) |
| KPI | [Stat](stat.md) |
| List row | [ListItem](list-item.md) |
| Loader | [Spinner](spinner.md) |
| Loading bar | [Progress](progress.md) |
| Loading indicator | [Spinner](spinner.md) |
| Loading placeholder | [Skeleton](skeleton.md) |
| Log viewer | [LogFeed](log-feed.md) |
| Login form | [AuthForm](auth-form.md) |
| Markdown renderer | [Markdown](markdown.md) |
| Menu | [DropdownMenu](dropdown-menu.md) |
| Message bubble | [ChatMessage](chat-message.md) |
| Message input | [PromptInput](prompt-input.md) |
| Message list | [ChatThread](chat-thread.md) |
| Metric | [Stat](stat.md) |
| Mini chart | [Sparkline](sparkline.md) |
| Modal | [Dialog](dialog.md) |
| Modal dialog | [Dialog](dialog.md) |
| Multi-value combobox | [MultiSelect](multi-select.md) |
| Multiline text field | [Textarea](textarea.md) |
| Navigation bar | [Navbar](navbar.md) |
| Navigation rail | [NavRail](nav-rail.md) |
| Network graph | [KnowledgeGraph](knowledge-graph.md) |
| No results | [EmptyState](empty-state.md) |
| Notice | [Alert](alert.md) |
| Number stepper | [QuantityStepper](quantity-stepper.md) |
| Offcanvas | [Sheet](sheet.md) |
| Overflow menu | [DropdownMenu](dropdown-menu.md) |
| Page title | [PageHeader](page-header.md) |
| Pager | [Pagination](pagination.md) |
| Pill | [Badge](badge.md) |
| Product tile | [ProductCard](product-card.md) |
| Profile picture | [Avatar](avatar.md) |
| Progress bar | [Progress](progress.md) |
| Property list | [DescriptionList](description-list.md) |
| Prose | [Markdown](markdown.md) |
| Quick ranges | [DatePresets](date-presets.md) |
| Radio button | [Radio](radio.md) |
| Range slider | [Slider](slider.md) |
| Ranked list | [MeterRow](meter-row.md) |
| Removable chip | [Tag](tag.md) |
| Score gauge | [ScoreRing](score-ring.md) |
| Search bar | [Search](search.md) |
| Search field | [Search](search.md) |
| Search input | [Search](search.md) |
| Section title | [SectionHeading](section-heading.md) |
| Segmented button | [SegmentedControl](segmented-control.md) |
| Separator | [Divider](divider.md) |
| Shell | [Terminal](terminal.md) |
| Shimmer | [Skeleton](skeleton.md) |
| Shopping cart | [Cart](cart.md) |
| Side nav | [Sidebar](sidebar.md) |
| Side navigation | [Sidebar](sidebar.md) |
| Side sheet | [Sheet](sheet.md) |
| Sign-in form | [AuthForm](auth-form.md) |
| Sign-up form | [AuthForm](auth-form.md) |
| Single select | [Select](select.md) |
| Slideshow | [Carousel](carousel.md) |
| Snackbar | [Toast](toast.md) |
| Spin button | [QuantityStepper](quantity-stepper.md) |
| Spotlight | [CommandPalette](command-palette.md) |
| Star rating | [Rating](rating.md) |
| Stars | [Rating](rating.md) |
| Statistic | [Stat](stat.md) |
| Status badge | [Badge](badge.md) |
| Status history | [StatusTracker](status-tracker.md) |
| Step indicator | [Stepper](stepper.md) |
| Steps | [Stepper](stepper.md) |
| Subscribe form | [NewsletterForm](newsletter-form.md) |
| Surface | [Panel](panel.md) |
| Tab bar | [Tabs](tabs.md) |
| Table | [DataTable](data-table.md) |
| Tags input | [MultiSelect](multi-select.md) |
| Text field | [Input](input.md) |
| Text input | [Input](input.md) |
| Tile | [Card](card.md) |
| Time input | [TimeField](time-field.md) |
| Time picker | [TimeField](time-field.md) |
| Toggle | [Switch](switch.md) |
| Toggle switch | [Switch](switch.md) |
| Tool approval | [ApprovalRequest](approval-request.md) |
| Tool use | [ToolCall](tool-call.md) |
| Top bar | [Navbar](navbar.md) |
| Trend line | [Sparkline](sparkline.md) |
| Uptime bar | [StatusTracker](status-tracker.md) |
| Zero state | [EmptyState](empty-state.md) |

## Not in this system

Names agents reach for that Division DS does not have. Do not build one: use what the last column names, which keeps the keyboard, focus and theme behaviour the system already tests.

| Not here | Also called | Why | Use instead |
|---|---|---|---|
| Popover | Flyout | An open-ended floating panel is how a picker, a menu or a dialog gets rebuilt without its keyboard and focus rules, so each of those exists on its own instead. | [DropdownMenu](dropdown-menu.md): A short list of actions behind a button.<br>[Tooltip](tooltip.md): A short hint on hover or focus.<br>[Select](select.md): One value from a list.<br>[Dialog](dialog.md): A form or a task, which needs focus held inside it. |
| Combobox | Autocomplete, Typeahead, Autosuggest | Typing to filter a list exists once, in MultiSelect; a single value is a Select, which keeps the choice to the listed options. | [Select](select.md): One value from a list.<br>[MultiSelect](multi-select.md): Several values, with the list filtered as you type: it is the combobox for several values.<br>[CommandPalette](command-palette.md): Jumping to an action or a page by typing its name.<br>[Search](search.md): Free text that finds results on the page. |
| TreeView | Tree | There is no nested tree that opens node by node: a hierarchy is shown as grouped navigation or as sections that open in place. | [Sidebar](sidebar.md): Navigation through grouped pages.<br>[Accordion](accordion.md): Sections that open and close in place.<br>[ListItem](list-item.md): Rows of a list, with a nested list for a second level. |
| HoverCard | Preview card | Content that only appears on hover is out of reach on a touch screen and easy to miss with a keyboard. | [Tooltip](tooltip.md): A short line of extra text, also shown on focus.<br>[Link](link.md): The page that holds the details. |
| ContextMenu | Right-click menu | A right-click menu stays hidden until someone guesses it is there, and a touch screen has no right click. | [DropdownMenu](dropdown-menu.md): The same actions behind a visible button, such as an IconButton on the row. |
| Menubar |  | A desktop-style menu bar puts the main actions two clicks deep; the system shows the main links and puts the rest behind one button. | [Navbar](navbar.md): The brand, the main links and a few actions across the top.<br>[DropdownMenu](dropdown-menu.md): A group of actions behind one button.<br>[CommandPalette](command-palette.md): Every action, found by typing. |
| NavigationMenu | Mega menu | Links that open into large hover panels hide the structure of the site; the system puts many pages in a sidebar instead. | [Navbar](navbar.md): A few top-level links.<br>[Sidebar](sidebar.md): Many pages in named groups. |
| ToggleGroup | Button group, Toggle buttons | A row of pressed and unpressed buttons is either one choice or several on-off settings, and each has its own control. | [SegmentedControl](segmented-control.md): One of two to five options in one framed row.<br>[Checkbox](checkbox.md): Several settings, each on or off. |
| Toolbar |  | A row of actions needs nothing but a parent with a gap, so there is no component for it. | [`division-ds#button-gap`](../../llms-guidelines.txt): Put the buttons in a parent with a gap, such as `flex flex-wrap gap-3`.<br>[IconButton](icon-button.md): Each action that is only an icon, with its label. |
| Resizable | Split pane, Splitter | Panes the reader drags to resize make every layout depend on a width nobody designed for, down to 320px. | [SidePanel](side-panel.md): One item open beside the list it came from.<br>[Sheet](sheet.md): A full-height panel from the side, on a narrow screen or for filters. |
| Typography | Text, Heading | Type is set with utility classes (`font-display`, `text-sm`), so there is no text component to import. | [`division-ds#type-recipes`](../../llms-guidelines.txt): The classes for a page title, body text and a label.<br>[PageHeader](page-header.md): The page title, which renders the h1.<br>[SectionHeading](section-heading.md): The heading that opens a section. |
| Stack | Box, Flex, Grid | Layout is written with Tailwind utilities; only colour is held to tokens. | [`division-ds#tailwind-utilities`](../../llms-guidelines.txt): Flex, grid, gap and spacing utilities.<br>[Panel](panel.md): A framed surface around a group. |
| Container |  | A screen sets its own width with a `max-w-*` class, so there is no wrapper to import. | [`division-ds#screen-sets-width`](../../llms-guidelines.txt): Give the screen its own `max-w-*` and vertical spacing. |
| Icon |  | Icons come straight from lucide-react, so there is no wrapper component. | [`division-ds#icons-aria-hidden`](../../llms-guidelines.txt): Import the icon from lucide-react, with `aria-hidden="true"` beside a label. |
| Form | Label | A form is a native `<form>`; what the system adds is the field around each control and the error helpers. | [FormField](form-field.md): The label, help text and error text for one control.<br>[`division-ds#error-summary`](../../llms-guidelines.txt): The summary at the top of a form after a failed submit. |
| RichTextEditor | WYSIWYG, Text editor | There is no editor with formatting buttons; people write markdown and the system renders it. | [Textarea](textarea.md): Several lines of text to write.<br>[Markdown](markdown.md): Rendering that text in the system type. |
| ColorPicker | Colour picker | Colours in the system are tokens, not free picks; a choice among a few named colours is an ordinary choice. | [SegmentedControl](segmented-control.md): Two to five named colours.<br>[Select](select.md): More named colours than fit in one row. |
| NumberInput | Number field | A number is either a small whole count, a value on a scale or free text, and each has its own control. | [QuantityStepper](quantity-stepper.md): A whole number between a lowest and a highest value.<br>[Slider](slider.md): A value on a scale, where a near value is good enough.<br>[Input](input.md): Any other number, such as a price with decimals. |
| InputOTP | OTP input, PIN input, One-time code | A row of one-digit boxes breaks pasting and password managers; a code is one field. | [AuthForm](auth-form.md): Its two-step code mode, for a sign-in code.<br>[Input](input.md): One field, with `inputMode="numeric"` and `autoComplete="one-time-code"`. |
| DateTimePicker |  | A date and a time are two fields that sit side by side. | [DatePicker](date-picker.md): The date.<br>[TimeField](time-field.md): The time of day, beside it. |
| Lightbox | Image viewer | There is no full-screen image viewer with its own controls. | [Carousel](carousel.md): A row of images that scrolls sideways.<br>[Dialog](dialog.md): One image shown large, on top of the page. |
