# Division DS: layout and type

> Load when laying out a page: the shell, background, width, type sizes, cards, links. Generated from AGENTS.md by `npm run agent-docs`. Edit the rules there, not here.

**Themes.** The theme is `data-theme="light"` or `"dark"` on `<html>` (`src/lib/theme.ts`); dark
is the default, and tokens switch on their own. The shell paints the page background
(`surface.base`) and supplies the gutter; in a project that uses the components, your own root
does this (step 4 of `install.md`).
- **MUST** · Paint `surface.base` on a form or an overlay itself, so its field colours never depend on what is behind it. (division-ds#form-paints-surface)
- **SHOULD** · Give a screen its own `max-w-*` and vertical spacing. (division-ds#screen-sets-width)
- **SHOULD** · Switch the theme with `setTheme()` from `src/lib/theme.ts`. (division-ds#set-theme)
- **SHOULD NOT** · Write theme logic in a screen, because a screen built from tokens follows the theme on its own. (division-ds#no-theme-logic)
- **SHOULD NOT** · Paint a page background on a screen, because the shell already paints `surface.base`. (division-ds#no-page-background)

**App navigation.**
- **SHOULD** · Use `Navbar` for a few views, with `current: true` on the open one, and `Sidebar` for many. (division-ds#navbar-or-sidebar)

**Type.** The type utilities are `font-display` (headings, figures), `font-body` (the default),
`font-mono` (labels, code) and `font-data` (numbers, ids, logs).
- **SHOULD** · Write a page title as `<h1 className="font-display font-semibold text-2xl">`, body as `text-base` or `text-sm`, and a label as `font-mono text-xs font-semibold uppercase tracking-[0.18em]`. (division-ds#type-recipes)
- **MAY** · Use Tailwind's own size, weight and spacing utilities, since only colour is restricted to tokens. (division-ds#tailwind-utilities)

**Text size.**
- **MUST** · Set secondary text at 14px or larger, except uppercase mono labels at 11 to 12px, NavRail item labels at 12px body in sentence case, and the `label`, `caption` and `micro` roles (13, 12 and 11px) for dense data and metadata (table cells, chips, counts, timestamps), never prose. (division-ds#text-size-floor)

**Cards.**
- **MUST** · Highlight or select a `Card` by setting its border inline with a token, as `style={{ border: '2px solid var(--color-accent-signal-fill)' }}`, because a border utility class does not win against the panel's own border. (division-ds#card-border-inline)
- **SHOULD** · Give the one link in an `interactive` card `className={cardLinkClass}` (from `Card`), so it stretches over the card. (division-ds#card-link-class)
- **MUST NOT** · Set `interactive` on a card that holds more than one link or button. (division-ds#interactive-card-one-action)

**Links.**
- **MUST** · Pass `renderLink` to a component that renders links when the app has a router, as `({ href, ...rest }) => <Link to={href} {...rest} />`, because no component imports a router and the default is a plain `<a>`. (division-ds#render-link)

**Charts and bundle size.** `ChartPanel` and `Sparkline` bring in recharts, a few hundred kB.
Without the split below, Vite warns about a chunk over 500 kB; the warning is about load time
only, and the build is fine.
- **SHOULD** · Load a route or screen that uses a chart with `React.lazy` and a `<Suspense>` fallback, so recharts lands in its own chunk and screens without a chart never download it. (division-ds#lazy-charts)
- **MAY** · Change a live chart's data as often as you like, because a chart animates its first draw only. (division-ds#live-chart-data)
