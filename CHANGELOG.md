# Changelog

## 0.18.1 — 2026-12-07

### Fixed
- **Attachments no longer makes the page scroll from inside a scroller.** The drop zone is now `relative`, so its hidden file input (`sr-only`, which is `position: absolute`) anchors to the zone. Before, the input anchored to the nearest positioned ancestor. Inside a scrolling SidePanel that ancestor was outside the panel's scroll area, so the panel didn't clip the input, and the page grew by the input's offset: a blank strip you could scroll to below the app. **A consumer that added `relative` to Attachments to work around this can drop it.**

## 0.18.0 — 2026-12-06

### Added
- **Dense type roles `label`, `caption` and `micro`:** `text-label` (0.8125rem, 13px, line height 1.125rem), `text-caption` (0.75rem, 12px, 1rem) and `text-micro` (0.6875rem, 11px, 0.9375rem) are Tailwind theme utilities in rem, so they follow the root text size. They are for dense data and metadata (table cells, chips, counts, timestamps), never prose, dialogs or forms. `cn()` reads all three as font sizes, so a later text colour no longer drops them. AGENTS.md's text-size rule now lists the three exceptions to the 14px floor in one sentence.
- **`text.body`** (`--color-text-body`): the colour of text read at length. `#d0d7e0` in dark (13.81:1 on `surface.base`), a step softer than `text.primary`; in light it holds `text.primary`'s value (`#0b0e13`), so light mode looks as before. Headings, titles, Stat and chart values, button and tab labels, and selected, current, active, hover and focus states stay `text.primary`. **Manual follow-up:** `figma/snapshot.json` already lists `color-text-body` (names only, no values); the variable has to be created in Figma by hand, `#d0d7e0` in the dark mode and `#0b0e13` in the light mode.
- **SidePanel `minPageWidth`:** the pixels the panel's parent row keeps for its other children. When `width` would leave them less, the panel's box in the row stays narrower (never under `minWidth`) and its surface keeps growing to the full width over the page, stacked above sticky page headers, with a shadow on its leading edge and no scrim. The row is measured live, so a window resize, a sidebar drag or a collapsed sidebar moves the overlap. The row must get its width from outside and must not clip overflow where the panel paints. While it overlaps, the panel sets `--side-panel-overlap` on that row (the pixels of the page it covers, `0px` otherwise, removed when it closes), and KanbanBoard's track and DataTable's scroll region pad their end and their scroll padding by it, so the last column and a focused card scroll clear of the panel. **A horizontal scroller of your own in that row should do the same:** `padding-inline-end` and `scroll-padding-inline-end` of `var(--side-panel-overlap, 0px)`.
- **Sidebar item `description`:** a few words of context in `text-micro` and `text.secondary` (the project a pinned task belongs to). It sits beside the label while both fit and drops under it when they do not; each truncates on its own, and the count and badge stay at the row's end. It is the link's `aria-describedby`, so the accessible name stays the label. `LinkRenderProps` gains the optional `aria-describedby`: **a `renderLink` adapter has to pass it through, or the description is not read.**
- **Stat `formatNumber`:** formats a number value, for example `(n) => n.toLocaleString('de-DE')` gives `1.234,5`. The default keeps en-US grouping. It is ignored when `padTo` is set or the value is a string.
- **Date `fieldFormat`** on DateField, DatePicker and DateRangePicker: `{ order: 'dmy' | 'mdy' | 'ymd'; separator: string }` overrides only the order of the segments and the separator, for example `{ order: 'dmy', separator: '.' }` for `06.12.2026`. Month and weekday names still come from `locale`, and typing the separator jumps to the next segment.
- **DataTable `density` and `loading`:** `density="compact"` sets cells in the `label` role on tighter padding, for a table read like a log or a queue. `loading` stands in placeholder rows (real table rows at the real row height, one bar per column) for the first load. The placeholder appears only after 200ms and then holds for at least 300ms; after the data lands the rows fade in once. On a failed load set `loading` to false and show the error, never leave it true.
- **KanbanBoard `loading`:** three placeholder cards per column inside a `SkeletonGroup` labelled "Loading tasks", then the cards fade in. Pass it for the first load only. The placeholder appears only after 200ms and then holds for at least 300ms; on a failed load set `loading` to false and show the error, never leave it true.
- **KanbanBoard card motion:** a card whose place changed from outside (a poll, an assistant) slides to it, a FLIP translate over 320ms on `cubic-bezier(0.16, 1, 0.3, 1)`; a card the board has not shown before snaps in. A card the person drags themselves does not replay when the items confirm it, nothing moves while a card is held, and a repeated move starts from where the running slide has the card. The parent has to apply a move inside `onMove` (the documented pattern). Under `prefers-reduced-motion` a moved or new card steps its opacity instead of moving.
- **`useDelayedLoading(loading, { delay = 200, minVisible = 300 })`** (`src/lib/use-delayed-loading.ts`): whether to show a placeholder for a `loading` flag. A load that ends within `delay` never shows one, and one that does show stays for at least `minVisible`. Pass the first load only; a refresh keeps its content.
- **`.anim-arrive`, `.anim-list-in` and `.anim-value-switch`** in `src/styles/motion.css`: content that replaces a placeholder fades in on opacity alone over 160ms (list rows 40ms apart, 200ms at most), and a changed value steps its opacity from 0.35 to 1 in three steps over `--duration-stepped`. Stat's value and a Sidebar item's count and badge use the value switch. Under reduced motion `.anim-arrive` and `.anim-list-in` keep a 120ms fade with no delay and no transform; `.anim-value-switch` has no override, so its opacity step stays.

