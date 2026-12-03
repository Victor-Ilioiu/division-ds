import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axeClean } from '../../../test/axe'
import { Button, Input } from '../../atoms'
import { PromptInput } from '../../molecules/prompt-input/PromptInput'
import { ChatDock, type ChatDockProps } from './ChatDock'

type PageProps = Partial<ChatDockProps> & { startOpen?: boolean; startMinimized?: boolean; busy?: boolean; onStop?: () => void }

/** A page with an opener, a text field of its own, and a dock holding a thread and a PromptInput. */
function Page({ startOpen = false, startMinimized = false, busy = false, onStop, ...props }: PageProps) {
  const [open, setOpen] = useState(startOpen)
  const [minimized, setMinimized] = useState(startMinimized)
  const [draft, setDraft] = useState('')
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open chat</Button>
      <Input aria-label="Page notes" />
      <ChatDock
        open={open}
        onOpenChange={setOpen}
        title="Assistant"
        minimized={minimized}
        onMinimizedChange={setMinimized}
        actions={<Button size="sm">New chat</Button>}
        footer={
          <PromptInput label="Message the assistant" value={draft} onValueChange={setDraft} onSubmit={() => setDraft('')} busy={busy} onStop={onStop} />
        }
        {...props}
      >
        <p>Depot 4 holds 1,240 replicas.</p>
      </ChatDock>
    </>
  )
}

const dock = () => screen.queryByRole('dialog', { name: 'Assistant' })
const prompt = () => screen.getByRole('textbox', { name: 'Message the assistant', hidden: true })

