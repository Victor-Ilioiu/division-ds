import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { axeClean } from '../../test/axe'
import { ComponentDocs } from './ComponentDocs'
import { Example } from './Example'
import { Toaster } from '../molecules/toast/Toast'
import type { ComponentMeta } from './meta'

const meta: ComponentMeta = {
  name: 'Thing',
  title: 'Thing',
  aliases: ['Widget', 'Gizmo'],
  tier: 'atoms',
  slug: 'thing',
  summary: 'A thing.',
  whenToUse: [
    { level: 'should', statement: 'Naming a thing.' },
    { level: 'should-not', statement: 'Naming several things at once.', alternatives: [{ to: 'Things', note: 'there is more than one thing.' }] },
  ],
  requires: ['One provider at the root.'],
  anatomy: [{ part: 'Box', description: 'The box.' }],
  props: [
    { name: 'label', type: 'string', description: 'Its name.' },
    { name: 'tone', type: "'neutral' | 'ok'", default: "'neutral'", description: 'Its status.' },
  ],
  traits: [
    { id: 'tone', traitType: 'variant', kind: 'enum', vocabulary: 'status-tone', values: ['neutral', 'ok'] },
    { id: 'disabled', traitType: 'state', kind: 'boolean', vocabulary: 'disabled' },
  ],
  keyboard: { none: 'Not focusable: a test fixture with nothing to operate.' },
  rules: [
    { sameAs: 'focus-ring', level: 'must' },
    { id: 'name-it', level: 'must', statement: 'Give it a name, so a screen reader can say what it is.', example: { right: '<Thing label="Go" />' } },
    {
      id: 'short-name',
      level: 'should',
      statement: 'Keep the name to a `word` or two.',
      checks: [{ kind: 'programmatic', href: 'src/components/atoms/button/Button.test.tsx', role: 'test', note: 'a long name fails' }],
    },
    { id: 'no-a', level: 'must-not', statement: 'Pass `a`, because it was replaced by `b`.', example: { wrong: '<Thing a />', right: '<Thing b />' } },
  ],
}

describe('Example', () => {
  it('shows no code panel without a source', () => {
    render(<Example caption="Plain">content</Example>)
    expect(screen.queryByText('Code')).not.toBeInTheDocument()
  })

  it('shows the source it is given, in a named region, behind a disclosure', () => {
    render(
      <Toaster>
        <Example caption="Plain" source={'<Thing label="Go" />'}>
          content
        </Example>
      </Toaster>
    )
    expect(screen.getByText('Code').closest('details')).not.toHaveAttribute('open')
    expect(screen.getByRole('region', { name: 'tsx, Plain, source', hidden: true })).toHaveTextContent('<Thing label="Go" />')
  })

  it('copies the source and says so', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    const user = userEvent.setup()
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    render(
      <Toaster>
        <Example caption="Plain" source="<Thing />">
          content
        </Example>
      </Toaster>
    )
    await user.click(screen.getByText('Code'))
    await user.click(screen.getByRole('button', { name: 'Copy Plain, source', hidden: true }))
    expect(writeText).toHaveBeenCalledWith('<Thing />')
    expect(await screen.findByText('Copied: Plain, source')).toBeInTheDocument()
  })
})

