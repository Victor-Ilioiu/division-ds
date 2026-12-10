# Division DS: instructions for coding agents

A React 19 + Tailwind 4 + Radix design system: 88 components, tokens in three layers, light and
dark themes, WCAG 2.2 AA. This file is the entry point. It is short on purpose; everything it
points to is generated from the code, so it is current.

## Find what you need

| You want | Read |
|---|---|
| Whether a component exists: every one by tier, the names other libraries use (Modal is `Dialog`), and what is not in this system with what to use instead | [`public/docs/components/README.md`](public/docs/components/README.md) |
| The list of components, one line each with best for and not for | `public/llms.txt` |
| One component: props, examples as code, keyboard, its rules | `public/docs/components/<slug>.md` |
| Every component's props in one compact file | `public/llms-components.txt` |
| The whole system in one file, in the DESIGN.md format (tokens as YAML front matter), for a tool that takes one design file | `public/DESIGN.md` |
| Which token to use for what | `public/llms-tokens.txt` |
| Shared helpers: form errors, money, links, theme, streamed text | `public/docs/helpers.md` |
| The same as data | `public/manifest/components.json`, `public/manifest/tokens.json`, `public/manifest/rules.json` |
| Why a rule exists | `design.md` (long: search it by heading, do not read it whole) |
| Every command, and what fails silently | `commands.md` |
| The installable skill: a short core, topic files, and build / add / fix / review procedures | `skills/division-ds/SKILL.md` |

Read the component's page before its source. The page has the prop contract and working
examples; the source has the reasons, at ten times the length.

## Check your work

```
npm run verify
```

Type-check, every gate and the unit tests, in one command. It only compares: it changes no file in
the repository and writes no build output, so running it never breaks a "create only one file" rule.
A gate's message says what to change. To check a single file anywhere:
`node scripts/check-token-discipline.mjs path/to/File.tsx`.

## Working in a project that uses the components

`npm run verify` exists only in this repository. In another project, check every screen you
write before you finish:

```
npx division-ds check <files or dirs>          (from npm; Node 22 or newer)
node <path-to-division-ds>/scripts/division-ds.mjs check <files or dirs>   (the same, from a clone)
```

