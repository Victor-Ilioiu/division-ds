import { describe, it, expect } from 'vitest'
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import { axeClean } from '../../../test/axe'
import { type LinkRenderProps } from '../../../lib/render-link'
import { Markdown } from './Markdown'

const NOTES = `# Commands

Run the **dev server** with \`npm run dev\`.

- Build
- Test

| Command | Does |
| --- | --- |
| \`npm run verify\` | Every gate |

\`\`\`bash
npm run registry
\`\`\`
`

describe('Markdown', () => {
  it('reads paragraphs in text.body and keeps headings in text.primary', () => {
    render(<Markdown>{NOTES}</Markdown>)
    const paragraph = screen.getByText(/Run the/)
    expect(paragraph.closest('[class*="text-[var(--color-text-body)]"]')).not.toBeNull()
    expect(paragraph.closest('[class*="text-[var(--color-text-primary)]"]')).toBeNull()
    expect(screen.getByRole('heading', { level: 1, name: 'Commands' })).toHaveClass('text-[var(--color-text-primary)]')
    expect(screen.getByRole('cell', { name: 'Every gate' })).toHaveClass('text-[var(--color-text-body)]')
  })

  it('renders headings in the display font', () => {
    render(<Markdown>{NOTES}</Markdown>)
    const heading = screen.getByRole('heading', { level: 1, name: 'Commands' })
    expect(heading).toHaveClass('font-display')
  })

  it('renders a list', () => {
    render(<Markdown>{NOTES}</Markdown>)
    const list = screen.getByRole('list')
    expect(list.tagName).toBe('UL')
    expect(screen.getAllByRole('listitem').map(item => item.textContent)).toEqual(['Build', 'Test'])
  })

  it('renders a GFM table with the DataTable look', () => {
    render(<Markdown>{NOTES}</Markdown>)
    const table = screen.getByRole('table')
    expect(screen.getByRole('columnheader', { name: 'Command' })).toHaveClass('font-mono', 'text-micro', 'uppercase')
    expect(screen.getByRole('cell', { name: 'Every gate' })).toBeInTheDocument()
    expect(table).toHaveClass('border-collapse')
  })

  it('sets inline and block code in the mono font', () => {
    const { container } = render(<Markdown>{NOTES}</Markdown>)
    expect(screen.getByText('npm run dev')).toHaveClass('font-mono')
    const pre = container.querySelector('pre')
    expect(pre).toHaveClass('font-mono')
    expect(pre?.textContent).toContain('npm run registry')
  })

  it('shows raw HTML as text: a script never becomes an element', () => {
    const { container } = render(<Markdown>{'Before\n\n<script>window.__ran = true</script>\n\nAfter <b>bold</b>'}</Markdown>)
    expect(container.querySelector('script')).toBeNull()
    expect(container.querySelector('b')).toBeNull()
    expect(container.textContent).toContain('<script>window.__ran = true</script>')
    expect((window as unknown as { __ran?: boolean }).__ran).toBeUndefined()
  })

  it('opens an external link in a new tab', () => {
    render(<Markdown>{'See [the spec](https://example.com/spec).'}</Markdown>)
    const link = screen.getByRole('link', { name: 'the spec (opens in a new tab)' })
    expect(link).toHaveAttribute('href', 'https://example.com/spec')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  })

  it('passes an internal link to renderLink', () => {
    const seen: LinkRenderProps[] = []
    const renderLink = (props: LinkRenderProps) => {
      seen.push(props)
      return <a href={props.href} className={props.className} data-router="">{props.children}</a>
    }
    render(<Markdown renderLink={renderLink}>{'Read [the plan](docs/plan.md).'}</Markdown>)
    const link = screen.getByRole('link', { name: 'the plan' })
    expect(link).toHaveAttribute('data-router')
    expect(seen[0].href).toBe('docs/plan.md')
    expect(link).not.toHaveAttribute('target')
  })

  it('keeps every element of the note when renderLink is a new function on each render', () => {
    const adapter = (tag: string) => (props: LinkRenderProps) => (
      <a href={props.href} className={props.className} data-router={tag}>
        {props.children}
      </a>
    )
    const source = '# Plan\n\nRead [the plan](docs/plan.md).'
    const { rerender } = render(<Markdown renderLink={adapter('first')}>{source}</Markdown>)
    const heading = screen.getByRole('heading', { name: 'Plan' })
    rerender(<Markdown renderLink={adapter('second')}>{source}</Markdown>)
    expect(screen.getByRole('heading', { name: 'Plan' })).toBe(heading)
    // The newest renderLink still draws the link.
    expect(screen.getByRole('link', { name: 'the plan' })).toHaveAttribute('data-router', 'second')
  })

  it('keeps a footnote working: the heading stays visually hidden, and the links keep their ids and names', () => {
    render(<Markdown>{'Bay 4 is full.[^1]\n\n[^1]: Counted on Monday.'}</Markdown>)
    const heading = screen.getByRole('heading', { name: 'Footnotes' })
    expect(heading).toHaveClass('sr-only')
    expect(heading).toHaveAttribute('id', 'footnote-label')
    const reference = screen.getByRole('link', { name: '1' })
    expect(reference).toHaveAttribute('id', 'user-content-fnref-1')
    expect(reference).toHaveAttribute('aria-describedby', 'footnote-label')
    expect(reference).toHaveAttribute('data-footnote-ref')
    const back = screen.getByRole('link', { name: 'Back to reference 1' })
    expect(back).toHaveAttribute('href', `#${reference.id}`)
    expect(back).toHaveAttribute('data-footnote-backref')
  })

  it('renders an internal link as a plain anchor without renderLink', () => {
    render(<Markdown>{'Read [the plan](docs/plan.md).'}</Markdown>)
    const link = screen.getByRole('link', { name: 'the plan' })
    expect(link).toHaveAttribute('href', 'docs/plan.md')
    expect(link).not.toHaveAttribute('target')
  })

  it('never makes a javascript: URL clickable', () => {
    const { container } = render(<Markdown>{'[Click me](javascript:alert(1)) and <javascript:alert(2)>'}</Markdown>)
    expect(screen.queryByRole('link')).toBeNull()
    expect(container.querySelector('[href]')).toBeNull()
    expect(screen.getByText(/Click me/)).toBeInTheDocument()
  })

  it('shows a task list item as done or not, without an unlabelled checkbox', () => {
    render(<Markdown>{'- [x] Ship it\n- [ ] Write it up'}</Markdown>)
    expect(screen.queryByRole('checkbox')).toBeNull()
    expect(screen.getAllByRole('listitem').map(item => item.textContent)).toEqual(['Done: Ship it', 'To do: Write it up'])
  })

  it('loads an image lazily and sends no referrer with it', () => {
    render(<Markdown>{'![Bay 4 shelves](https://example.com/bay-4.png)'}</Markdown>)
    const image = screen.getByRole('img', { name: 'Bay 4 shelves' })
    expect(image).toHaveAttribute('loading', 'lazy')
    expect(image).toHaveAttribute('referrerpolicy', 'no-referrer')
  })

  it('merges a caller className and forwards a ref to the root', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = render(<Markdown className="max-w-prose" ref={ref}>{'Hi'}</Markdown>)
    expect(container.firstElementChild).toHaveClass('max-w-prose')
    expect(ref.current).toBe(container.firstElementChild)
  })

  it('is axe clean', async () => {
    const { container } = render(
      <Markdown>{`${NOTES}\n> A quote\n\n---\n\n1. One\n2. Two\n\n- [x] Done\n\n[A link](https://example.com)`}</Markdown>
    )
    expect(await axeClean(container)).toHaveNoViolations()
  })
})