describe('ComponentDocs, from metadata', () => {
  const page = () =>
    render(
      <MemoryRouter>
        <Toaster>
          <ComponentDocs meta={meta}>
            <Example caption="Plain">content</Example>
          </ComponentDocs>
        </Toaster>
      </MemoryRouter>
    )

  it('links its markdown twin', () => {
    page()
    expect(screen.getByRole('link', { name: 'This page as Markdown'})).toHaveAttribute('href', '/docs/components/thing.md')
    expect(document.head.querySelector('link[rel="alternate"][type="text/markdown"]')).toHaveAttribute(
      'href',
      '/docs/components/thing.md'
    )
  })

  it('copies its markdown twin, fetched from the same URL the link serves', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('# Thing\n'))
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    page()
    await user.click(screen.getByRole('button', { name: 'Copy as Markdown' }))
    expect(fetchMock).toHaveBeenCalledWith('/docs/components/thing.md')
    expect(writeText).toHaveBeenCalledWith('# Thing\n')
    expect(await screen.findByText('Copied')).toBeInTheDocument()
    vi.unstubAllGlobals()
  })

  it('says so when the markdown cannot be fetched', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 404 })))
    const user = userEvent.setup()
    page()
    await user.click(screen.getByRole('button', { name: 'Copy as Markdown' }))
    expect(await screen.findByText(/Copying failed/)).toBeInTheDocument()
    vi.unstubAllGlobals()
  })

  it('opens with when to use it, each situation tagged, the alternative a link with its condition', () => {
    page()
    const headings = screen.getAllByRole('heading', { level: 2 }).map(heading => heading.textContent)
    expect(headings.findIndex(text => /When to use/.test(text ?? ''))).toBeLessThan(headings.findIndex(text => /Examples/.test(text ?? '')))
    const should = screen.getByText('Naming a thing.').closest('li')!
    expect(should).toHaveTextContent('SHOULD')
    const not = screen.getByText('Naming several things at once.').closest('li')!
    expect(not).toHaveTextContent('SHOULD NOT')
    expect(not).toHaveTextContent('Use Things instead when there is more than one thing.')
    expect(screen.getByRole('link', { name: 'Things' })).toHaveAttribute('href', '/components/things')
  })

  it('names its other names under the markdown link', () => {
    page()
    const other = screen.getByText('Widget, Gizmo')
    expect(other.tagName).toBe('DD')
    expect(other.previousElementSibling).toHaveTextContent('Other names')
  })

  it('lists each variant value with its meaning and use, and the states', () => {
    page()
    expect(screen.getByRole('heading', { name: /Variants and states/ })).toBeInTheDocument()
    const values = screen.getByRole('region', { name: 'Thing tone values' })
    expect(values).toHaveTextContent('neutralDefault')
    expect(values).toHaveTextContent('Done or healthy: paid, delivered, passing, connected.')
    expect(values).toHaveTextContent('A task finished, or a system is working as it should.')
    expect(screen.getByText(/Turned off: it can not be used/)).toBeInTheDocument()
  })

  it('states what the component requires', () => {
    page()
    expect(screen.getByRole('heading', { name: 'Requires' })).toBeInTheDocument()
    expect(screen.getByText('One provider at the root.')).toBeInTheDocument()
  })

  it('lists the rules strongest first, each with its level as a tag and its address', () => {
    page()
    const rules = screen.getAllByRole('listitem').filter(item => /#/.test(item.textContent ?? ''))
    expect(rules.map(item => item.querySelector('span span')?.textContent)).toEqual(['MUST', 'MUST', 'SHOULD', 'MUST NOT'])
    expect(rules[0]).toHaveTextContent('division-ds#focus-ring · for every screen, from AGENTS.md')
    expect(rules[1]).toHaveTextContent('Give it a name, so a screen reader can say what it is.thing#name-it')
    // A code span in the sentence is set as code.
    expect(screen.getByText('word').tagName).toBe('CODE')
  })

  it('says what checks a rule, its own checks and those a system rule brings, and nothing under an unchecked one', () => {
    page()
    const rules = screen.getAllByRole('listitem').filter(item => /#/.test(item.textContent ?? ''))
    // focus-ring's checks come from system-rule-checks.ts: the review checklist's Focus line.
    expect(rules[0]).toHaveTextContent('Checked by: a person, with skills/division-ds/commands/review.md')
    expect(rules[2]).toHaveTextContent('Checked by: test src/components/atoms/button/Button.test.tsx (a long name fails).')
    expect(rules[1]).not.toHaveTextContent('Checked by')
    expect(rules[3]).not.toHaveTextContent('Checked by')
  })

  it("shows a rule's code, wrong beside right, each region named once by the rule's address", () => {
    page()
    expect(screen.getByRole('region', { name: 'tsx, thing#name-it, right' })).toHaveTextContent('<Thing label="Go" />')
    expect(screen.queryByRole('region', { name: 'tsx, thing#name-it, wrong' })).not.toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'tsx, thing#no-a, wrong' })).toHaveTextContent('<Thing a />')
    expect(screen.getByRole('region', { name: 'tsx, thing#no-a, right' })).toHaveTextContent('<Thing b />')
  })

  it('is axe clean', async () => {
    const { container } = page()
    expect(await axeClean(container)).toHaveNoViolations()
  })
})
