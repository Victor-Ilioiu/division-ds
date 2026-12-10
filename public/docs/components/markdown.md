# Markdown

> Renders a markdown string in the system's type. Headings use the display font, code the mono font, tables DataTable's look and links Link's signal tone. It reads GitHub's flavour (tables, task lists, strikethrough). Raw HTML in the source is shown as text and never runs, and a javascript: link is not a link.

- **Other names:** Prose, Markdown renderer
- Molecule. Source: `src/components/molecules/markdown/Markdown.tsx`
- Rendered docs page: `/components/markdown`
- One of 88 components: see [the index](README.md), which also maps other names and lists what is not in this system.

## When to use

Each line is a situation. SHOULD marks one this component is the answer to; SHOULD NOT marks one it is not, and names what to use instead and the condition that decides.

- **SHOULD** · A markdown file or note, such as a README, a spec or a changelog.
- **SHOULD NOT** · Text written in JSX, which uses the elements themselves.

## Import

```tsx
import { Markdown } from 'src/components/molecules/markdown/Markdown'
```

Paths are from the Division DS repository root. Installed with shadcn they start `src/division-ds/` instead of `src/` (`src/division-ds/components/...`); import them relative to your file. An install has no index barrels: import each component from its own file, never from `components/molecules`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `string` |  | Required. The markdown source. |
| `renderLink` | `(props: LinkRenderProps) => ReactNode` | `a plain a element` | Renders a link that stays in the app (a relative or root path), for a router. In-page anchors (#...) and http or https links never go through it. |
| `className` | `string` |  | Merged with the root's classes. When Tailwind utility classes clash, the later one wins. |
| `ref` | `Ref<HTMLDivElement>` |  | The root div. |

## Keyboard

Every key the component answers to, one per row, and what happens, including where focus goes. Keys are named as KeyboardEvent.key names them (`Escape`, `ArrowDown`, `PageUp`), with `Space` for the space bar and `Ctrl` for Control; a chord is joined with + (`Shift+Tab`). The same list is `keyboard` in `manifest/components.json`.

| Key | What happens |
|---|---|
| `Tab` | Moves through the rendered text in reading order: each link, and each code block and table, which are a stop of their own so they can be scrolled. Every code block and table is a stop, whether it overflows or not. Headings, images and task boxes are never stops. |
| `Enter` | On a link, follows it: a link to another site opens in a new tab, an in-page link (a footnote or its back-link) scrolls to its target, and any other link opens in the same tab, or through your router when renderLink is set. On a code block or table, nothing happens. |
| `ArrowLeft` | On a focused code block or table that is wider than the text, scrolls it left. Focus stays on it. |
| `ArrowRight` | On a focused code block or table that is wider than the text, scrolls it right to show the rest of the line. Focus stays on it. |

## Examples

Each is compiled and rendered on the docs page. Imports are omitted; see above.

### A project note: headings, code, a list, a quote and a table

```tsx
const NOTES = `## Run it

Start the dev server with \`npm run dev\`. It is pinned to port **5473**, and exits if the port is taken.

- \`npm run verify\` runs every gate and the unit tests.
- \`npm run registry\` rebuilds the install files.

> A dev server started in the background can outlive its shell. Stop it before the next run.

| Command | Does | Takes |
| --- | --- | ---: |
| \`npm run verify\` | Every gate and the unit tests | 7 min |
| \`npm run build\` | Type-check and build | 30 s |

\`\`\`bash
npx playwright test e2e/guidelines.spec.ts -g "Markdown"
\`\`\`

The table look is the same as [DataTable](/components/data-table).
`

<Markdown className="w-full max-w-prose">{NOTES}</Markdown>
```

### A task list, raw HTML and an unsafe link

```tsx
const CHECKLIST = `### Before the release

- [x] Update the counts
- [x] Run the gates
- [ ] Write the changelog

Raw HTML stays text: <script>alert('hi')</script>, and [this link](javascript:alert('hi')) is not a link.
`

<Markdown className="w-full max-w-prose">{CHECKLIST}</Markdown>
```

## Rules

Strongest first: MUST, SHOULD, MAY, SHOULD NOT, MUST NOT (RFC 2119). The address after a rule stays the same when its wording changes; a `division-ds#` address is a rule for every screen, from AGENTS.md. "Checked by" names what fails when code breaks the rule; a rule without one is checked by nothing, so hold it yourself.

- **MUST** · Pass `renderLink` to a component that renders links when the app has a router, as `({ href, ...rest }) => <Link to={href} {...rest} />`, because no component imports a router and the default is a plain `<a>`. (division-ds#render-link)
- **SHOULD** · Give it a reading width with `className`, such as `max-w-prose`, because long lines are hard to read. (markdown#reading-width)
- **SHOULD** · Leave the file's own `#` title out of what you pass when the page already has a `PageHeader`, so the page has one `h1`. (markdown#one-h1-with-page-header)
  - Checked by: a person, with `skills/division-ds/commands/review.md` (the review checklist's "Headings" line: one `PageHeader`, so one `h1`).
- **SHOULD NOT** · Use it for the app's own copy, because Markdown is for text that lives in files. (markdown#no-markdown-for-app-copy)
- **MUST NOT** · Add `rehype-raw` or any plugin that renders raw HTML, because the source may come from anyone who can edit a file. (markdown#no-raw-html)
- **MUST NOT** · Render a source you have not checked for remote images, because every image URL in it is fetched from its host when the note renders. (markdown#no-unchecked-remote-images)

## Anatomy

- **Root**: A div in the body font, 16px on a 28px line, text.primary. Set its width with className (max-w-prose reads best).
- **Headings**: h1 to h6 as written, in the display font, semibold, from 24px down to 14px.
- **Code**: Inline code is a mono chip on surface.sunken with a hairline. A fenced block is a pre on surface.sunken that scrolls sideways and takes focus for keyboard scrolling.
- **Table**: DataTable's header cells (mono, uppercase, 11px) and body cells, with hairlines between rows, in a wrapper that scrolls sideways.
- **Links**: Signal-tone links. An http or https link opens a new tab, with an icon and "(opens in a new tab)" for screen readers; any other link goes through renderLink.
- **Images**: At most the width of the root. Loaded lazily, and fetched with no referrer, so the host does not learn which page showed them.
- **Task list**: A drawn box, ticked in accent.ok.text when done, with "Done:" or "To do:" for screen readers, in place of a disabled checkbox.