It runs the colour, button-spacing and AI copy gates and checks every Division DS element's props against
`public/manifest/components.json`: an unknown prop, a value that is not in the prop's union, or props
that do not go together (a component page's "Combinations", such as `<Button asChild loading>`).
Exit 1 means a finding; each one says what to write instead and names the rule it breaks by
its address (`division-ds#button-gap`). `division-ds rules --target <dir>`
installs these rules into that project's `AGENTS.md`, `GEMINI.md` and Cursor rules.
`division-ds skill --target <dir>` installs the skill into `.agents/skills/` (Codex, Cursor) and
`.claude/skills/` (Claude Code).

An agent that supports MCP can have the docs and the same checks as tools instead:
`claude mcp add division-ds -- npx -y division-ds@0.19.0 mcp` (`list_components`, `get_component`,
`search`, `get_tokens`, `validate_code`, `check_contrast`, `get_add_command`,
`get_review_checklist`, and two that report back: `request_change` and `report_drift`, which open
an issue on the public repository instead of patching the installed copy).

<!-- rules:start -->
## Rules

Each of these is something an agent got wrong or had to guess when it first used the system. Each
rule has a level, from strongest to weakest MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (as in RFC
2119), and an address such as `division-ds#focus-ring` that stays the same when the wording
changes. A component page lists its own rules the same way (`button#one-primary-per-page`) and
points to these by address rather than repeating them.

<!-- topic: core -->

**Imports.** The docs write paths from the repository root (`src/components/atoms/button/Button`);
installed with shadcn, they start `src/division-ds/` instead of `src/`.
- **MUST** · Import a component or a helper from its own file by relative path, since there is no
  path alias: from `src/pages/Screen.tsx`, Button is `'../components/atoms/button/Button'` and
  `src/lib/money` is `'../lib/money'`. (division-ds#import-own-file)
- **MUST** · Take icons from `lucide-react` with `aria-hidden="true"` unless the icon is the only
  content, so a screen reader does not read a picture name beside the label. (division-ds#icons-aria-hidden)
- **SHOULD NOT** · Import a screen's components from the tier barrels (`components/atoms`,
  `/molecules`, `/organisms`), because they are for the system's own composition and the organisms
  barrel pulls the chart library into whatever imports it. (division-ds#no-tier-barrels)

**Colour.**
- **MUST** · Write every colour as a semantic token inside a Tailwind arbitrary value, such as
  `text-[var(--color-text-primary)]` or `bg-[var(--color-surface-base)]`. (division-ds#colour-tokens-only)
- **MUST NOT** · Write a hex, `rgb()`, a Tailwind palette class (`bg-red-500`, `text-white`) or a
  token name you have not seen in `llms-tokens.txt`, because an invented name fails silently in
  the browser and loudly in `npm run verify`. (division-ds#no-literal-colours)

**Providers.** One `<Toaster>` and one `<TooltipProvider>` sit at the root of the app (`AppShell`,
`DemoLayout` in this repository). A project that uses the components mounts both itself (step 4
of `install.md`).
- **SHOULD** · Assume both providers and keep a screen's toasts and tooltips, even when the screen
  is not mounted anywhere yet, because it will be mounted under one of the two shells. (division-ds#assume-providers)
- **MAY** · Call `useToast()` from any screen or component under the root. (division-ds#use-toast-freely)
- **MUST NOT** · Mount a second `Toaster` or `TooltipProvider`. (division-ds#one-provider-each)

**Focus.**
- **MUST** · Give anything focusable that you style yourself
  `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]`,
  so a keyboard user can see where focus is. (division-ds#focus-ring)

**Page title, empty, loading.** Plan these three before writing a screen. The demo's
`src/demo/states/` files are not part of the system.
- **SHOULD** · Give a page its title with `PageHeader`, which renders the `h1`. (division-ds#page-title)
- **SHOULD** · Show an empty list or result with `EmptyState`, passed as `emptyMessage` inside a
  `DataTable`. (division-ds#empty-state)
- **SHOULD** · Show a loading region as `Skeleton` shapes inside a `SkeletonGroup`, shown through
  `useDelayedLoading`. (division-ds#loading-skeleton)

**What the system does not have.** No Popover and no Combobox. The complete list, each with
what to use instead, is "Not in this system" in `public/docs/components/README.md`.
- **MUST NOT** · Build your own Popover or Combobox, because a single value is `Select` and several
  are `MultiSelect`. (division-ds#no-popover-combobox)
- **MUST NOT** · Reach into `src/demo/` from a component. (division-ds#no-demo-imports)

**Vocabulary.** Inside this repository, `npm run check:vocabulary` bans a list of words in `src/`,
`scripts/` and `e2e/` (the list is `scripts/lib/vocabulary.mjs`; it is not published with the
docs). The gate does not apply to a project that only uses the components.
- **SHOULD** · Run `npm run check:vocabulary` on sample copy too, because an ordinary phrase can
  match. (division-ds#vocabulary-sample-copy)
- **SHOULD** · Call the products in sample data "replicas". (division-ds#sample-replicas)

<!-- topic: colour -->

**Fill, text, ink.** Each accent has three roles: `accent.<state>.fill` is a solid block,
`accent.<state>.ink` is the text on that block, and `accent.<state>.text` is coloured text on a
normal surface.
- **MUST** · Put `accent.<state>.ink` on `accent.<state>.fill`, and `accent.<state>.text` only on a
  normal surface. (division-ds#ink-on-fill)
- **MUST NOT** · Put `text.primary` on a fill. (division-ds#no-primary-text-on-fill)

**Status tones.** `ok` done or healthy; `warning` degraded or needs attention; `hostile` failed
or destructive; `info` in progress or neutral news; `signal` brand emphasis (a sale, the
selected thing); `neutral` inactive.
- **MUST** · Pair every status colour with a word, because colour alone is not a status. (division-ds#status-with-word)
- **SHOULD** · Pick a status tone by what it means, not by the colour you want. (division-ds#tone-by-meaning)

<!-- topic: layout -->

**Themes.** The theme is `data-theme="light"` or `"dark"` on `<html>` (`src/lib/theme.ts`); dark
is the default, and tokens switch on their own. The shell paints the page background
(`surface.base`) and supplies the gutter; in a project that uses the components, your own root
does this (step 4 of `install.md`).
- **MUST** · Paint `surface.base` on a form or an overlay itself, so its field colours never depend
  on what is behind it. (division-ds#form-paints-surface)
- **SHOULD** · Give a screen its own `max-w-*` and vertical spacing. (division-ds#screen-sets-width)
- **SHOULD** · Switch the theme with `setTheme()` from `src/lib/theme.ts`. (division-ds#set-theme)
- **SHOULD NOT** · Write theme logic in a screen, because a screen built from tokens follows the
  theme on its own. (division-ds#no-theme-logic)
- **SHOULD NOT** · Paint a page background on a screen, because the shell already paints
  `surface.base`. (division-ds#no-page-background)

**App navigation.**
- **SHOULD** · Use `Navbar` for a few views, with `current: true` on the open one, and `Sidebar`
  for many. (division-ds#navbar-or-sidebar)

**Type.** The type utilities are `font-display` (headings, figures), `font-body` (the default),
`font-mono` (labels, code) and `font-data` (numbers, ids, logs).
- **SHOULD** · Write a page title as `<h1 className="font-display font-semibold text-2xl">`, body
  as `text-base` or `text-sm`, and a label as
  `font-mono text-xs font-semibold uppercase tracking-[0.18em]`. (division-ds#type-recipes)
- **MAY** · Use Tailwind's own size, weight and spacing utilities, since only colour is restricted
  to tokens. (division-ds#tailwind-utilities)

**Text size.**
- **MUST** · Set secondary text at 14px or larger, except uppercase mono labels at 11 to 12px,
  NavRail item labels at 12px body in sentence case, and the `label`, `caption` and `micro` roles
  (13, 12 and 11px) for dense data and metadata (table cells, chips, counts, timestamps), never prose. (division-ds#text-size-floor)

**Cards.**
- **MUST** · Highlight or select a `Card` by setting its border inline with a token, as
  `style={{ border: '2px solid var(--color-accent-signal-fill)' }}`, because a border utility
  class does not win against the panel's own border. (division-ds#card-border-inline)
- **SHOULD** · Give the one link in an `interactive` card `className={cardLinkClass}` (from `Card`),
  so it stretches over the card. (division-ds#card-link-class)
- **MUST NOT** · Set `interactive` on a card that holds more than one link or button. (division-ds#interactive-card-one-action)

**Links.**
- **MUST** · Pass `renderLink` to a component that renders links when the app has a router, as
  `({ href, ...rest }) => <Link to={href} {...rest} />`, because no component imports a router
  and the default is a plain `<a>`. (division-ds#render-link)

**Charts and bundle size.** `ChartPanel` and `Sparkline` bring in recharts, a few hundred kB.
Without the split below, Vite warns about a chunk over 500 kB; the warning is about load time
only, and the build is fine.
- **SHOULD** · Load a route or screen that uses a chart with `React.lazy` and a `<Suspense>`
  fallback, so recharts lands in its own chunk and screens without a chart never download it. (division-ds#lazy-charts)
- **MAY** · Change a live chart's data as often as you like, because a chart animates its first
  draw only. (division-ds#live-chart-data)

<!-- topic: forms -->

**Forms.** `FormField` supplies the label, help and error, and keeps an `id` you pass to the
control. `useFieldErrors` holds the error state (signature in `public/docs/helpers.md`).
- **MUST** · Put `Input`, `Textarea`, `Select`, `MultiSelect` and `QuantityStepper` inside a
  `FormField` in a form. (division-ds#formfield-wraps-controls)
- **MUST** · Give `Switch`, `Checkbox` and `Radio` an `id` and a `<label htmlFor>`, because they
  are not `FormField` children. (division-ds#label-toggles)
- **MUST** · Render `ErrorSummary` at the top of a form after a failed submit and move focus to
  it. (division-ds#error-summary)
- **MUST** · Put a `RadioGroup` in a form inside a `<fieldset>` whose `<legend>` names it, as on
  the Radio page. (division-ds#radio-fieldset)
- **SHOULD** · Take a date with `DatePicker` in a `FormField`, whose value is 'YYYY-MM-DD'. (division-ds#date-picker)
- **MAY** · Leave a control repeated on every row of a list out of a `FormField`, named through
  its own `label` prop ("Role for Ilse Varga"). (division-ds#row-control-label)

**Buttons.**
- **MUST** · Give two or more buttons side by side a parent with a gap (`flex flex-wrap gap-3`),
  because buttons render inline-flex and touch without one; `DialogFooter` and `CardFooter`
  already are one. (division-ds#button-gap)
- **MUST** · Set `type="submit"` on the button that submits a form, because a `Button` is
  `type="button"` unless you say otherwise. (division-ds#submit-type)
- **MUST** · Give a busy button `loading`, not `disabled`, so it stays focusable and says it is
  busy. (division-ds#busy-loading)
- **SHOULD** · Say in text near a disabled button why its action is not available. (division-ds#say-why-disabled)
- **MUST NOT** · Put more than one primary (filled orange) button on a page, because the signal
  colour only means something when it is rare. (division-ds#one-primary)
- **MUST NOT** · Show a selected or current item in orange, because those use the neutral selected
  surface (`surface.selected`). (division-ds#selected-not-orange)

**Icon-only buttons.**
- **MUST** · Make a button that is only an icon an `IconButton` with its required `label`. (division-ds#icon-button-label)
- **MUST NOT** · Use a `Tooltip` in place of that label, because a tooltip adds detail and does not
  name the button. (division-ds#tooltip-not-label)

<!-- topic: overlays -->

**Overlays.**
- **MUST** · Confirm a destructive action in an `AlertDialog`, not a `Dialog`. (division-ds#destructive-alert-dialog)
- **SHOULD** · Use a `Dialog` for a task on top of the page, and a `Sheet` for filters, navigation
  on a narrow screen or one item's detail beside a list. (division-ds#dialog-or-sheet)
- **SHOULD** · Put a dialog's actions in `DialogFooter`. (division-ds#dialog-footer)
- **MUST NOT** · Open a dialog from a dialog or a sheet from a sheet. (division-ds#no-stacked-overlays)
- **MUST NOT** · Open a dialog or a sheet from a `DropdownMenu` item, because the item is gone by
  the time the overlay closes, so focus has nowhere to go. (division-ds#no-overlay-from-menu)

<!-- topic: feedback -->

**Feedback.** A `Toast` confirms something the person just did and then leaves.
- **MUST** · Show a failed load as an `Alert` in the `hostile` tone with a retry, not as an
  `EmptyState`. (division-ds#failed-load-alert)
- **SHOULD** · Show measurable work with `Progress`, a short wait inside a control or a line of
  text with `Spinner`, and a busy `Button` with `loading`. (division-ds#wait-indicators)
- **MUST NOT** · Put the only copy of anything in a `Toast`, because it leaves; a message that has
  to stay is an `Alert` in the page. (division-ds#toast-not-only-copy)

<!-- topic: motion -->

**Motion.** The components animate themselves, and the shell animates a route change. The classes
in `src/styles/motion.css`: `anim-snap-in` for an element arriving, `anim-draw-on` for a
hairline, `anim-arrive` or `anim-list-in` for content that replaces a placeholder,
`anim-value-switch` for a changed value. The tokens: `--duration-fast` for hover,
`--duration-base` by default, `--duration-slow` for a larger change, `--ease-snap`.
- **MUST** · Stop anything you animate yourself under `prefers-reduced-motion` (`motion-reduce:` in
  Tailwind). (division-ds#reduced-motion)
- **SHOULD** · Animate a screen with the classes and tokens above. (division-ds#motion-classes)
- **SHOULD NOT** · Add keyframes of your own to a screen. (division-ds#no-own-keyframes)
- **MUST NOT** · Make anything move on its own, such as autoplay. (division-ds#no-autoplay)

<!-- topic: ai -->

**Assistant copy.** The interface says "Assistant"; only its own messages say "I".
- **SHOULD** · Name an assistant button by its action, such as "Summarize". (division-ds#ai-name-action)
- **SHOULD** · Say "response", not "answer". (division-ds#say-response)
- **SHOULD** · Collect response feedback with `ResponseFeedback` in `actions`. (division-ds#response-feedback)
- **SHOULD** · Mark a value the assistant filled with `aiValue` on that `Input` or `Textarea`
  only, where leaving it unchanged accepts it. (division-ds#ai-value)
- **MUST NOT** · Label a button "AI". (division-ds#no-ai-label)
- **MUST NOT** · Write "please" or "!" in an assistant label. (division-ds#no-please)
<!-- rules:end -->

## Changing the system itself

- A component is a folder: `<Name>.tsx`, `<Name>.test.tsx`, `<Name>.meta.ts`, `<Name>Docs.tsx`.
  `<Name>.meta.ts` is the one description; the docs page and every file under `public/docs`,
  `public/llms*.txt` and `public/manifest` are generated from it.
- After changing a component's props, a meta file, a docs example or a token:
  `npm run agent-docs`, then `npm run verify`. A stale generated file fails a test.
- Every meta says when to use the component, first on its page (DSDS 0.25 `framing:
  when-to-use`): `whenToUse` is a list of situations, `{ level: 'should' | 'should-not',
  statement, alternatives? }`, at least one of each, should first. A should-not situation names
  the better component in `alternatives: [{ to, note }]`, and the meta's own `alternatives` list
  its look-alikes. `note` is the deciding condition, written to follow "Use <to> instead when",
  so it renders as one sentence. Look-alikes name each other: `npm run check:rules` fails a pair
  that points one way, a `to` that is not a component, and an alternative with no note. The
  first should situation is the "Best for" in `llms.txt`.
- `src/components/docs/meta.test.ts` holds each props table against the real TypeScript props,
  and runs the same when-to-use check on every meta. It also holds each meta's
  `traits` (every variant and state, each value with what it means) against the prop unions;
  shared meanings such as the status tones live once in `src/components/docs/traits.ts`.
- Props that must not be passed together, or that only work together, are a meta's `combos`
  (DSDS 0.25 `combos`): `{ subject, level, items, note, enforcedBy, example }`, where subject and
  items are trait ids or `trait.value` (`variant.link`). `enforcedBy` says what holds it: `types`
  (the wrong code does not compile, and `scripts/lib/combos.test.mjs` proves it), `runtime`,
  `check` (`division-ds check` and `validate_code` report it) or `none`. `npm run check:rules`
  fails a name that is not a trait or value of that component.
- A meta's `keyboard` (DSDS 0.25 definitions with `context: keyboard`) lists every key the
  component answers to, one row each: `{ key, does }`, the key named as KeyboardEvent.key names it
  (`Escape`, `ArrowDown`, a chord as `Shift+Tab`), with a Tab row always. `does` says what happens
  and where focus goes, never only the key again ("Activates it." fails). A component that takes no
  keyboard input says `{ none: '<one sentence why>' }`, which `npm run check:rules` refuses when its
  source renders anything focusable.
- Each rule above sits under a `<!-- topic: ... -->` marker that decides which skill file
  carries it; `core` is for the rules every screen needs. A rule before the first marker fails
  the generator.
- A rule, here or in a meta file's `rules`, has a level (must, should, may, should-not,
  must-not), a short kebab-case id and one sentence with its reason in it, no RFC words in
  capitals, and sits in level order. A negative rule names the thing not to do ("**MUST NOT** ·
  Put `text.primary` on a fill."). The id is the rule's address (`division-ds#focus-ring`,
  `button#no-danger-for-undoable`) and never changes: reword the sentence, keep the id. A rule
  that goes has its address added to `src/components/docs/retired-rules.json`, so it is never
  reused. A component bound by a rule above references it (`{ sameAs: 'focus-ring', level:
  'must' }`) rather than copying it. `npm run check:rules` checks all of this.
- How a rule is checked is its `checks` (DSDS 0.25; `checkedBy` is gone): `{ kind, href, role,
  note }`, where `kind` is `programmatic` (a test, a gate, the type checker), `discriminative`,
  `generative` or `manual` (a person, with `skills/division-ds/commands/review.md`). A meta file's
  rule carries its own; the rules above have theirs in `src/components/docs/system-rule-checks.ts`,
  and a reference brings them along. A check counts only if it fails when code breaks the rule;
  when nothing does, leave `checks` out and the page says so. Pages print "Checked by" under the
  rule. `npm run check:rules` fails a programmatic check with no `href`, or one naming a file that
  does not exist. `node scripts/check-rules.mjs --unchecked` lists the must and must-not rules no
  automated check holds.
- A meta's `aliases` are the names other libraries use for the component (`Modal` on Dialog,
  DSDS 0.25 `metadata.aliases`). Things the system does not have, with what to use instead, live
  in one file, `src/components/docs/not-in-system.ts`. Both feed the generated component index
  (`public/docs/components/README.md`) and the MCP lookup. The generator fails when a name points
  at two things (an alias that is another component, an export, or a missing name), and when a
  count of components typed in a README, `index.html` or the homepage differs from the manifest.
- A new token needs a sentence in `tokens/usage.json` and, if it is a colour pair, an entry in
  `scripts/lib/contrast-pairs.mjs`.
- The full procedure for adding a component is in `commands.md`, "Add a component".
