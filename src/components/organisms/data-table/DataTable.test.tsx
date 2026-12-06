import { createRef } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axeClean } from '../../../test/axe'
import { DataTable, sortRows, type DataTableColumn } from './DataTable'

type Shipment = { ref: string; destination: string; weight: number; items: string }

const SHIPMENTS: Shipment[] = [
  { ref: 'SHP-104', destination: 'Brasov depot', weight: 12.5, items: '10' },
  { ref: 'SHP-101', destination: 'Arad depot', weight: 4, items: '2' },
  { ref: 'SHP-109', destination: 'Cluj depot', weight: 30, items: '9' },
]

const COLUMNS: DataTableColumn<Shipment>[] = [
  { key: 'ref', header: 'Reference', cell: s => s.ref, sortValue: s => s.ref },
  { key: 'destination', header: 'Destination', cell: s => s.destination },
  { key: 'weight', header: 'Weight (kg)', cell: s => s.weight.toFixed(1), sortValue: s => s.weight, numeric: true },
  // Held as strings on purpose: "10" must still sort after "9".
  { key: 'items', header: 'Items', cell: s => s.items, sortValue: s => s.items, numeric: true },
]

const rowHeaders = () => screen.getAllByRole('rowheader').map(cell => cell.textContent)

function Plain() {
  return <DataTable caption="Shipments" columns={COLUMNS} rows={SHIPMENTS} getRowId={s => s.ref} rowHeader="ref" />
}

describe('sortRows', () => {
  it('keeps equal rows in their original order, in both directions', () => {
    const rows = [
      { id: 'a', n: 1 },
      { id: 'b', n: 1 },
      { id: 'c', n: 0 },
    ]
    expect(sortRows(rows, r => r.n, 'ascending').map(r => r.id)).toEqual(['c', 'a', 'b'])
    expect(sortRows(rows, r => r.n, 'descending').map(r => r.id)).toEqual(['a', 'b', 'c'])
  })

  it('returns an unsorted copy, in the order given', () => {
    const rows = [{ id: 'a' }, { id: 'b' }]
    const sorted = sortRows(rows, undefined, 'ascending')
    expect(sorted).toEqual(rows)
    expect(sorted).not.toBe(rows)
  })
})

