import { describe, it, expect, vi } from 'vitest'
import { createRef } from 'react'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axeClean } from '../../../test/axe'
import { ShortcutList, type ShortcutGroup } from './ShortcutList'

const GROUPS: ShortcutGroup[] = [
  {
    title: 'Go to',
    shortcuts: [
      { id: 'go-work', label: 'Go to Work', keys: [['G'], ['W']] },
      { id: 'go-docs', label: 'Go to Docs', description: 'Project notes and specs', keys: [['G'], ['D']] },
    ],
  },
  {
    title: 'Anywhere',
    shortcuts: [{ id: 'palette', label: 'Open the command palette', keys: [['Ctrl', 'K']] }],
  },
]

/** The keys' text with runs of whitespace collapsed: what a screen reader reads. */
const keysText = (label: string) => {
  const descriptions = screen.getByText(label).closest('[data-shortcut-row]')?.querySelectorAll('dd') ?? []
  return ([...descriptions].at(-1)?.textContent ?? '').replace(/\s+/g, ' ').trim()
}

describe('ShortcutList', () => {
  it('renders one dl per group under its title', () => {
    const { container } = render(<ShortcutList groups={GROUPS} />)
    expect(container.querySelectorAll('dl')).toHaveLength(2)
    expect(screen.getByRole('heading', { level: 3, name: 'Go to' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Anywhere' })).toBeInTheDocument()
  })

  it('puts the label in a dt and its keys in a dd', () => {
    render(<ShortcutList groups={GROUPS} />)
    expect(screen.getByText('Go to Work').tagName).toBe('DT')
    expect(screen.getByText('Project notes and specs').tagName).toBe('DD')
  })

  it('reads the label in text.body and the description stays secondary', () => {
    render(<ShortcutList groups={GROUPS} />)
    expect(screen.getByText('Go to Work')).toHaveClass('text-[var(--color-text-body)]')
    expect(screen.getByText('Project notes and specs')).toHaveClass('text-[var(--color-text-secondary)]')
  })

  it('reads a sequence as "G then W", one Kbd per key', () => {
    render(<ShortcutList groups={GROUPS} />)
    expect(keysText('Go to Work')).toBe('G then W')
    const row = screen.getByText('Go to Work').closest('[data-shortcut-row]') as HTMLElement
    const caps = row.querySelectorAll('kbd')
    expect(caps).toHaveLength(2)
    expect([...caps].map(cap => cap.textContent)).toEqual(['G', 'W'])
  })

  it('joins a chord with "+"', () => {
    render(<ShortcutList groups={GROUPS} />)
    expect(keysText('Open the command palette')).toBe('Ctrl + K')
    const row = screen.getByText('Open the command palette').closest('[data-shortcut-row]') as HTMLElement
    expect(row.querySelectorAll('kbd')).toHaveLength(2)
  })

  it('says "Not set", in the secondary text colour, for a shortcut with no keys', () => {
    render(<ShortcutList groups={[{ title: 'Go to', shortcuts: [{ id: 'go-inbox', label: 'Go to Inbox', keys: [] }] }]} />)
    expect(keysText('Go to Inbox')).toBe('Not set')
    const row = screen.getByText('Go to Inbox').closest('[data-shortcut-row]') as HTMLElement
    expect(row.querySelectorAll('kbd')).toHaveLength(0)
    expect(within(row).getByText('Not set').className).toContain('text-[var(--color-text-secondary)]')
  })

  it('has no Edit button without onEdit', () => {
    render(<ShortcutList groups={GROUPS} />)
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('adds an Edit button per row that reports the shortcut id', async () => {
    const onEdit = vi.fn()
    render(<ShortcutList groups={GROUPS} onEdit={onEdit} />)
    expect(screen.getAllByRole('button')).toHaveLength(3)
    await userEvent.click(screen.getByRole('button', { name: 'Edit shortcut for Open the command palette' }))
    expect(onEdit).toHaveBeenCalledWith('palette')
  })

  it('takes a heading level for the group titles', () => {
    render(<ShortcutList groups={GROUPS} headingLevel={2} />)
    expect(screen.getByRole('heading', { level: 2, name: 'Go to' })).toBeInTheDocument()
  })

  it('merges a caller className and forwards a ref to the root', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = render(<ShortcutList groups={GROUPS} className="mt-4" ref={ref} />)
    expect(container.firstElementChild).toHaveClass('mt-4')
    expect(ref.current).toBe(container.firstElementChild)
  })

  it('is axe clean, with and without Edit buttons', async () => {
    const { container, rerender } = render(<ShortcutList groups={GROUPS} />)
    expect(await axeClean(container)).toHaveNoViolations()
    rerender(<ShortcutList groups={GROUPS} onEdit={() => {}} />)
    expect(within(container).getAllByRole('button')).toHaveLength(3)
    expect(await axeClean(container)).toHaveNoViolations()
  })
})
