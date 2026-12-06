import { useState } from 'react'
import { Copy, Pin } from 'lucide-react'
import { ComponentDocs } from '../../docs/ComponentDocs'
import { Example } from '../../docs/Example'
import { Badge, Button, IconButton, Input, Textarea } from '../../atoms'
import { FormField } from '../../molecules'
import { KanbanBoard, applyKanbanMove } from '../kanban-board/KanbanBoard'
import { meta } from './SidePanel.meta'
import { SidePanel } from './SidePanel'

const ORDERS = [
  { id: 'R-1042', title: 'Restock the north depot', status: 'Open' },
  { id: 'R-1043', title: 'Replace the scanner at gate 2', status: 'In review' },
  { id: 'R-1044', title: 'Count the replica shelf', status: 'Open' },
]

function BesideAListExample({ minPageWidth, initialWidth = 420, maxWidth = 640 }: { minPageWidth?: number; initialWidth?: number; maxWidth?: number }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const [width, setWidth] = useState(initialWidth)
  const open = ORDERS.find(order => order.id === openId)
  return (
    <div className="flex h-[28rem] w-full overflow-hidden border border-[var(--color-border-hairline)]">
      <ul role="list" className="m-0 flex min-w-0 flex-1 list-none flex-col gap-2 overflow-y-auto p-4">
        {ORDERS.map(order => (
          <li
            key={order.id}
            aria-current={order.id === openId ? 'true' : undefined}
            className="flex items-center justify-between gap-3 border border-[var(--color-border-hairline)] p-3"
            style={order.id === openId ? { border: '2px solid var(--color-accent-signal-fill)' } : undefined}
          >
            <Button variant="link" tone="neutral" className="font-semibold" onClick={() => setOpenId(order.id)}>
              {order.title}
            </Button>
            <Badge tone={order.status === 'Open' ? 'info' : 'warning'}>{order.status}</Badge>
          </li>
        ))}
      </ul>
      <SidePanel
        key={openId ?? ''}
        open={open !== undefined}
        onOpenChange={next => { if (!next) setOpenId(null) }}
        title={open?.title ?? ''}
        eyebrow={open?.id}
        description={open?.status}
        width={width}
        onWidthChange={setWidth}
        minWidth={320}
        maxWidth={maxWidth}
        minPageWidth={minPageWidth}
        className="md:h-full"
        footer={<Button size="sm" onClick={() => setOpenId(null)}>Done</Button>}
      >
        <div className="flex flex-col gap-4">
          <FormField label="Title"><Input defaultValue={open?.title} /></FormField>
          <FormField label="Notes" help="Saved when you leave the field."><Textarea rows={4} /></FormField>
        </div>
      </SidePanel>
    </div>
  )
}

const TASK_COLUMNS = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'todo', title: 'To do' },
  { id: 'doing', title: 'In progress' },
  { id: 'done', title: 'Done' },
]

type Task = { id: string; number: number; title: string; status: string }

const TASKS: Task[] = [
  { id: 't-8', number: 8, title: 'Reprint pallet labels', status: 'backlog' },
  { id: 't-9', number: 9, title: 'Move spare parts to bay 3', status: 'todo' },
  { id: 't-10', number: 10, title: 'Check the dock door sensor', status: 'doing' },
  { id: 't-11', number: 11, title: 'Count the returns crate', status: 'done' },
  { id: 't-12', number: 12, title: 'File the scanner warranty', status: 'done' },
]

const taskAccessors = {
  getItemId: (task: Task) => task.id,
  getColumnId: (task: Task) => task.status,
  setColumnId: (task: Task, status: string) => ({ ...task, status }),
}

/** A board that scrolls sideways, beside a panel that overlaps it. The board pads its end by the
 *  part the panel covers, so its last column and a focused card can scroll clear of the panel. */
function BesideABoardExample() {
  const [tasks, setTasks] = useState(TASKS)
  const [openId, setOpenId] = useState<string | null>(null)
  const [width, setWidth] = useState(560)
  const open = tasks.find(task => task.id === openId)
  const column = TASK_COLUMNS.find(item => item.id === open?.status)
  return (
    <div className="flex h-[30rem] w-full overflow-hidden border border-[var(--color-border-hairline)]">
      <div className="min-w-0 flex-1 overflow-y-auto p-4">
        <KanbanBoard
          label="Depot tasks"
          columns={TASK_COLUMNS}
          items={tasks}
          getItemId={taskAccessors.getItemId}
          getColumnId={taskAccessors.getColumnId}
          getItemLabel={task => task.title}
          renderCard={task => (
            <Button variant="link" tone="neutral" className="font-semibold" onClick={() => setOpenId(task.id)}>
              {task.title}
            </Button>
          )}
          onMove={(id, status, index) => setTasks(current => applyKanbanMove(current, id, status, index, taskAccessors))}
          selectedItemId={openId}
          columnHeadingLevel={4}
        />
      </div>
      <SidePanel
        key={openId ?? ''}
        open={open !== undefined}
        onOpenChange={next => { if (!next) setOpenId(null) }}
        title={open?.title ?? ''}
        eyebrow={open ? `#${open.number} · ${column?.title ?? ''}` : undefined}
        actions={
          <>
            <Button size="sm" variant="secondary">Assign to me</Button>
            <IconButton label="Pin" variant="ghost" size="sm"><Pin aria-hidden="true" className="h-4 w-4" /></IconButton>
            <IconButton label="Copy link" variant="ghost" size="sm"><Copy aria-hidden="true" className="h-4 w-4" /></IconButton>
          </>
        }
        width={width}
        onWidthChange={setWidth}
        maxWidth={720}
        minPageWidth={480}
        className="md:h-full"
      >
        <FormField label="Notes" help="Saved when you leave the field."><Textarea rows={4} /></FormField>
      </SidePanel>
    </div>
  )
}

export function SidePanelDocs() {
  return (
    <ComponentDocs meta={meta}>
      <Example caption="Beside a list: open one, then another, without closing">
        <BesideAListExample />
      </Example>
      <Example caption="With minPageWidth: past the floor the panel grows over the list instead of squeezing it">
        <BesideAListExample minPageWidth={360} initialWidth={600} maxWidth={720} />
      </Example>
      <Example caption="Beside a board: the board pads its end by the part the panel covers, so its last column can scroll clear">
        <BesideABoardExample />
      </Example>
    </ComponentDocs>
  )
}