describe('DataTable', () => {
  it('is a table named by its caption, inside a focusable scroll region with the same name', () => {
    render(<Plain />)
    expect(screen.getByRole('table', { name: 'Shipments' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Shipments' })).toHaveAttribute('tabindex', '0')
  })

  it('pads the end of its scroll region by the part an overlapping SidePanel covers', () => {
    render(<Plain />)
    expect(screen.getByRole('region', { name: 'Shipments' })).toHaveClass(
      'pe-[var(--side-panel-overlap,0px)]',
      'scroll-pe-[var(--side-panel-overlap,0px)]'
    )
  })

  it('reads body cells in text.body, and keeps the caption, column headers and row headers off it', () => {
    render(<Plain />)
    const body = 'text-[var(--color-text-body)]'
    expect(screen.getByText('Arad depot')).toHaveClass(body)
    // The row header names its row, so it stays text.primary.
    expect(screen.getByText('SHP-101')).toHaveClass('text-[var(--color-text-primary)]')
    expect(screen.getByText('SHP-101')).not.toHaveClass(body)
    expect(screen.getByRole('table').querySelector('caption')).not.toHaveClass(body)
    for (const header of screen.getAllByRole('columnheader')) expect(header).not.toHaveClass(body)
  })

  it('makes the rowHeader column the row headers', () => {
    render(<Plain />)
    expect(rowHeaders()).toEqual(['SHP-104', 'SHP-101', 'SHP-109'])
  })

  it('sets the column headers in the micro type role', () => {
    render(<Plain />)
    expect(screen.getByRole('columnheader', { name: 'Reference' })).toHaveClass('text-micro')
  })

  it('sorts ascending, then descending, marking only the sorted column and saying so', async () => {
    render(<Plain />)
    const weight = screen.getByRole('button', { name: 'Weight (kg)' })
    await userEvent.click(weight)
    expect(screen.getByRole('columnheader', { name: 'Weight (kg)' })).toHaveAttribute('aria-sort', 'ascending')
    expect(screen.getByRole('columnheader', { name: 'Reference' })).not.toHaveAttribute('aria-sort')
    expect(rowHeaders()).toEqual(['SHP-101', 'SHP-104', 'SHP-109'])
    await userEvent.click(weight)
    expect(screen.getByRole('columnheader', { name: 'Weight (kg)' })).toHaveAttribute('aria-sort', 'descending')
    expect(rowHeaders()).toEqual(['SHP-109', 'SHP-104', 'SHP-101'])
    expect(screen.getByText('Sorted by Weight (kg), descending')).toBeInTheDocument()
  })

  it('orders numbers held as strings by value, not by character', async () => {
    render(<Plain />)
    await userEvent.click(screen.getByRole('button', { name: 'Items' }))
    expect(rowHeaders()).toEqual(['SHP-101', 'SHP-109', 'SHP-104'])
  })

  it('starts sorted when given defaultSort', () => {
    render(
      <DataTable
        caption="Shipments"
        columns={COLUMNS}
        rows={SHIPMENTS}
        getRowId={s => s.ref}
        rowHeader="ref"
        defaultSort={{ key: 'ref', direction: 'ascending' }}
      />
    )
    expect(rowHeaders()).toEqual(['SHP-101', 'SHP-104', 'SHP-109'])
  })

  it('is controlled when sort is given: a click reports the next sort but never changes it on its own', async () => {
    const onSortChange = vi.fn()
    const { rerender } = render(
      <DataTable
        caption="Shipments"
        columns={COLUMNS}
        rows={SHIPMENTS}
        getRowId={s => s.ref}
        rowHeader="ref"
        sort={{ key: 'ref', direction: 'ascending' }}
        onSortChange={onSortChange}
      />
    )
    expect(screen.getByRole('columnheader', { name: 'Reference' })).toHaveAttribute('aria-sort', 'ascending')
    await userEvent.click(screen.getByRole('button', { name: 'Reference' }))
    expect(onSortChange).toHaveBeenCalledWith({ key: 'ref', direction: 'descending' })
    // The click above is reported, not applied: without the caller re-rendering with the new
    // sort, the table's own rendered order and aria-sort must stay exactly as given.
    expect(screen.getByRole('columnheader', { name: 'Reference' })).toHaveAttribute('aria-sort', 'ascending')
    expect(rowHeaders()).toEqual(['SHP-101', 'SHP-104', 'SHP-109'])
    rerender(
      <DataTable
        caption="Shipments"
        columns={COLUMNS}
        rows={SHIPMENTS}
        getRowId={s => s.ref}
        rowHeader="ref"
        sort={{ key: 'ref', direction: 'descending' }}
        onSortChange={onSortChange}
      />
    )
    expect(screen.getByRole('columnheader', { name: 'Reference' })).toHaveAttribute('aria-sort', 'descending')
    expect(rowHeaders()).toEqual(['SHP-109', 'SHP-104', 'SHP-101'])
  })

  it('leaves a column without sortValue as plain header text', () => {
    render(<Plain />)
    expect(within(screen.getByRole('columnheader', { name: 'Destination' })).queryByRole('button')).toBeNull()
  })

  it('wraps a plain header in the same min-h-6/items-center box as a sortable one, so both sit at the same baseline', () => {
    render(<Plain />)
    const sortButton = within(screen.getByRole('columnheader', { name: 'Reference' })).getByRole('button')
    const plainWrapper = screen.getByRole('columnheader', { name: 'Destination' }).firstElementChild
    expect(plainWrapper?.tagName).toBe('SPAN')
    expect(sortButton.className).toContain('min-h-6')
    expect(sortButton.className).toContain('items-center')
    expect(plainWrapper?.className).toContain('min-h-6')
    expect(plainWrapper?.className).toContain('items-center')
  })

  it('never marks or announces a sort for a defaultSort naming an unsortable column', () => {
    render(
      <DataTable
        caption="Shipments"
        columns={COLUMNS}
        rows={SHIPMENTS}
        getRowId={s => s.ref}
        rowHeader="ref"
        defaultSort={{ key: 'destination', direction: 'ascending' }}
      />
    )
    expect(screen.getByRole('columnheader', { name: 'Destination' })).not.toHaveAttribute('aria-sort')
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    // Row order is untouched: sortRows itself no-ops without a sortValue.
    expect(rowHeaders()).toEqual(['SHP-104', 'SHP-101', 'SHP-109'])
  })

  it('names each row checkbox, counts the selection, and goes mixed then all', async () => {
    render(
      <DataTable
        caption="Shipments"
        columns={COLUMNS}
        rows={SHIPMENTS}
        getRowId={s => s.ref}
        rowHeader="ref"
        selectable
        rowLabel={s => s.ref}
      />
    )
    await userEvent.click(screen.getByRole('checkbox', { name: 'Select SHP-101' }))
    expect(screen.getByText('1 selected')).toBeInTheDocument()
    const all = screen.getByRole('checkbox', { name: 'Select all rows' })
    expect(all).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(all)
    expect(screen.getByText('3 selected')).toBeInTheDocument()
    for (const box of screen.getAllByRole('checkbox', { name: /^Select SHP/ })) expect(box).toBeChecked()
    await userEvent.click(all)
    expect(screen.queryByText(/selected$/)).toBeNull()
  })

  it('reports selection to a controlled caller', async () => {
    const onSelectedChange = vi.fn()
    render(
      <DataTable
        caption="Shipments"
        columns={COLUMNS}
        rows={SHIPMENTS}
        getRowId={s => s.ref}
        rowHeader="ref"
        selectable
        rowLabel={s => s.ref}
        selected={new Set(['SHP-104'])}
        onSelectedChange={onSelectedChange}
      />
    )
    await userEvent.click(screen.getByRole('checkbox', { name: 'Select SHP-101' }))
    expect([...onSelectedChange.mock.calls[0][0]].sort()).toEqual(['SHP-101', 'SHP-104'])
  })

  it('keeps selections on other pages when select-all toggles the rows shown', async () => {
    const onSelectedChange = vi.fn()
    const page = SHIPMENTS.slice(0, 2)
    const table = (selected: Set<string>) => (
      <DataTable
        caption="Shipments"
        columns={COLUMNS}
        rows={page}
        getRowId={s => s.ref}
        rowHeader="ref"
        selectable
        rowLabel={s => s.ref}
        selected={selected}
        onSelectedChange={onSelectedChange}
      />
    )
    // SHP-109 is selected on another page, not among the rows shown.
    const { rerender } = render(table(new Set(['SHP-109'])))
    const all = screen.getByRole('checkbox', { name: 'Select all rows' })
    await userEvent.click(all)
    expect([...onSelectedChange.mock.calls[0][0]].sort()).toEqual(['SHP-101', 'SHP-104', 'SHP-109'])
    rerender(table(new Set(['SHP-101', 'SHP-104', 'SHP-109'])))
    await userEvent.click(all)
    expect([...onSelectedChange.mock.calls[1][0]]).toEqual(['SHP-109'])
  })

  it('leaves "Select all rows" unchecked when only off-page rows are selected', () => {
    render(
      <DataTable
        caption="Shipments"
        columns={COLUMNS}
        rows={SHIPMENTS.slice(0, 2)}
        getRowId={s => s.ref}
        rowHeader="ref"
        selectable
        rowLabel={s => s.ref}
        defaultSelected={['SHP-109']}
      />
    )
    expect(screen.getByRole('checkbox', { name: 'Select all rows' })).toHaveAttribute('aria-checked', 'false')
  })

  it('keeps an off-page id selected when select-all moves a mixed page to all selected', async () => {
    const onSelectedChange = vi.fn()
    render(
      <DataTable
        caption="Shipments"
        columns={COLUMNS}
        rows={SHIPMENTS.slice(0, 2)}
        getRowId={s => s.ref}
        rowHeader="ref"
        selectable
        rowLabel={s => s.ref}
        selected={new Set(['SHP-104', 'SHP-109'])}
        onSelectedChange={onSelectedChange}
      />
    )
    const all = screen.getByRole('checkbox', { name: 'Select all rows' })
    expect(all).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(all)
    expect([...onSelectedChange.mock.calls[0][0]].sort()).toEqual(['SHP-101', 'SHP-104', 'SHP-109'])
  })

  it('says how much of the selection is not shown', () => {
    render(
      <DataTable
        caption="Shipments"
        columns={COLUMNS}
        rows={SHIPMENTS.slice(0, 2)}
        getRowId={s => s.ref}
        rowHeader="ref"
        selectable
        rowLabel={s => s.ref}
        defaultSelected={['SHP-104', 'SHP-109']}
      />
    )
    // A selectable DataTable renders two role="status" elements (this one and the sort
    // status), so scope by text rather than by role.
    const status = screen.getByText('2 selected, 1 not shown')
    expect(status).toHaveAttribute('role', 'status')
  })

  it('shows the empty message across every column', () => {
    render(
      <DataTable caption="Returns" columns={COLUMNS} rows={[]} getRowId={s => s.ref} rowHeader="ref" emptyMessage="No returns yet." />
    )
    expect(screen.getByRole('cell', { name: 'No returns yet.' })).toHaveAttribute('colspan', '4')
  })

  it('forwards a ref to the table', () => {
    const ref = createRef<HTMLTableElement>()
    render(<DataTable ref={ref} caption="Shipments" columns={COLUMNS} rows={SHIPMENTS} getRowId={s => s.ref} rowHeader="ref" />)
    expect(ref.current).toBe(screen.getByRole('table'))
  })

  it('is axe clean, sorted, selectable, with one row selected', async () => {
    const { container } = render(
      <DataTable
        caption="Shipments"
        columns={COLUMNS}
        rows={SHIPMENTS}
        getRowId={s => s.ref}
        rowHeader="ref"
        defaultSort={{ key: 'weight', direction: 'descending' }}
        selectable
        rowLabel={s => s.ref}
        defaultSelected={['SHP-104']}
      />
    )
    expect(await axeClean(container)).toHaveNoViolations()
  })
})

describe('DataTable density', () => {
  it('sets cells in the label role on tighter padding when compact, and keeps the default look otherwise', () => {
    const { rerender } = render(<Plain />)
    expect(screen.getByText('Arad depot')).toHaveClass('py-2.5')
    expect(screen.getByText('Arad depot')).not.toHaveClass('text-label')
    rerender(
      <DataTable caption="Shipments" columns={COLUMNS} rows={SHIPMENTS} getRowId={s => s.ref} rowHeader="ref" density="compact" />
    )
    for (const text of ['Arad depot', 'SHP-101', '4.0']) {
      expect(screen.getByText(text)).toHaveClass('text-label', 'py-1.5')
      expect(screen.getByText(text)).not.toHaveClass('py-2.5')
    }
    // Still text.body: the colour does not follow the size.
    expect(screen.getByText('Arad depot')).toHaveClass('text-[var(--color-text-body)]')
  })
})

describe('DataTable loading', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  const props = { caption: 'Shipments', columns: COLUMNS, getRowId: (s: Shipment) => s.ref, rowHeader: 'ref' }
  const wait = (ms: number) => act(() => { vi.advanceTimersByTime(ms) })
  const skeletonRows = (container: HTMLElement) => container.querySelectorAll('[data-skeleton-row]')

  it('shows nothing, not the empty message, for the first 200ms of a load', () => {
    const { container } = render(<DataTable {...props} rows={[]} loading />)
    expect(skeletonRows(container)).toHaveLength(0)
    expect(screen.queryByText('Nothing to show.')).not.toBeInTheDocument()
    wait(199)
    expect(skeletonRows(container)).toHaveLength(0)
  })

  it('shows five aria-hidden rows in a group labelled "Loading rows", and no data rows', () => {
    const { container } = render(<DataTable {...props} rows={[]} loading />)
    wait(200)
    const rows = skeletonRows(container)
    expect(rows).toHaveLength(5)
    for (const row of rows) expect(row).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('Loading rows').closest('[aria-busy="true"]')).not.toBeNull()
    // Real table rows in the tbody, so the columns line up with the headers.
    for (const row of rows) {
      expect(row.tagName).toBe('TR')
      expect(row.closest('tbody')).not.toBeNull()
      expect(row.querySelectorAll('td')).toHaveLength(COLUMNS.length)
    }
    expect(screen.queryAllByRole('rowheader')).toHaveLength(0)
    expect(screen.queryByText('Nothing to show.')).not.toBeInTheDocument()
  })

  it('never shows a placeholder for a load that ends within 200ms, and still fades the rows in', () => {
    const { container, rerender } = render(<DataTable {...props} rows={[]} loading />)
    wait(150)
    rerender(<DataTable {...props} rows={SHIPMENTS} loading={false} />)
    expect(skeletonRows(container)).toHaveLength(0)
    expect(rowHeaders()).toHaveLength(3)
    expect(container.querySelector('tbody')).toHaveClass('anim-list-in')
  })

  it('holds the placeholder for 300ms once shown, then swaps in the rows with the arrival class', () => {
    const { container, rerender } = render(<DataTable {...props} rows={[]} loading />)
    wait(250) // shown since 200ms
    rerender(<DataTable {...props} rows={SHIPMENTS} loading={false} />)
    expect(skeletonRows(container)).toHaveLength(5)
    expect(screen.queryAllByRole('rowheader')).toHaveLength(0)
    wait(249)
    expect(skeletonRows(container)).toHaveLength(5)
    wait(1)
    expect(skeletonRows(container)).toHaveLength(0)
    expect(rowHeaders()).toHaveLength(3)
    expect(container.querySelector('tbody')).toHaveClass('anim-list-in')
  })

  it('plays the arrival on the first load only: later rows and refreshes never replay it', () => {
    const { container, rerender } = render(<DataTable {...props} rows={[]} loading />)
    wait(600)
    rerender(<DataTable {...props} rows={SHIPMENTS} loading={false} />)
    expect(container.querySelector('tbody')).toHaveClass('anim-list-in')
    wait(500) // past the longest arrival (5 x 40ms + 160ms)
    expect(container.querySelector('tbody')).not.toHaveClass('anim-list-in')
    // A refresh sets loading again and brings a new row: no placeholder, no entrance.
    const more = [...SHIPMENTS, { ref: 'SHP-110', destination: 'Iasi depot', weight: 1, items: '1' }]
    rerender(<DataTable {...props} rows={more} loading />)
    expect(skeletonRows(container)).toHaveLength(0)
    expect(rowHeaders()).toHaveLength(4)
    expect(container.querySelector('tbody')).not.toHaveClass('anim-list-in')
    wait(1000)
    expect(container.querySelector('tbody')).not.toHaveClass('anim-list-in')
  })

  it('does not animate a table that mounts with its rows', () => {
    const { container } = render(<DataTable {...props} rows={SHIPMENTS} />)
    expect(container.querySelector('tbody')).not.toHaveClass('anim-list-in')
  })

  it('keeps the rows on screen when loading is true but rows exist (a refresh)', () => {
    const { container } = render(<DataTable {...props} rows={SHIPMENTS} loading />)
    wait(1000)
    expect(skeletonRows(container)).toHaveLength(0)
    expect(rowHeaders()).toHaveLength(3)
  })

  it('shows the empty message once a load ends with no rows', () => {
    const { rerender } = render(<DataTable {...props} rows={[]} loading />)
    wait(500)
    rerender(<DataTable {...props} rows={[]} loading={false} />)
    wait(300)
    expect(screen.getByText('Nothing to show.')).toBeInTheDocument()
  })

  it.each([
    ['default', 'py-2.5', 'py-2', 'h-5'],
    ['compact', 'py-1.5', 'py-1.5', 'h-[18px]'],
  ] as const)(
    'draws %s placeholder rows as tall as the rows that replace them: same cell padding, bar at the line height',
    (density, pad, checkPad, bar) => {
      const { container, rerender } = render(<DataTable {...props} density={density} selectable rowLabel={s => s.ref} rows={[]} loading />)
      wait(200)
      const placeholderCells = container.querySelectorAll('[data-skeleton-row]:first-child td')
      // The selection column, then one cell per column.
      expect(placeholderCells).toHaveLength(COLUMNS.length + 1)
      const [checkCell, ...cells] = Array.from(placeholderCells)
      expect(checkCell).toHaveClass(checkPad)
      expect(checkCell.firstElementChild).toHaveClass('h-5', 'w-5') // the real Checkbox is 20px
      for (const cell of cells) {
        expect(cell).toHaveClass(pad)
        expect(cell.firstElementChild).toHaveClass(bar, 'min-h-0')
      }
      wait(300)
      rerender(<DataTable {...props} density={density} selectable rowLabel={s => s.ref} rows={SHIPMENTS} loading={false} />)
      const realRow = container.querySelector('tbody tr') as HTMLElement
      const realCells = Array.from(realRow.querySelectorAll('td, th'))
      expect(realCells[0]).toHaveClass(checkPad)
      for (const cell of realCells.slice(1)) expect(cell).toHaveClass(pad)
      expect(realRow).toHaveClass('border-b') // the placeholder row carries the same 1px border
    }
  )

  it('is axe clean while the placeholder shows', async () => {
    vi.useRealTimers()
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] })
    const { container } = render(<DataTable {...props} rows={[]} loading />)
    wait(200)
    vi.useRealTimers()
    expect(await axeClean(container)).toHaveNoViolations()
  })
})