### Changed
- **Metadata uses the dense roles, so some counts are smaller.** The Sidebar item count is `micro` (11px, it was 12px) and so are the group count and a Tabs count; the DataTable header and a Markdown table header are `micro` (still 11px, now in rem) and a KanbanBoard card's metadata line is `caption` (still 12px, now in rem), so they follow the root text size. **A page that sizes the same kind of text by hand should switch to the roles so it matches.**
- **The Stepper's done state is quiet.** A done marker is `surface.selected` with a `text.primary` check and a done connector is `border.selection`, so the current step's 2px signal underline is the only orange in the Stepper.
- **The Calendar range band is neutral, and its ends stand out of it.** The middle days and the half-cell gradients at the ends use `surface.selected` instead of `accent.signal.wash`, and a hovered day keeps the signal wash. The two ends (a DateRangePicker's start and end) are a solid `border.selection` square (`#8a939e` in dark, `#616874` in light) with the day number, the today bar and a 2px underline in `surface.base`, so they no longer disappear into the band. The signal underline is not used on them: it measures 1.45:1 on `border.selection` in dark and 1.24:1 in light, under the 3:1 a line needs. Gated: `surface.base` on `border.selection` at 4.5:1 (6.44:1 dark, 5.10:1 light). A single picked day (DatePicker) keeps the tinted square and the signal underline.
- **IconButton's icon is smaller, and dimmer on secondary and ghost.** The icon is 16px at `sm`, 18px at `md` and 20px at `lg` (it was lucide's 24px default at every size). An svg that sets its own size class, such as `h-4 w-4`, still wins. On `secondary` and `ghost` the icon rests in `text.body` and turns `text.primary` on hover and while the button is `aria-expanded` or `aria-pressed`; `primary` and `danger` are unchanged. In light mode `text.body` and `text.primary` are the same colour, so only dark mode shows the dimming. **A page that sized IconButton icons by hand to get them smaller can drop that.**
- **SidePanel's header is two rows, with or without an eyebrow,** and the panel paints on an inner surface. The eyebrow (or an empty spacer), `actions` and close share the first row, and the title has the second to itself; an eyebrow stays on one line and ends in an ellipsis when the actions need the room. The background and the leading border moved from the `aside` to the surface inside it, so **a `className` that sets the aside's background or border no longer reaches what paints**; the aside's box is the panel's place in the row.
- **Reading text is a step softer in dark mode.** Text at rest takes `text.body`: the page default, DataTable and Markdown cells and body, message and comment text, control values (Input, Textarea, and the Select, MultiSelect and CommandPalette rows and search text), the body of Card, Dialog, AlertDialog, Sheet, SidePanel, ApprovalRequest and DescriptionList, and CodeBlock and ShortcutList text. A DataTable row header names its row and stays `text.primary`. Sidebar items at rest and ListItem titles are unchanged. Light mode is identical.

## 0.17.1 — 2026-12-04

