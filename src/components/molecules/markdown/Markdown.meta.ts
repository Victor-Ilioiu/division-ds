import type { ComponentMeta } from '../../docs/meta'

export const meta: ComponentMeta = {
  name: 'Markdown',
  title: 'Markdown',
  aliases: ['Prose', 'Markdown renderer'],
  tier: 'molecules',
  slug: 'markdown',
  summary:
    "Renders a markdown string in the system's type. Headings use the display font, code the mono font, tables DataTable's look and links Link's signal tone. It reads GitHub's flavour (tables, task lists, strikethrough). Raw HTML in the source is shown as text and never runs, and a javascript: link is not a link.",
  whenToUse: [
    { level: 'should', statement: 'A markdown file or note, such as a README, a spec or a changelog.' },
    { level: 'should-not', statement: 'Text written in JSX, which uses the elements themselves.' },
  ],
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
  traits: [],
  keyboard: [
    { key: 'Tab', does: 'Moves through the rendered text in reading order: each link, and each code block and table, which are a stop of their own so they can be scrolled. Every code block and table is a stop, whether it overflows or not. Headings, images and task boxes are never stops.' },
    { key: 'Enter', does: 'On a link, follows it: a link to another site opens in a new tab, an in-page link (a footnote or its back-link) scrolls to its target, and any other link opens in the same tab, or through your router when renderLink is set. On a code block or table, nothing happens.' },
    { key: 'ArrowLeft', does: 'On a focused code block or table that is wider than the text, scrolls it left. Focus stays on it.' },
    { key: 'ArrowRight', does: 'On a focused code block or table that is wider than the text, scrolls it right to show the rest of the line. Focus stays on it.' },
  ],
  rules: [
    { sameAs: 'render-link', level: 'must' },
    {
      id: 'reading-width',
      level: 'should',
      statement: 'Give it a reading width with `className`, such as `max-w-prose`, because long lines are hard to read.',
    },
    {
      id: 'one-h1-with-page-header',
      level: 'should',
      statement:
        "Leave the file's own `#` title out of what you pass when the page already has a `PageHeader`, so the page has one `h1`.",
      checks: [
        {
          kind: 'manual',
          href: 'skills/division-ds/commands/review.md',
          note: 'the review checklist\'s "Headings" line: one `PageHeader`, so one `h1`',
        },
      ],
    },
    {
      id: 'no-markdown-for-app-copy',
      level: 'should-not',
      statement: "Use it for the app's own copy, because Markdown is for text that lives in files.",
    },
    {
      id: 'no-raw-html',
      level: 'must-not',
      statement:
        'Add `rehype-raw` or any plugin that renders raw HTML, because the source may come from anyone who can edit a file.',
    },
    {
      id: 'no-unchecked-remote-images',
      level: 'must-not',
      statement:
        'Render a source you have not checked for remote images, because every image URL in it is fetched from its host when the note renders.',
    },
  ],
}
