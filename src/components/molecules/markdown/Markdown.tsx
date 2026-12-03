import { useRef, useState, type ComponentPropsWithoutRef, type ReactNode, type Ref, type RefObject } from 'react'
import ReactMarkdown, { type Components, type ExtraProps } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ExternalLink, Square, SquareCheck } from 'lucide-react'
import { cn } from '../../../lib/cn'
import { renderAnchor, type LinkRenderProps } from '../../../lib/render-link'
import { linkVariants } from '../../atoms/link/Link'

export type MarkdownProps = {
  /** The markdown source: CommonMark plus GitHub's tables, task lists, strikethrough and autolinks.
   *  Raw HTML in it is shown as text, never rendered. */
  children: string
  className?: string
  /** Renders a link that stays in the app (a relative path, or one starting with /), for a router.
   *  Defaults to a plain a element. Links to http and https open in a new tab instead. */
  renderLink?: (props: LinkRenderProps) => ReactNode
  ref?: Ref<HTMLDivElement>
}

const RING = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]'
const HEADING = 'font-display font-semibold text-[var(--color-text-primary)] mt-8 mb-3 first:mt-0'
// DataTable's header and body cells, so a table in a note reads as a table in the app.
const HEADER_CELL =
  'px-3 py-2 text-left align-bottom font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-secondary)]'
const CELL = 'px-3 py-2.5 text-left align-middle text-[var(--color-text-primary)]'

/** Drops the hast node react-markdown hands every component, so it never reaches the DOM. */
function own<T extends ExtraProps>(props: T): Omit<T, 'node'> {
  const rest: Omit<T, 'node'> & { node?: unknown } = { ...props }
  delete rest.node
  return rest
}

const isExternal = (href: string) => /^https?:\/\//i.test(href)

/** What an in-page anchor keeps from the source. A GFM footnote's reference and back-link find
 *  each other by id, and the back-link's only name is its aria-label (its text is an arrow). */
type AnchorProps = ComponentPropsWithoutRef<'a'> & ExtraProps & { 'data-footnote-ref'?: unknown; 'data-footnote-backref'?: unknown }
const anchorProps = (props: AnchorProps) => ({
  id: props.id,
  'aria-label': props['aria-label'],
  'aria-describedby': props['aria-describedby'],
  'data-footnote-ref': props['data-footnote-ref'],
  'data-footnote-backref': props['data-footnote-backref'],
})

type RenderLink = (props: LinkRenderProps) => ReactNode

/** Built once per Markdown: renderLink is read through the ref when a link renders, so a new
 *  renderLink function (an inline arrow) never changes a component type and remounts the note. */
