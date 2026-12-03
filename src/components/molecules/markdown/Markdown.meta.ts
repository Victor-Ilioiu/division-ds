import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Markdown',
  title: 'Markdown',
  tier: 'molecules',
  slug: 'markdown',
  summary:
    "Renders a markdown string in the system's type. Headings use the display font, code the mono font, tables DataTable's look and links Link's signal tone. It reads GitHub's flavour (tables, task lists, strikethrough). Raw HTML in the source is shown as text and never runs, and a javascript: link is not a link.",
  useWhen: 'Showing a markdown file or note: a README, a spec, a changelog.',
  notFor: 'Text you write in JSX: use the elements themselves.',
  anatomy: [
    { part: 'Root', description: 'A div in the body font, 16px on a 28px line, text.primary. Set its width with className (max-w-prose reads best).' },
    { part: 'Headings', description: 'h1 to h6 as written, in the display font, semibold, from 24px down to 14px.' },
    { part: 'Code', description: 'Inline code is a mono chip on surface.sunken with a hairline. A fenced block is a pre on surface.sunken that scrolls sideways and takes focus for keyboard scrolling.' },
    { part: 'Table', description: "DataTable's header cells (mono, uppercase, 11px) and body cells, with hairlines between rows, in a wrapper that scrolls sideways." },
    { part: 'Links', description: 'Signal-tone links. An http or https link opens a new tab, with an icon and "(opens in a new tab)" for screen readers; any other link goes through renderLink.' },
    { part: 'Images', description: 'At most the width of the root. Loaded lazily, and fetched with no referrer, so the host does not learn which page showed them.' },
    { part: 'Task list', description: 'A drawn box, ticked in accent.ok.text when done, with "Done:" or "To do:" for screen readers, in place of a disabled checkbox.' },
  ],
  props: [
    { name: 'children', type: 'string', description: 'Required. The markdown source.' },
    { name: 'renderLink', type: '(props: LinkRenderProps) => ReactNode', default: 'a plain a element', description: 'Renders a link that stays in the app (a relative or root path), for a router. In-page anchors (#...) and http or https links never go through it.' },
    { name: 'className', type: 'string', description: "Merged with the root's classes. When Tailwind utility classes clash, the later one wins." },
    { name: 'ref', type: 'Ref<HTMLDivElement>', description: 'The root div.' },
  ],
  keyboard: [
    { keys: ['Tab'], does: 'Moves through the links, and onto a code block or table that scrolls.' },
    { keys: ['←', '→'], does: 'Scrolls a focused code block or table sideways.' },
  ],
  dos: [
    'Give it a reading width with className, such as max-w-prose: long lines are hard to read.',
    'Pass renderLink under a router, so a link from one note to another stays in the app.',
    "When the page already has a PageHeader, leave the file's own # title out of what you pass, so the page has one h1.",
  ],
  donts: [
    "Don't add rehype-raw or any plugin that renders raw HTML. The source may come from anyone who can edit a file.",
    "Don't use it for the app's own copy. Markdown is for text that lives in files.",
    "Don't render a source you have not checked for remote images: every image URL in it is fetched from its host when the note renders.",
  ],
}