### Changed
- **Selected and current items are neutral, not orange.** The rule: at most one primary (filled orange) button per page; selected and current items use the neutral selected surface, never orange. NavRail, Sidebar, the Tabs fill variant and the Navbar's current link now sit on `surface.selected` with `text.primary` in semibold and a 2px `accent.signal.indicator` line: a bar on the inline-start edge of the NavRail and the Sidebar, an underline on Tabs and the Navbar. `aria-current` is unchanged. Hover keeps the signal wash, so a hovered item and the selected one differ. The line is the only orange on a current item, and the primary Button is what keeps the filled orange. **A page that styled a current item as a signal fill itself should switch to the same look.**
- **NavRail labels are sentence case in the body font,** 12px for every item, not uppercase mono: "Settings", not "SETTINGS". Resting labels are `font-medium` (they were semibold); the current item stays semibold. **Labels now render exactly as written, with no CSS uppercase, so where a long label is cut with an ellipsis moves** (it used to be measured on the capitals). They are the named exception to "11 to 12px is for uppercase mono labels only" (AGENTS.md, DESIGN.md's `label-nav` type role).
- **Sidebar draws a border on its inline-end edge, always.** It is the strong hairline, so a Sidebar beside a page no longer needs a border of its own from the page. **A host that already draws that border now shows two:** drop yours, or opt out with `className="border-e-0"` on the Sidebar (the CRM and console demos moved their border onto the Sidebar and drop it inside their menu sheets).
- **Tabs, fill variant:** the active tab is the neutral selected surface with a 2px signal underline (the inline-end edge when vertical) that slides with it, instead of a signal fill. The inset focus ring is the default one now, gated on that surface.
- **The Button's focus wrapper is `inline-flex`, so it is exactly the button's height.** As `inline-block` it came out 35 to 36.5px tall around a 32px `sm` button, which put the button about 2px above an Input beside it in a flex row; consumers added `align-top` to hide it. They no longer need to, and can remove it. The wrapper is still inline-level (a link-look Button stays in its sentence), and the focus ring and the hover reticle are drawn on the same box as before. IconButton shares the wrapper and gets the same fix.

- **The same look on every other selected, current or pressed item.** SegmentedControl's checked segment (a 2px signal underline), Pagination's current page (a ghost Button now, not a primary one; the same underline), the pressed DatePresets preset and the picked time in a TimeField list (a 2px signal bar on the inline-start edge), the picked day in a Calendar and the Stepper's current marker (a 2px signal underline) all sit on `surface.selected` with `text.primary` and no orange fill. The focus ring on them is the default one. **A page that styled a checked segment, a current page or a pressed filter as a signal fill itself should switch to the same look.** For a Button, that is `className={pressedButtonClasses}` (new, exported from the atoms barrel) with `aria-pressed` or `aria-current`; `design.md` prints the recipe under "The pressed-toggle recipe" and the Button page lists it. What stays orange, on purpose: the primary Button, a highlighted menu or listbox row, a checked Checkbox, Switch or Radio, progress fills (a Stepper's completed markers and connectors included), badges and counts, and the focus ring; `design.md` lists them under "What stays orange, on purpose".
- **A Button's wrapper no longer carries `block` when `fullWidth`.** It never took effect (the unlayered `display` in `bevel.css` won), so a `fullWidth` Button stretches exactly as before.

- **A repeated action is a secondary Button.** ProductCard's Add to cart and ApprovalRequest's Approve were primary, so a grid of cards or a thread of requests carried a column of orange buttons against the rule of one primary per page. Both are secondary now. **A page that relied on the orange Add to cart or Approve as its call to action should add its own single primary button.** NewsletterForm's Subscribe is secondary for the same reason (the store footer carried it on every page); the demo's pricing page keeps a primary Get started only on the recommended tier (Field).
- **A link-variant Button keeps the height of its text in a flex row that stretches its items.** Its wrapper is `inline-flex` since this release, and in a row beside a taller sibling the link grew to that height with its label centred in it; the wrapper is `h-fit` now, so it stays one line tall and `items-center` on the row still centres it.
- **The Calendar's today bar rides above the underline on a picked day that is also today,** instead of touching it.

### Added
- **`pressedButtonClasses`:** the pressed, current or open look of a toggle Button, exported from `Button.tsx` and the atoms barrel (see above).
- **The resize handle names what it resizes.** The SidePanel and Sidebar separators carry `aria-controls` pointing at the panel or nav (its `id`, or a generated one); Sidebar takes an optional `id`. `useEdgeResize` requires a `controls` id.
- **`label-nav`** in DESIGN.md's type roles: the NavRail item label, 12px body, sentence case.
- **`--color-surface-selected`** (`surface.selected`): the surface behind a selected or current item, `#202a38` in dark (a literal: the dark ramp has no stop that close to the page) and `#dee3ec` in light, where it is a ramp mix like `surface.sunken` (`neutral.50` mixed 42% toward `neutral.100` in OKLab), so a Theme Builder neutral preset re-tints it. It is for any selected, current or pressed item, not only navigation. Gated: `text.primary` on it at 4.5:1, the signal indicator bar on it at 3:1, the focus ring on it at 3:1, in both themes and under every accent and neutral preset. **Manual follow-up:** `figma/snapshot.json` already lists `color-surface-selected` (names only, no values), ahead of the Figma file; the variable has to be created there by hand, with the value `#202a38` in the dark mode and **`#dee3ec`** in the light mode.
- **Sidebar resize handle:** `width` with `onWidthChange` puts a separator handle inside the inline-end edge, dragged or moved with the arrow keys (16px, Shift 64px; Home and End for the bounds). `minWidth` (200), `maxWidth` (400) and `resizeLabel` set the limits and the handle's name; `SIDEBAR_WIDTH` is exported. A resizable Sidebar reserves an 8px lane at its end so the handle never covers an action. SidePanel's edge drag and the Sidebar's share one helper, `src/lib/edge-resize.ts` (`useEdgeResize`, `clampWidth`).
- **Sidebar item `badge`:** `{ text, tone, label? }` draws a solid Badge after the label and before the count. The label truncates and the badge never does; the item's name reads "<label>, <badge label or text>".
- **A "Beside a field" example on the Button page,** a row of a `sm` Input and `sm` Buttons, which `e2e/button-alignment.spec.ts` measures: the same top and the same height within 1px.