function makeComponents(renderLink: RefObject<RenderLink>): Components {
  // A heading keeps the source's own class: the footnotes heading arrives as sr-only.
  return {
    h1: props => <h1 {...own(props)} className={cn(HEADING, 'text-2xl', props.className)} />,
    h2: props => <h2 {...own(props)} className={cn(HEADING, 'text-xl', props.className)} />,
    h3: props => <h3 {...own(props)} className={cn(HEADING, 'text-lg', props.className)} />,
    h4: props => <h4 {...own(props)} className={cn(HEADING, 'text-base', props.className)} />,
    h5: props => <h5 {...own(props)} className={cn(HEADING, 'text-sm', props.className)} />,
    h6: props => <h6 {...own(props)} className={cn(HEADING, 'text-sm text-[var(--color-text-secondary)]', props.className)} />,
    p: props => <p {...own(props)} className="my-4 first:mt-0 last:mb-0" />,
    strong: props => <strong {...own(props)} className="font-semibold text-[var(--color-text-primary)]" />,
    ul: props => <ul {...own(props)} className={cn('my-4 pl-6 list-disc', props.className === 'contains-task-list' && 'pl-0 list-none')} />,
    ol: props => <ol {...own(props)} className="my-4 pl-6 list-decimal" />,
    li: props => <li {...own(props)} className={cn('my-1 pl-1 marker:text-[var(--color-text-secondary)]', props.className === 'task-list-item' && 'pl-0')} />,
    blockquote: props => (
      <blockquote {...own(props)} className="my-4 pl-4 border-l-2 border-[var(--color-border-hairline-strong)] text-[var(--color-text-secondary)]" />
    ),
    hr: props => <hr {...own(props)} className="my-8 border-0 border-t border-[var(--color-border-hairline)]" />,
    code: props => (
      <code
        {...own(props)}
        className="font-mono text-[0.875em] px-1 py-0.5 bg-[var(--color-surface-sunken)] border border-[var(--color-border-hairline)] break-words"
      />
    ),
    // A code block scrolls sideways (code does not reflow), so it is focusable for keyboard
    // scrolling (axe: scrollable-region-focusable). The code inside drops its inline-code chip.
    pre: props => (
      <pre
        {...own(props)}
        tabIndex={0}
        className={cn(
          'my-4 p-4 overflow-x-auto font-mono text-sm leading-6',
          'bg-[var(--color-surface-sunken)] border border-[var(--color-border-hairline)] text-[var(--color-text-primary)]',
          '[&>code]:p-0 [&>code]:bg-transparent [&>code]:border-0 [&>code]:text-[length:inherit] [&>code]:break-normal',
          RING
        )}
      />
    ),
    table: props => (
      <div tabIndex={0} className={cn('my-4 overflow-x-auto', RING)}>
        <table {...own(props)} className="w-full border-collapse font-body text-sm" />
      </div>
    ),
    tr: props => <tr {...own(props)} className="border-b border-[var(--color-border-hairline)]" />,
    thead: props => <thead {...own(props)} className="[&>tr]:border-[var(--color-border-hairline-strong)]" />,
    th: ({ style, ...props }) => <th {...own(props)} style={style} className={cn(HEADER_CELL, style?.textAlign === 'right' && 'text-right')} />,
    td: ({ style, ...props }) => <td {...own(props)} style={style} className={cn(CELL, style?.textAlign === 'right' && 'text-right')} />,
    // An image URL in the source is fetched the moment the note renders: lazily, and without
    // telling the image's host which page it was shown on.
    img: props => <img {...own(props)} loading="lazy" referrerPolicy="no-referrer" className="max-w-full h-auto" />,
    // GFM task items: the disabled checkbox becomes a drawn box with the state in words, so a
    // screen reader hears "Done" or "To do" instead of an unlabelled checkbox.
    input: ({ type, checked }) =>
      type === 'checkbox' ? (
        <>
          {checked ? (
            <SquareCheck aria-hidden="true" className="inline-block w-4 h-4 mr-2 -mt-0.5 align-middle text-[var(--color-accent-ok-text)]" />
          ) : (
            <Square aria-hidden="true" className="inline-block w-4 h-4 mr-2 -mt-0.5 align-middle text-[var(--color-text-secondary)]" />
          )}
          <span className="sr-only">{checked ? 'Done:' : 'To do:'}</span>
        </>
      ) : null,
    a: (props: AnchorProps) => {
      const { href, children } = props
      const className = linkVariants({ tone: 'signal' })
      // react-markdown's default urlTransform empties an unsafe URL (javascript:, data: and the
      // like). Empty means no link at all: an a with href="" would still be clickable.
      if (!href) return <span>{children}</span>
      if (isExternal(href)) {
        return (
          <a href={href} target="_blank" rel="noreferrer" className={className}>
            {children}
            <ExternalLink aria-hidden="true" className="inline-block w-3 h-3 ml-1 align-baseline" />
            {/* A sibling text node, not inside the span: the name algorithm trims each part. */}
            {' '}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )
      }
      // An in-page anchor (a footnote, a heading link) never goes through a router.
      if (href.startsWith('#')) {
        return (
          <a href={href} className={className} {...anchorProps(props)}>
            {children}
          </a>
        )
      }
      return renderLink.current({ href, className, children })
    },
  }
}

/**
 * A markdown string as Division text: a note, a spec, a README. react-markdown with remark-gfm
 * parses it to React elements (never to an HTML string), and every element is mapped to a styled
 * tag: headings in the display font, code in the mono font on surface.sunken, tables with
 * DataTable's header and cells, links in Link's signal tone.
 *
 * Safety: there is no rehype-raw, so raw HTML in the source reaches the page as text, and the
 * default urlTransform stays, so a javascript: link arrives with no href and renders as plain text.
 */
export function Markdown({ children, className, renderLink = renderAnchor, ref }: MarkdownProps) {
  // New component functions on every render would remount every element of the note, losing a
  // selection, focus and scroll position, so they are built once and read renderLink from a ref.
  const link = useRef(renderLink)
  link.current = renderLink
  const [components] = useState(() => makeComponents(link))
  return (
    <div ref={ref} className={cn('min-w-0 font-body text-base leading-7 text-[var(--color-text-primary)] break-words', className)}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  )
}
