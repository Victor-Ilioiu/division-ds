import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { clampWidth, useEdgeResize, type EdgeResizeOptions } from './edge-resize'

const BOUNDS = { controls: 'box-id', defaultWidth: 300, min: 200, max: 400, step: 16 }

function Harness(props: Partial<EdgeResizeOptions> & { dir?: 'rtl' }) {
  const { dir, ...options } = props
  const { width, dragging, handleProps } = useEdgeResize({ edge: 'end', ...BOUNDS, ...options })
  return (
    <div data-testid="box" data-width={width} data-dragging={dragging ? '' : undefined}>
      <div {...handleProps} aria-label="Resize" style={dir ? { direction: dir } : undefined} />
    </div>
  )
}

/** Holds the width in the parent, the way a consumer that remembers it does. */
function Controlled({ onWidthChange, ...rest }: Partial<EdgeResizeOptions> & { dir?: 'rtl' }) {
  const [width, setWidth] = useState(300)
  return (
    <Harness
      {...rest}
      width={width}
      onWidthChange={next => {
        setWidth(next)
        onWidthChange?.(next)
      }}
    />
  )
}

describe('clampWidth', () => {
  it('rounds and keeps a width inside its bounds', () => {
    expect(clampWidth(250.4, 200, 400)).toBe(250)
    expect(clampWidth(150, 200, 400)).toBe(200)
    expect(clampWidth(900, 200, 400)).toBe(400)
  })
})

describe('useEdgeResize', () => {
  it('gives the handle a vertical separator role with its value and bounds', () => {
    render(<Harness />)
    const handle = screen.getByRole('separator', { name: 'Resize' })
    expect(handle).toHaveAttribute('aria-orientation', 'vertical')
    expect(handle).toHaveAttribute('aria-valuenow', '300')
    expect(handle).toHaveAttribute('aria-valuemin', '200')
    expect(handle).toHaveAttribute('aria-valuemax', '400')
    expect(handle).toHaveAttribute('tabindex', '0')
  })

  it('names the box it resizes in aria-controls', () => {
    render(<Harness controls="pane-7" />)
    expect(screen.getByRole('separator', { name: 'Resize' })).toHaveAttribute('aria-controls', 'pane-7')
  })

  it('clamps a controlled width and a default width to the bounds', () => {
    const { unmount } = render(<Harness width={900} />)
    expect(screen.getByRole('separator')).toHaveAttribute('aria-valuenow', '400')
    unmount()
    render(<Harness defaultWidth={10} />)
    expect(screen.getByRole('separator')).toHaveAttribute('aria-valuenow', '200')
  })

  it('on an end-edge handle, ArrowRight widens and ArrowLeft narrows by a step; Shift moves four steps', async () => {
    const onWidthChange = vi.fn()
    render(<Controlled onWidthChange={onWidthChange} />)
    const handle = screen.getByRole('separator')
    handle.focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(onWidthChange).toHaveBeenLastCalledWith(316)
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
    expect(onWidthChange).toHaveBeenLastCalledWith(284)
    await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}')
    expect(onWidthChange).toHaveBeenLastCalledWith(284 + 64)
    expect(handle).toHaveAttribute('aria-valuenow', '348')
  })

  it('on a start-edge handle, ArrowLeft widens, as a drag to the left does', async () => {
    const onWidthChange = vi.fn()
    render(<Controlled edge="start" onWidthChange={onWidthChange} />)
    screen.getByRole('separator').focus()
    await userEvent.keyboard('{ArrowLeft}')
    expect(onWidthChange).toHaveBeenLastCalledWith(316)
    await userEvent.keyboard('{ArrowRight}')
    expect(onWidthChange).toHaveBeenLastCalledWith(300)
  })

  it('reads the edge in the writing direction: in right-to-left text the end edge is on the left', async () => {
    const onWidthChange = vi.fn()
    render(<Controlled dir="rtl" onWidthChange={onWidthChange} />)
    screen.getByRole('separator').focus()
    await userEvent.keyboard('{ArrowLeft}')
    expect(onWidthChange).toHaveBeenLastCalledWith(316)
  })

  it('goes to the bounds on Home and End, and never past them with the arrows', async () => {
    const onWidthChange = vi.fn()
    render(<Controlled onWidthChange={onWidthChange} />)
    const handle = screen.getByRole('separator')
    handle.focus()
    await userEvent.keyboard('{End}')
    expect(onWidthChange).toHaveBeenLastCalledWith(400)
    await userEvent.keyboard('{ArrowRight}')
    expect(onWidthChange).toHaveBeenLastCalledWith(400)
    await userEvent.keyboard('{Home}')
    expect(onWidthChange).toHaveBeenLastCalledWith(200)
    await userEvent.keyboard('{ArrowLeft}')
    expect(onWidthChange).toHaveBeenLastCalledWith(200)
    expect(handle).toHaveAttribute('aria-valuenow', '200')
  })

  it('leaves other keys alone', async () => {
    const onWidthChange = vi.fn()
    render(<Harness onWidthChange={onWidthChange} />)
    screen.getByRole('separator').focus()
    await userEvent.keyboard('{ArrowUp}a')
    expect(onWidthChange).not.toHaveBeenCalled()
  })

  it('keeps its own width when nothing controls it', async () => {
    render(<Harness />)
    const handle = screen.getByRole('separator')
    handle.focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(handle).toHaveAttribute('aria-valuenow', '316')
  })

  it('follows a pointer drag from the edge it sits on, and marks the drag while it lasts', () => {
    const onWidthChange = vi.fn()
    render(<Harness onWidthChange={onWidthChange} />)
    const handle = screen.getByRole('separator')
    fireEvent.pointerDown(handle, { button: 0, clientX: 500, pointerId: 1 })
    expect(screen.getByTestId('box')).toHaveAttribute('data-dragging')
    expect(handle).toHaveAttribute('data-dragging')
    fireEvent.pointerMove(handle, { clientX: 540, pointerId: 1 })
    expect(onWidthChange).toHaveBeenLastCalledWith(340)
    fireEvent.pointerMove(handle, { clientX: 900, pointerId: 1 })
    expect(onWidthChange).toHaveBeenLastCalledWith(400)
    fireEvent.pointerUp(handle, { clientX: 900, pointerId: 1 })
    expect(screen.getByTestId('box')).not.toHaveAttribute('data-dragging')
    // After the drag ends, a move changes nothing.
    onWidthChange.mockClear()
    fireEvent.pointerMove(handle, { clientX: 100, pointerId: 1 })
    expect(onWidthChange).not.toHaveBeenCalled()
  })

  it('drags a start-edge handle the other way', () => {
    render(<Harness edge="start" />)
    const handle = screen.getByRole('separator')
    fireEvent.pointerDown(handle, { button: 0, clientX: 500, pointerId: 1 })
    fireEvent.pointerMove(handle, { clientX: 460, pointerId: 1 })
    fireEvent.pointerUp(handle, { clientX: 460, pointerId: 1 })
    expect(handle).toHaveAttribute('aria-valuenow', '340')
  })

  it('ignores a press with any button but the main one', () => {
    const onWidthChange = vi.fn()
    render(<Harness onWidthChange={onWidthChange} />)
    const handle = screen.getByRole('separator')
    fireEvent.pointerDown(handle, { button: 2, clientX: 500, pointerId: 1 })
    fireEvent.pointerMove(handle, { clientX: 560, pointerId: 1 })
    expect(onWidthChange).not.toHaveBeenCalled()
  })
})