describe('ChatDock', () => {
  it('renders nothing while closed', () => {
    render(<Page />)
    expect(dock()).toBeNull()
  })

  it('is a non-modal dialog named by its title, with no scrim, and the page stays reachable', () => {
    render(<Page startOpen />)
    const section = dock()!
    expect(section.tagName).toBe('SECTION')
    expect(section).toHaveAttribute('aria-modal', 'false')
    expect(screen.getByRole('heading', { level: 2, name: 'Assistant' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open chat' })).not.toHaveAttribute('aria-hidden')
    expect(document.querySelector('[class*="surface-scrim"]')).toBeNull()
  })

  it('moves focus to the footer textbox when it opens', async () => {
    render(<Page />)
    await userEvent.click(screen.getByRole('button', { name: 'Open chat' }))
    expect(prompt()).toHaveFocus()
  })

  it('opens and closes with Ctrl+J, and gives focus back on close', async () => {
    render(<Page />)
    const opener = screen.getByRole('button', { name: 'Open chat' })
    opener.focus()
    await userEvent.keyboard('{Control>}j{/Control}')
    expect(dock()).toBeInTheDocument()
    expect(prompt()).toHaveFocus()
    await userEvent.keyboard('{Control>}j{/Control}')
    expect(dock()).toBeNull()
    expect(opener).toHaveFocus()
  })

  it('opens with Cmd+J too', async () => {
    render(<Page />)
    await userEvent.keyboard('{Meta>}j{/Meta}')
    expect(dock()).toBeInTheDocument()
  })

  it('opens from a text field on the page, and closes from one while open', async () => {
    render(<Page />)
    await userEvent.click(screen.getByRole('textbox', { name: 'Page notes' }))
    await userEvent.keyboard('{Control>}j{/Control}')
    expect(dock()).toBeInTheDocument()

    await userEvent.click(screen.getByRole('textbox', { name: 'Page notes' }))
    await userEvent.keyboard('{Control>}j{/Control}')
    expect(dock()).toBeNull()
  })

  it('opens from a textarea on the page', async () => {
    render(
      <>
        <textarea aria-label="Report" />
        <Page />
      </>
    )
    await userEvent.click(screen.getByRole('textbox', { name: 'Report' }))
    await userEvent.keyboard('{Control>}j{/Control}')
    expect(dock()).toBeInTheDocument()
  })

  it('opens from a contenteditable on the page', () => {
    render(
      <>
        <div contentEditable="true" suppressContentEditableWarning aria-label="Draft" role="textbox">
          Text
        </div>
        <Page />
      </>
    )
    fireEvent.keyDown(screen.getByRole('textbox', { name: 'Draft' }), { key: 'j', ctrlKey: true })
    expect(dock()).toBeInTheDocument()
  })

  it('leaves Ctrl+J to a field whose own handler called preventDefault', () => {
    render(
      <>
        <textarea aria-label="Terminal" onKeyDown={event => event.preventDefault()} />
        <Page />
      </>
    )
    fireEvent.keyDown(screen.getByRole('textbox', { name: 'Terminal' }), { key: 'j', ctrlKey: true })
    expect(dock()).toBeNull()
  })

  it('leaves Ctrl+J alone inside a modal dialog or an alert dialog, so the dock never opens under one', () => {
    render(
      <>
        <div role="dialog" aria-modal="true" aria-label="Edit depot">
          <input aria-label="Depot name" />
        </div>
        <div role="dialog" aria-label="Rename">
          <input aria-label="New name" />
        </div>
        <div role="alertdialog" aria-label="Delete depot">
          <button type="button">Delete</button>
        </div>
        <Page />
      </>
    )
    fireEvent.keyDown(screen.getByRole('textbox', { name: 'Depot name' }), { key: 'j', ctrlKey: true })
    fireEvent.keyDown(screen.getByRole('textbox', { name: 'New name' }), { key: 'j', ctrlKey: true })
    fireEvent.keyDown(screen.getByRole('button', { name: 'Delete' }), { key: 'j', ctrlKey: true })
    expect(dock()).toBeNull()
  })

  it('ignores Ctrl+J with Shift or Alt, a held repeat, a key something else claimed, and shortcut={false}', () => {
    const onOpenChange = vi.fn()
    const { rerender } = render(<ChatDock open={false} onOpenChange={onOpenChange} title="Assistant" footer={null}>Body</ChatDock>)
    fireEvent.keyDown(window, { key: 'j', ctrlKey: true, shiftKey: true })
    fireEvent.keyDown(window, { key: 'j', ctrlKey: true, altKey: true })
    fireEvent.keyDown(window, { key: 'j', ctrlKey: true, repeat: true })
    const claimed = new KeyboardEvent('keydown', { key: 'j', ctrlKey: true, cancelable: true })
    claimed.preventDefault()
    window.dispatchEvent(claimed)
    expect(onOpenChange).not.toHaveBeenCalled()

    rerender(<ChatDock open={false} onOpenChange={onOpenChange} title="Assistant" footer={null} shortcut={false}>Body</ChatDock>)
    fireEvent.keyDown(window, { key: 'j', ctrlKey: true })
    expect(onOpenChange).not.toHaveBeenCalled()

    rerender(<ChatDock open={false} onOpenChange={onOpenChange} title="Assistant" footer={null}>Body</ChatDock>)
    fireEvent.keyDown(window, { key: 'J', ctrlKey: true })
    expect(onOpenChange).toHaveBeenCalledWith(true)
  })

  it('closes on Escape inside it and returns focus to the element that had it before', async () => {
    render(<Page />)
    const opener = screen.getByRole('button', { name: 'Open chat' })
    await userEvent.click(opener)
    await userEvent.keyboard('{Escape}')
    expect(dock()).toBeNull()
    expect(opener).toHaveFocus()
  })

  it('closes from its close button and returns focus', async () => {
    render(<Page />)
    const opener = screen.getByRole('button', { name: 'Open chat' })
    await userEvent.click(opener)
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(dock()).toBeNull()
    expect(opener).toHaveFocus()
  })

  it('leaves an Escape the footer already used (stopping a busy reply) alone', async () => {
    const onStop = vi.fn()
    render(<Page startOpen busy onStop={onStop} />)
    await userEvent.click(prompt())
    await userEvent.keyboard('{Escape}')
    expect(onStop).toHaveBeenCalledTimes(1)
    expect(dock()).toBeInTheDocument()
  })

  it('shows only the header bar while minimized, and restores with focus back in the box', async () => {
    render(<Page startOpen />)
    await userEvent.click(screen.getByRole('button', { name: 'Minimize' }))
    expect(screen.queryByText('Depot 4 holds 1,240 replicas.')).not.toBeVisible()
    expect(prompt()).not.toBeVisible()
    expect(screen.getByRole('heading', { name: 'Assistant' })).toBeVisible()
    const restore = screen.getByRole('button', { name: 'Restore' })
    expect(restore).toHaveFocus()
    await userEvent.click(restore)
    expect(screen.getByText('Depot 4 holds 1,240 replicas.')).toBeVisible()
    expect(prompt()).toHaveFocus()
  })

  it('restores a minimized dock on Ctrl+J instead of closing it', async () => {
    render(<Page startOpen startMinimized />)
    await userEvent.keyboard('{Control>}j{/Control}')
    expect(dock()).toBeInTheDocument()
    expect(prompt()).toBeVisible()
  })

  it("opens restored from the parent's own launcher when it was closed while minimized", () => {
    const onMinimizedChange = vi.fn()
    const props = { onOpenChange: () => {}, title: 'Assistant', footer: null, minimized: true, onMinimizedChange }
    const { rerender } = render(<ChatDock {...props} open>Body</ChatDock>)
    // Shown minimized from the start: nothing to restore.
    expect(onMinimizedChange).not.toHaveBeenCalled()
    rerender(<ChatDock {...props} open={false}>Body</ChatDock>)
    rerender(<ChatDock {...props} open>Body</ChatDock>)
    expect(onMinimizedChange).toHaveBeenCalledTimes(1)
    expect(onMinimizedChange).toHaveBeenCalledWith(false)
  })

  it('opens restored through the page, with focus in the box', async () => {
    render(<Page startOpen />)
    await userEvent.click(screen.getByRole('button', { name: 'Minimize' }))
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    await userEvent.click(screen.getByRole('button', { name: 'Open chat' }))
    expect(screen.getByText('Depot 4 holds 1,240 replicas.')).toBeVisible()
    expect(prompt()).toHaveFocus()
  })

  it('calls onMinimizedChange once when Ctrl+J opens a dock closed while minimized', async () => {
    const onMinimizedChange = vi.fn()
    render(<Page startMinimized onMinimizedChange={onMinimizedChange} />)
    await userEvent.keyboard('{Control>}j{/Control}')
    expect(onMinimizedChange).toHaveBeenCalledTimes(1)
    expect(onMinimizedChange).toHaveBeenCalledWith(false)
  })

  it('has no minimize button without onMinimizedChange', () => {
    render(<ChatDock open onOpenChange={() => {}} title="Assistant" footer={null}>Body</ChatDock>)
    expect(screen.queryByRole('button', { name: 'Minimize' })).toBeNull()
  })

  it('renders actions in the header, before the close button', () => {
    render(<Page startOpen />)
    const buttons = screen.getAllByRole('button').filter(button => dock()!.contains(button))
    expect(buttons.map(button => button.textContent || button.getAttribute('aria-label'))).toEqual(
      expect.arrayContaining(['New chat', 'Minimize', 'Close'])
    )
    const names = buttons.map(button => button.getAttribute('aria-label') ?? button.textContent)
    expect(names.indexOf('New chat')).toBeLessThan(names.indexOf('Close'))
  })

  it('forwards its ref to the section and merges className', () => {
    const ref = createRef<HTMLElement>()
    render(<ChatDock ref={ref} open onOpenChange={() => {}} title="Assistant" footer={null} className="extra">Body</ChatDock>)
    expect(ref.current?.tagName).toBe('SECTION')
    expect(ref.current).toHaveClass('extra', 'fixed', 'anim-snap-in')
  })

  it('has no axe violations, open and minimized', async () => {
    const { rerender } = render(<Page startOpen />)
    expect(await axeClean(document.body)).toHaveNoViolations()
    rerender(<Page startOpen startMinimized key="minimized" />)
    expect(await axeClean(document.body)).toHaveNoViolations()
  })
})