## 0.17.0 — 2026-12-03

### Added
- **NavRail** (organism): a 64px bar down the far left of an app, for its few app-wide sections, each an icon over an 11px uppercase label. Picking one usually swaps the Sidebar beside it. An item is a link (`href`) or a button (`onSelect`), never both; `current` gives it the signal fill and `aria-current="page"`. `count` puts a badge on the icon (capped at 99+, read as "Work, 3" with the real number), and `dot` marks something new without a number. `footerItems` pin settings and help to the bottom when the rail has a height. A label of up to eight letters (Settings) fits whole; a longer one ends in an ellipsis, and the tooltip on hover and focus shows it whole. It needs the root `TooltipProvider`, and a `renderLink` that returns one element, or the item loses its tooltip.
- **ChatDock** (organism): a chat window in the bottom-right corner over any page (full width along the bottom below 768px), so a person can talk to the assistant without leaving their work. It is a non-modal dialog: no scrim, no focus trap, and the page keeps working. Ctrl+J (Cmd+J) opens and closes it from anywhere, a text field included, so the browser's downloads list never opens instead; the key is left alone inside a modal dialog and in a field whose own handler called `preventDefault` (a terminal). Opening puts focus in the footer's text box; Escape, Close and Ctrl+J give it back to where it was. `minimized` with `onMinimizedChange` folds it to its header bar and keeps the draft and the scroll position. A dock closed while minimized opens restored, from Ctrl+J or the page's own button. It renders into `document.body` through a portal. Mount one near the root of the app. Toasts appear in the same corner and draw over it.
- **ShortcutList** (molecule): keyboard shortcuts in named groups, one `dl` per group, each key a Kbd cap. A shortcut is a list of steps, each a chord: `[['G'], ['W']]` reads "G then W", `[['Ctrl', 'K']]` reads "Ctrl + K". A shortcut with no keys says "Not set". `onEdit` adds an Edit button to every row, for a settings page; `headingLevel` sets the group titles' level.
- **Markdown** (molecule): a markdown string in the system's type: CommonMark plus GitHub's tables, task lists, strikethrough and autolinks. Code sits on `surface.sunken` in the mono font, tables take DataTable's cells, and links take Link's signal tone; an http or https link opens a new tab, and `renderLink` takes the rest. Raw HTML in the source is shown as text, and a `javascript:` link is not a link. A footnote keeps its visually hidden heading and a back-link named "Back to reference 1". Images load lazily with no referrer, but every image URL in the source is still fetched when the note renders. **New dependencies:** `react-markdown` (^10.1.0) and `remark-gfm` (^4.0.1). The registry item declares both, so `shadcn add` installs them.
- **Sidebar nested items and row actions:** an item's `children` are pages under it (a project's tasks), indented one level behind a fold toggle named "<label> items" with `aria-expanded`, as a group's title has; one level only. `defaultOpen` sets whether they start shown, and a current child always opens them. `action` puts a small icon button at the right of the row, shown on hover and on focus and always in the tab order.
- **KanbanBoard `KanbanColumn.icon`:** drawn before a column's title, in the title's colour, hidden from screen readers.

### Changed
- **Sidebar items are keyed by `href`, not by their index,** so an item's fold state follows it when a dynamic list reorders. Items that share an href (`'#'` placeholders, two entries for one route) take a numbered suffix, so they still render without a duplicate-key warning.
- **Sidebar: a current child opens its group,** as a current item always has, including when the current page moves into a folded group later.
- **Sidebar: the count column stays aligned when a group has actions or children.** A row without a fold toggle or an action keeps that width free when a sibling has one; a child row never keeps the toggle's width, since it cannot fold.

