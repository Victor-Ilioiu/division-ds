---
name: division-ds
description: Use when building or changing UI with Division DS (React 19, Tailwind 4, Radix; 88 components). Covers which component and token to use, the composition rules prop types cannot express (providers, FormField, button gaps, card borders), planning a screen's states, and how to check the result. Load it before writing any screen or component in a project that has Division DS components.
---

# Division DS

Generated from AGENTS.md by `npm run agent-docs`. Edit the rules there, not here.

This file is the core: what every screen needs. The topic and command files below hold the rest; load one when the work reaches it, not before.

## Plan first

Before writing a screen, list its regions and, for each, its states: empty, loading, error, success, and disabled or no permission. Pick a component for each from `public/llms.txt` by its "Best for" and "Not for". `commands/build.md` is the whole procedure.

## Where things are

| You want | Read |
|---|---|
| Every component, one line each with best for and not for | `public/llms.txt` |
| Whether a component exists: other names, and what is not in this system | `public/docs/components/README.md` |
| One component: props, examples, keyboard, its rules | `public/docs/components/<slug>.md` |
| Which token to use for what | `public/llms-tokens.txt` |
| Shared helpers: form errors, money, links, theme, streamed text | `public/docs/helpers.md` |
| The same as data | `public/manifest/components.json`, `public/manifest/tokens.json` |

Outside this repository, read the same files online: `https://victorilioiu.com/systems/division-ds/llms.txt`, `https://victorilioiu.com/systems/division-ds/docs/components/<slug>.md`, and so on. Add a component to a project with `npx shadcn@latest add https://raw.githubusercontent.com/Victor-Ilioiu/division-ds/main/public/r/<slug>.json`, or every component with `division-ds-all` as the slug. The setup steps, in plain text: `https://victorilioiu.com/systems/division-ds/install.md`.

## Check your work

- In a project that uses the components: `npx division-ds check <files or dirs>` (the checker is on npm; Node 22 or newer). It flags a raw colour, an invented token, touching buttons, an unknown prop, a value outside a prop's union and props that do not go together.
- In the Division DS repository itself: `npm run verify` (type-check, every gate, the unit tests).

A finding says what to write instead. `commands/fix.md` explains each one.

## Topics: load when

- `topics/colour.md`: choosing an accent, the text on a fill, or a status colour.
- `topics/layout.md`: laying out a page: the shell, background, width, type sizes, cards, links.
- `topics/forms.md`: a screen has a field, a form or more than one button.
- `topics/overlays.md`: adding a Dialog, an AlertDialog or a Sheet.
- `topics/feedback.md`: a screen reports a result or a wait: a toast, an alert, progress, a spinner.
- `topics/motion.md`: animating anything yourself.
- `topics/ai.md`: wording a chat.

## Commands: load when

- `commands/build.md`: building a new screen or page. Plans the regions and their states before any code.
- `commands/add.md`: adding one component to a screen that already exists.
- `commands/fix.md`: a gate, `division-ds check` or a test has failed and named a rule. What each message means and the fix.
- `commands/review.md`: a screen is written and you are about to say it is done. The checklist to run over it.

## Core rules

Each of these is something an agent got wrong or had to guess when it first used the system. Each
rule has a level, from strongest to weakest MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (as in RFC
2119), and an address such as `division-ds#focus-ring` that stays the same when the wording
changes. A component page lists its own rules the same way (`button#one-primary-per-page`) and
points to these by address rather than repeating them.

**Imports.** The docs write paths from the repository root (`src/components/atoms/button/Button`);
installed with shadcn, they start `src/division-ds/` instead of `src/`.
- **MUST** · Import a component or a helper from its own file by relative path, since there is no path alias: from `src/pages/Screen.tsx`, Button is `'../components/atoms/button/Button'` and `src/lib/money` is `'../lib/money'`. (division-ds#import-own-file)
- **MUST** · Take icons from `lucide-react` with `aria-hidden="true"` unless the icon is the only content, so a screen reader does not read a picture name beside the label. (division-ds#icons-aria-hidden)
- **SHOULD NOT** · Import a screen's components from the tier barrels (`components/atoms`, `/molecules`, `/organisms`), because they are for the system's own composition and the organisms barrel pulls the chart library into whatever imports it. (division-ds#no-tier-barrels)

**Colour.**
- **MUST** · Write every colour as a semantic token inside a Tailwind arbitrary value, such as `text-[var(--color-text-primary)]` or `bg-[var(--color-surface-base)]`. (division-ds#colour-tokens-only)
- **MUST NOT** · Write a hex, `rgb()`, a Tailwind palette class (`bg-red-500`, `text-white`) or a token name you have not seen in `llms-tokens.txt`, because an invented name fails silently in the browser and loudly in `npm run verify`. (division-ds#no-literal-colours)

**Providers.** One `<Toaster>` and one `<TooltipProvider>` sit at the root of the app (`AppShell`,
`DemoLayout` in this repository). A project that uses the components mounts both itself (step 4
of `install.md`).
- **SHOULD** · Assume both providers and keep a screen's toasts and tooltips, even when the screen is not mounted anywhere yet, because it will be mounted under one of the two shells. (division-ds#assume-providers)
- **MAY** · Call `useToast()` from any screen or component under the root. (division-ds#use-toast-freely)
- **MUST NOT** · Mount a second `Toaster` or `TooltipProvider`. (division-ds#one-provider-each)

**Focus.**
- **MUST** · Give anything focusable that you style yourself `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]`, so a keyboard user can see where focus is. (division-ds#focus-ring)

**Page title, empty, loading.** Plan these three before writing a screen. The demo's
`src/demo/states/` files are not part of the system.
- **SHOULD** · Give a page its title with `PageHeader`, which renders the `h1`. (division-ds#page-title)
- **SHOULD** · Show an empty list or result with `EmptyState`, passed as `emptyMessage` inside a `DataTable`. (division-ds#empty-state)
- **SHOULD** · Show a loading region as `Skeleton` shapes inside a `SkeletonGroup`, shown through `useDelayedLoading`. (division-ds#loading-skeleton)

**What the system does not have.** No Popover and no Combobox. The complete list, each with
what to use instead, is "Not in this system" in `public/docs/components/README.md`.
- **MUST NOT** · Build your own Popover or Combobox, because a single value is `Select` and several are `MultiSelect`. (division-ds#no-popover-combobox)
- **MUST NOT** · Reach into `src/demo/` from a component. (division-ds#no-demo-imports)

**Vocabulary.** Inside this repository, `npm run check:vocabulary` bans a list of words in `src/`,
`scripts/` and `e2e/` (the list is `scripts/lib/vocabulary.mjs`; it is not published with the
docs). The gate does not apply to a project that only uses the components.
- **SHOULD** · Run `npm run check:vocabulary` on sample copy too, because an ordinary phrase can match. (division-ds#vocabulary-sample-copy)
- **SHOULD** · Call the products in sample data "replicas". (division-ds#sample-replicas)