## 0.16.0 — 2026-11-25

### Added
- **SidePanel** (organism): a wide panel docked beside the page's content, for reading and editing one item while the board or list it came from stays in view and usable. It is the non-modal counterpart of Sheet: no scrim, no focus trap, no portal, so opening another item swaps its content without closing anything. The leading edge resizes it, by pointer or with the arrow keys (a `separator` with a value); `width` / `defaultWidth` / `minWidth` / `maxWidth` / `onWidthChange` let a page remember the width. `eyebrow`, `actions` and a pinned `footer` cover an issue tracker's header and Save row. Escape inside it closes it and returns focus to the opener. Below 768px it covers the screen.
- **CommentThread** (organism): comments on one item with an avatar, author, time, Reply, Edit and Delete, replies one level deep, and a comment box (Ctrl+Enter sends). Comments by an assistant (`author.assistant`) carry an AiLabel. Delete asks in an AlertDialog. Controlled through `onAdd(body, parentId)`, `onEdit` and `onDelete`; a returned promise keeps the button busy, and a rejected one keeps the text.
- **Attachments** (molecule): a grid of attached files (image preview, name as a link, size, Remove) and a drop zone with Choose files. A pasted image is added too. It never uploads: `onAdd` gets the `File`s that passed `accept` and `maxSize`, and the rest are refused with a message. Helpers: `formatBytes`, `acceptsFile`.
- **KanbanBoard `selectedItemId`**: the card whose details are open beside the board gets the selection border and `aria-current`.

## 0.15.2 — 2026-11-25

### Docs
- **`public/DESIGN.md` takes up the DESIGN.md spec's November additions** (google-labs-code/design.md #178 to #183, not yet in a linter release):
  - 20 component recipes with their states, read off the source: Button primary, secondary, ghost and danger with their hover states and sizes, Input with its placeholder and disabled fill, Checkbox checked, Tabs, Card, Alert, Toast, Tooltip, Tag and Stat.
  - `motion` tokens named by what moves (`state-change`, `surface-enter`, `surface-exit`, `button-arrival`, and others), under a Motion & Micro-interaction section.
  - Four more type roles (`display-lg`, `headline-sm`, `label-sm`, `label-xs`), 11 in all.
  - The page gutter as breakpoint-grouped spacing.
  - Voice & Content Strategy covering the spec's six topics.
  - `@docs/components/<slug>.md` references, the spec's form for a file an agent reads on demand.
  - Explicit Do and Don't lists.
  - Responsive Behavior and Known Gaps sections.
- **Every recipe, motion role and type role names the source line it came from.** `agent-docs.test.ts` checks that each line is still there, that each Do and Don't restates an `AGENTS.md` rule, and that every `@` reference resolves.
- **The published linter (@google/design.md 0.4.0) gives one expected warning,** on the `motion` group, which it predates. The test allows exactly that warning, and it fails once an installed linter reads `motion`, so the allowance is removed then.

### Fixed
- **DESIGN.md's Input recipe said 16px body text;** Input's default size is 14px (`text-sm`).
- **DESIGN.md's Card recipe and the `--spacing-6` description said a Card pads at 24px;** Card pads at 20px (`p-5`). `--spacing-6` now names what does use 24px.
- **`--color-accent-signal-glow` said the Card uses it.** Nothing has painted it since the glow was removed; it now says it is reserved.

## 0.15.1 — 2026-11-24

### Fixed
- **The package's own `AGENTS.md` pinned `division-ds@0.14.0`** in its MCP install line. 0.15.0 was published before its version bump was merged, so the published copy kept the old pin. No code changed; this release only corrects the pins.

### Changed
- **The release workflow refuses an unbumped main.** Before it builds, `scripts/check-release-version.mjs` checks that `DS_VERSION`, the newest CHANGELOG heading and every `division-ds@` pin in `AGENTS.md` and `public/install.md` already say the version being published, and stops with what is wrong if they do not.
- **CI hardening** (a GitHub Actions security review). The release now runs as two jobs: the one that installs dependencies has no publish permission, and the one that publishes installs nothing and runs no repository code, so a compromised dependency can't publish `division-ds`. The typed version reaches the shell only as an environment variable. Every action in every workflow is pinned to a commit SHA, Dependabot keeps those pins current once a month, and the agent-policy job no longer leaves its write token on disk.

### Docs
- **`DESIGN.md` now follows the DESIGN.md format** (Google Labs' open spec, version `alpha`), and the official linter passes it with no errors or warnings. The tokens moved into YAML front matter: colours that are the same in both themes at the top level, the rest under `dark` and `light`, plus the seven type roles, spacing, rounding and 112 colour pairs. The body uses the spec's sections in the spec's order (Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion, Voice & Content Strategy, Components, Do's and Don'ts). Each key is the CSS variable without `--color-`, so `colors.dark.text-primary` is `var(--color-text-primary)`. The 17 Terminal ANSI colours stay out of the front matter (only Terminal applies them), and motion stays in a table until the published linter reads a motion group.
- The linter (`@google/design.md` 0.4.0, a dev dependency) runs in `agent-docs.test.ts`, so `npm run verify` fails on any warning: a colour no pair uses, a text pair below AA, or a section out of order. The test also checks that every colour matches the theme files and that each type role is still what its component sets. `npm run check:design-md` runs the linter alone.

## 0.15.0 — 2026-11-24

### Added
- **KanbanBoard: columns people manage.** Every part is turned on by its own callback, so a board that passes none looks and behaves exactly as before.
  - **Column colour.** `KanbanColumn` takes `color`, a category colour (Badge's names). The title takes `category.<c>.text`, and the fill is laid over the column at 8% and over each card in it at 4% more (`KANBAN_TINT`). These are layers rather than mixed colours, so every value is still a token. The contrast gate measures 240 new pairs per theme: the header, the empty-column drop outline and the focus ring on every column colour, and every text token a card may use (text.primary, text.secondary, the five accent texts, all ten category texts) on every card colour. All are AA in both themes. The lowest is accent.hostile.text on a yellow card in dark theme, at 4.56:1. text.muted is not gated there, so a card on a coloured column does not use it.
  - **Card limit.** `KanbanColumn` takes `limit`, a work-in-progress limit. The header shows "Limit 2/3", read out as a sentence, and "Over limit" in the warning tone past it. A move is never blocked.
  - **Move columns.** With `onColumnMove`, a press on a column header lifts the whole column, cards and all, with the card's lift and settle motion. Move left and Move right in the column's menu are the way to do it without dragging (SC 2.5.7), so columns need no keyboard drag. Focus stays on the moved column's More button.
  - **Add, edit, delete.** `onColumnAdd` puts an Add column button in each header, and the new column goes after that one; a board with no columns shows one Add column button. `onColumnEdit` and `onColumnDelete` add Edit and Delete to a More menu, named "<title> column options". Add and Edit share one dialog (Name, Colour with swatches, Card limit) with the system's form errors. Delete confirms in an AlertDialog that, for a column with cards, asks where they go (the next column by default, or deleted with it), so a delete never takes work by surprise. Dialogs open once the menu has handed focus back to the More button, and focus returns there afterwards. After a delete, focus moves to the next column.
  - **Add card.** `onAddCard(columnId)` puts a ghost Add card button at the foot of each column (`addCardLabel`).
  - **Table view.** `tableColumns` (DataTable's column shape) turns on a Board / Table switch. The table lists the same cards with a Status column (`statusLabel`) holding each card's column as a Select. Rows keep their place when that changes, as in Notion. The view can be controlled with `view` / `defaultView` / `onViewChange`.
  - Helpers: `applyKanbanColumnMove`, `applyKanbanColumnAdd`, `applyKanbanColumnDelete`. Types: `KanbanColumnDraft`, `KanbanView`.

## 0.14.0 — 2026-11-21

### Changed
- **Dialog: responsive sizes, after Carbon's modal scale.** `size` is now `'xs' | 'sm' | 'md' | 'lg'` and defaults to `'sm'`. Wide screen: xs 20rem, sm 32rem (the old default width, so a dialog with no `size` looks the same), md 42rem, lg 90% of the window. Below 640px, xs and sm stay floating cards, md fills the width inside a 16px margin and lg goes full screen. Header and body padding is 20px on phones. **Migration:** `size="md"` used to mean 32rem; pass `sm` to keep it. `size="sm"` used to be 24rem and is now 32rem; pass `xs` for a compact confirm.

### Docs site
- **Readable by crawlers and AI assistants.** `npm run prerender` (after the build) writes every route as its own HTML file: its own title, description, canonical, JSON-LD (SoftwareSourceCode, TechArticle, breadcrumbs) and the page as it renders. Before, crawlers that don't run JavaScript got about six words and one shared title on every route. Demo screens like cart and checkout are `noindex`, and a `sitemap.xml` lists the 101 indexable routes. React takes over the snapshot without a flash. The prerender code runs only on the docs site; nothing new ships in the package or the registry.
- **Link previews:** Open Graph tags and a 1200x630 card, so a shared link shows a preview on LinkedIn, Slack and X.

## 0.13.0 — 2026-11-18

### Changed
- **Tabs: overflow without a scrollbar.** A horizontal row that does not fit hides its scrollbar and fades the edge that still hides tabs (a CSS mask with animated widths). On touch, a swipe glides and snaps the leftmost tab to the start. With a mouse, a chevron button sits over each fade, fades in and out instead of mounting, and scrolls about one width. At the end of the row a button the pointer is still on stays put, dimmed and disabled, until the pointer leaves, so a repeat click doesn't land on whatever is underneath. Keyboard focus is kept clear of both through `scroll-padding`. The chevrons are out of the tab order and hidden from screen readers. The hairline moved from the list to a new wrapper (`data-tabs-scroller`) so the mask doesn't fade it. Vertical tabs are unchanged.

## 0.12.0 — 2026-11-16

Readability for dense, data-heavy screens, ported from Command Center's prototype: a data font, a brightness ladder for row state, six components and small additions to six more. Signal orange stays the only accent; the display and body faces do not change.

### Added
- **Tokens.** `--font-data` (the JetBrains Mono stack) and a `.font-data` class (mono with tabular figures) for numbers, values, counts, ids, meta and logs, never prose. `--color-text-active` / `--color-text-rest` / `--color-text-pending`, a state ladder that changes brightness, never size (pending is #7b8592 dark, #4f5a69 light; 4.66:1 or more on base, raised and sunken in both themes). `--color-surface-overlay`, surface.sunken at 85%, for a panel floating over a canvas.
- **KnowledgeGraph** (organism): a 3D map of linked notes with glowing points, dust and folder pills. A click makes a note active in place: a glow flows out along its links at a steady speed, the note is held in a crosshair ring, and a callout sits on a leader line. A crosshair cursor, an AZ/EL readout, and Reset view (top right, and the centre dot) to clear the pick and fly back to the overview; `focusId` from outside the map flies the camera to the note, and any drag or zoom takes the camera back at once. `highlight`, `hideOrphans`, `focusId`, `previewId`, `aside`, `onSelect(id | null)`, `onOpen`. three.js loads in its own chunk; without WebGL 2 the note list is shown instead; nothing moves on its own.
- **PanelHeader**: a numbered accent tag, a tracked display title and a data readout.
- **MeterRow**, with **MeterBar** and **MeterAxis**: label, data value and a 2px category bar, linear or log.
- **SegmentedMeter**: a count out of a small total as squares, filled, empty or struck.
- **StatusChip**: one uppercase word on a solid Badge tone.
- **LogFeed**: a short numbered event list in the data font, newest line bright.

### Changed
- **Stat** `variant="kpi"` (a compact tile) and `accent` (kpi only: one signal-fill tile).
- **ListItem** `bar` (a MeterBar under the row); `meta` is in the data font.
- **Sidebar** item `bar`, group `count`, `onOpenChange` and a controlled `open`; item counts in the data font; labels truncate in a narrow column instead of pushing the count out.
- **DataTable** numeric cells, **Stepper** step numbers and the **StatusTracker** summary use the data font.

## 0.11.0 — 2026-11-14

The first change written by the agent runner: Victor approved issue #6, the runner opened the pull request as division-ds-agent, Victor reviewed and merged it.

### Added
- **Progress `shape="ring"`** (issue #6). A circular indicator with the readout in its centre and the label beneath, for a countdown or session timer. Same `value`/`max`/`tone`/`showValue` contract as the bar; `allowOverMax` does not apply (the value is clamped). It is not a live region, so a timer that ticks every second stays quiet; announce milestones from the app's own status message. The default is still `bar`, so existing screens do not change.

## 0.10.0 — 2026-11-12

Four fixes that came out of the stress-test apps, each filed through `request_change` as a public issue first.

### Added
- **Progress `allowOverMax`** (issue #4). A value above max shows as it is instead of clamping: a budget at 112% reads "112%" in the hostile text colour, the track rescales to span the value, a marker shows where max sits and the part past it paints hostile. `aria-valuenow` is the real value and `aria-valuetext` reads "112%, 12% over". Off by default, so existing screens do not change.
- **A six-step severity scale** (issue #5): 18 semantic tokens, `--color-severity-1…6-text|fill|ink`, light and dark, built from existing primitives. Every pair passes 4.5:1 in both themes. **Badge `severity` (1–6)** uses it, for ordered levels such as air quality; the types reject it together with `tone` or `color`. The scale is in Figma (Color collection) and on the Color guideline page.
- **Select `iconInTrigger`** (issue #2). Shows the chosen option's icon in the closed field too, for options people recognise by their icon. New docs example: countries with flags.
- **The Color guideline page lists the category colours and the severity scale**; the tokens browser lists every semantic token, not only primitives.

### Changed
- **ChartPanel: the y-axis sizes itself to its widest tick label** (issue #3). "€2,200" no longer renders as ":2,200" at the default width. `axisWidth` still overrides it.
- **Search understands intent better** (issue #2), in the MCP `search` tool and on the docs site: filler words are ignored, pick / choose / select / choice / option count as one intent, and an exact name match wins. "pick a country" now returns Select first.

## 0.9.1 — 2026-11-11

### Changed
- The first release published by the GitHub release workflow (npm trusted publishing). No change to the components.

## 0.9.0 — 2026-11-11

### Added
- **MultiSelect `createHint`.** In creatable mode, a line at the top of the open panel tells people that typing creates a new option. It came from Command Center's label picker, through `request_change`.

### Changed
- The portfolio and docs links point to victorilioiu.com.

## 0.8.0 — 2026-11-06

### Added
- **Two MCP tools that report back: `request_change` and `report_drift`.** A project's agent asks for a missing prop, variant, token or component, or reports a rule it keeps failing, and the request becomes an issue on the public repository instead of a patch to the installed copy. Duplicates are added as a comment on the existing issue. Without `DIVISION_DS_GITHUB_TOKEN` the request is saved as JSON in `./division-ds-requests/`. Invisible characters are removed and each issue is marked as a report, not instructions. The MCP server now has 10 tools.

## 0.7.1 — 2026-11-06

### Fixed
- **Select: a long list scrolls.** The list is capped at 24rem or the room left on screen, whichever is smaller, keeps 16px from the window edges (`collisionPadding`), and scrolls inside the Viewport, so the crosshair stays on the frame's corners and there is no horizontal scrollbar. New docs example: "Long list" (30 months).
- **DropdownMenu: the same fix** for `DropdownMenuContent` and `DropdownMenuSubContent`: an inner scroll wrapper capped by `--radix-dropdown-menu-content-available-height`, plus `collisionPadding={16}`. Before, a long menu ran off the screen.
- **Toast: removal timers are cleared on unmount.**

## 0.7.0 — 2026-11-03

### Added
- **KanbanBoard `renderCardMenu(item, moveTo, columnId)`.** Replaces the content of the card's Move control menu with your own DropdownMenu items (View, Edit, a Labels submenu, Delete). `moveTo(columnId)` is the built-in menu move: the card goes to the end of that column, `onMove` runs, the status region announces it and focus returns to the Move control, so a custom "Move to" submenu keeps the no-drag path (WCAG 2.5.7). Without the prop the menu is unchanged.
- **Badge `color`: ten category colours** (gray, brown, orange, yellow, green, teal, blue, purple, pink, red) for labels people make. The types reject `color` and `tone` together. Works with both emphases and sizes. A colour is a group, not a status; status stays `tone`.
- **`CATEGORY_COLORS` and `CategoryColor`**, exported so an app can give each new label a colour (for example at random) and store it with the label.
- **30 semantic tokens, `--color-category-<colour>-text|fill|ink`**, light and dark. The contrast gate measures text on surface.base, sunken and raised, and ink on fill. All are at least 4.5:1; the lowest is 4.82:1.
- **Button `variant="link"` and Link: `tone="neutral"`.** Primary text with no underline until hover or keyboard focus, for clickable kanban card and list-row titles. The default `signal` tone is unchanged.
- **MultiSelect creatable mode:** `creatable`, `onCreate(text)` and `createLabel(text)`. When the typed text matches no option (ignoring case), the list ends with a `Create "<text>"` row, which is an ordinary option for the keyboard and screen readers. Enter or a click calls `onCreate` with the trimmed text and clears the field; the parent adds the option and its value.
- **Terminal `shiftEnter: 'newline' | 'default'`.** With `newline`, Shift+Enter sends ESC CR (`\x1b\r`), so chat programs such as Claude Code start a new line instead of submitting. Nothing is sent while `readOnly` is set, while an input method is composing, or when Ctrl, Alt or Meta is held.

### Changed
- **Button `variant="link"` now wraps long labels** (`whitespace-normal`, `break-words`, left-aligned) and its focus wrapper is `max-w-full min-w-0`, so a long title in a flex row wraps instead of sliding under nearby controls. Inline links in a sentence stay inline.

### Known
- The Figma sync check (`check:figma` and `figma-sync.test.mjs`) fails until the 30 category variables exist in Figma. Figma work is paused.
