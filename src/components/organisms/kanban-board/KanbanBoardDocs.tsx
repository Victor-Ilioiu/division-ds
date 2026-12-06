import { useEffect, useRef, useState } from 'react'
import { ComponentDocs } from '../../docs/ComponentDocs'
import { meta } from './KanbanBoard.meta'
import { Example } from '../../docs/Example'
import { docsProse } from '../../docs/PageChrome'
import { ArrowRightLeft, Circle, CircleCheck, CircleDashed, CircleDot, Eye, Pencil, Tag, Trash2 } from 'lucide-react'
import { Avatar, Badge, Button } from '../../atoms'
import {
  DropdownMenuCheckboxItem,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from '../../molecules/dropdown-menu/DropdownMenu'
import {
  KanbanBoard,
  applyKanbanColumnAdd,
  applyKanbanColumnDelete,
  applyKanbanColumnMove,
  applyKanbanMove,
  type KanbanColumn,
} from './KanbanBoard'

type Stage = 'applied' | 'screen' | 'interview' | 'offer'
/** `recruiter`: who owns the candidate, the card's corner avatar. */
type Candidate = { id: string; name: string; role: string; stage: Stage; recruiter: string; referral?: boolean }

const STAGES: { id: Stage; title: string }[] = [
  { id: 'applied', title: 'Applied' },
  { id: 'screen', title: 'Screening' },
  { id: 'interview', title: 'Interview' },
  { id: 'offer', title: 'Offer' },
]

const CANDIDATES: Candidate[] = [
  { id: 'c1', name: 'Ilse Varga', role: 'Depot lead, Cluj', stage: 'applied', recruiter: 'Dana Holm', referral: true },
  { id: 'c2', name: 'Tomas Reyes', role: 'Forklift driver, Arad', stage: 'applied', recruiter: 'Radu Mares' },
  { id: 'c3', name: 'Mara Lind', role: 'Stock planner, Sibiu', stage: 'applied', recruiter: 'Dana Holm' },
  { id: 'c4', name: 'Oskar Behn', role: 'Depot lead, Cluj', stage: 'screen', recruiter: 'Radu Mares' },
  { id: 'c5', name: 'Ana Petrescu', role: 'Dispatcher, Brasov', stage: 'interview', recruiter: 'Dana Holm', referral: true },
  { id: 'c6', name: 'Jon Arvid', role: 'Stock planner, Sibiu', stage: 'interview', recruiter: 'Radu Mares' },
]

const accessors = {
  getItemId: (candidate: Candidate) => candidate.id,
  getColumnId: (candidate: Candidate) => candidate.stage,
  setColumnId: (candidate: Candidate, stage: string) => ({ ...candidate, stage: stage as Stage }),
}

function CandidateCard({ candidate }: { candidate: Candidate }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="font-semibold">{candidate.name}</p>
      <p className="text-[var(--color-text-secondary)]">{candidate.role}</p>
      {candidate.referral ? (
        <Badge tone="signal" emphasis="solid" className="self-start mt-1">
          Referral
        </Badge>
      ) : null}
    </div>
  )
}

/** Controlled, as every board is: the docs page holds the candidates and applies each move. */
function HiringBoard() {
  const [candidates, setCandidates] = useState(CANDIDATES)
  const columns: KanbanColumn[] = STAGES.map(stage => ({
    ...stage,
    meta: candidates.filter(candidate => candidate.stage === stage.id).length,
  }))
  return (
    <div className="w-full min-w-0">
      <KanbanBoard
        label="Hiring board"
        columns={columns}
        items={candidates}
        getItemId={accessors.getItemId}
        getColumnId={accessors.getColumnId}
        getItemLabel={candidate => candidate.name}
        renderCard={candidate => <CandidateCard candidate={candidate} />}
        renderCardCorner={candidate => <Avatar name={candidate.recruiter} size="sm" />}
        onMove={(id, stage, index) => setCandidates(current => applyKanbanMove(current, id, stage, index, accessors))}
        columnHeadingLevel={4}
      />
    </div>
  )
}

type Order = { id: string; title: string; bay: string; status: 'open' | 'parts' | 'done' }

const ORDER_COLUMNS: KanbanColumn[] = [
  { id: 'open', title: 'Open' },
  { id: 'parts', title: 'Waiting for parts' },
  { id: 'done', title: 'Done' },
]

const ORDERS: Order[] = [
  { id: 'wo-31', title: 'Replace dock door seal', bay: 'Bay 2', status: 'open' },
  { id: 'wo-32', title: 'Recalibrate floor scale', bay: 'Bay 5', status: 'open' },
  { id: 'wo-29', title: 'Service pallet jack', bay: 'Bay 1', status: 'done' },
]

const orderAccessors = {
  getItemId: (order: Order) => order.id,
  getColumnId: (order: Order) => order.status,
  setColumnId: (order: Order, status: string) => ({ ...order, status: status as Order['status'] }),
}

function WorkOrders() {
  const [orders, setOrders] = useState(ORDERS)
  return (
    <div className="w-full min-w-0">
      <KanbanBoard
        label="Depot work orders"
        columns={ORDER_COLUMNS}
        items={orders}
        getItemId={orderAccessors.getItemId}
        getColumnId={orderAccessors.getColumnId}
        getItemLabel={order => order.title}
        renderCard={order => (
          <div className="flex flex-col gap-1">
            <p className="font-semibold">{order.title}</p>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">{order.bay}</p>
          </div>
        )}
        onMove={(id, status, index) => setOrders(current => applyKanbanMove(current, id, status, index, orderAccessors))}
        emptyColumnMessage="No orders waiting"
        columnHeadingLevel={4}
      />
    </div>
  )
}

// A status shape before each column title, the way an issue tracker marks its stages.
const ISSUE_COLUMNS: KanbanColumn[] = [
  { id: 'backlog', title: 'Backlog', icon: <CircleDashed /> },
  { id: 'todo', title: 'To do', icon: <Circle /> },
  { id: 'doing', title: 'In progress', icon: <CircleDot />, color: 'blue' },
  { id: 'done', title: 'Done', icon: <CircleCheck />, color: 'green' },
]

type Issue = { id: string; title: string; status: string }

const ISSUES: Issue[] = [
  { id: 'i-12', title: 'Reprint pallet labels', status: 'backlog' },
  { id: 'i-14', title: 'Move spare parts to bay 3', status: 'todo' },
  { id: 'i-15', title: 'Check the dock door sensor', status: 'doing' },
  { id: 'i-11', title: 'Count returns crate', status: 'done' },
]

const issueAccessors = {
  getItemId: (issue: Issue) => issue.id,
  getColumnId: (issue: Issue) => issue.status,
  setColumnId: (issue: Issue, status: string) => ({ ...issue, status }),
}

function IssueBoard() {
  const [issues, setIssues] = useState(ISSUES)
  return (
    <div className="w-full min-w-0">
      <KanbanBoard
        label="Depot issues"
        columns={ISSUE_COLUMNS}
        items={issues}
        getItemId={issueAccessors.getItemId}
        getColumnId={issueAccessors.getColumnId}
        getItemLabel={issue => issue.title}
        renderCard={issue => <p className="font-semibold">{issue.title}</p>}
        onMove={(id, status, index) => setIssues(current => applyKanbanMove(current, id, status, index, issueAccessors))}
        columnHeadingLevel={4}
      />
    </div>
  )
}

const ORDER_LABELS = ['Urgent', 'Safety', 'Contractor'] as const

/** A card menu of the app's own: what an order needs besides moving, with the move kept as a
 *  submenu built on `moveTo`. */
function WorkOrdersWithMenu() {
  const [orders, setOrders] = useState(ORDERS)
  const [labels, setLabels] = useState<Record<string, string[]>>({ 'wo-31': ['Safety'] })
  const [note, setNote] = useState('')
  const toggleLabel = (id: string, label: string, on: boolean) =>
    setLabels(current => ({
      ...current,
      [id]: on ? [...(current[id] ?? []), label] : (current[id] ?? []).filter(other => other !== label),
    }))
  return (
    <div className="w-full min-w-0 flex flex-col gap-3">
      <KanbanBoard
        label="Depot work orders, with a card menu"
        columns={ORDER_COLUMNS}
        items={orders}
        getItemId={orderAccessors.getItemId}
        getColumnId={orderAccessors.getColumnId}
        getItemLabel={order => order.title}
        renderCard={order => (
          <div className="flex flex-col gap-1">
            <p className="font-semibold">{order.title}</p>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
              {[order.bay, ...(labels[order.id] ?? [])].join(' · ')}
            </p>
          </div>
        )}
        renderCardMenu={(order, moveTo, columnId) => (
          <>
            <DropdownMenuItem icon={<Eye />} onSelect={() => setNote(`Opened ${order.title}.`)}>
              View
            </DropdownMenuItem>
            <DropdownMenuItem icon={<Pencil />} onSelect={() => setNote(`Editing ${order.title}.`)}>
              Edit
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger icon={<Tag />}>Labels</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                {ORDER_LABELS.map(label => (
                  <DropdownMenuCheckboxItem
                    key={label}
                    checked={(labels[order.id] ?? []).includes(label)}
                    onCheckedChange={on => toggleLabel(order.id, label, on === true)}
                    onSelect={event => event.preventDefault()}
                  >
                    {label}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger icon={<ArrowRightLeft />}>Move to</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                {ORDER_COLUMNS.filter(column => column.id !== columnId).map(column => (
                  <DropdownMenuItem key={column.id} onSelect={() => moveTo(column.id)}>
                    {column.title}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              tone="hostile"
              icon={<Trash2 />}
              onSelect={() => {
                setOrders(current => current.filter(other => other.id !== order.id))
                setNote(`Deleted ${order.title}.`)
              }}
            >
              Delete
            </DropdownMenuItem>
          </>
        )}
        onMove={(id, status, index) => setOrders(current => applyKanbanMove(current, id, status, index, orderAccessors))}
        emptyColumnMessage="No orders waiting"
        columnHeadingLevel={4}
      />
      <p className={docsProse}>{note}</p>
    </div>
  )
}

type Task = { id: string; title: string; owner: string; column: string; points: number }

const SPRINT_COLUMNS: KanbanColumn[] = [
  { id: 'todo', title: 'To do', color: 'gray' },
  { id: 'doing', title: 'In progress', color: 'blue', limit: 2 },
  { id: 'review', title: 'Review', color: 'purple', limit: 2 },
  { id: 'done', title: 'Done', color: 'green' },
]

const TASKS: Task[] = [
  { id: 't1', title: 'Restock bay 4 labels', owner: 'Dana Holm', column: 'todo', points: 2 },
  { id: 't2', title: 'Count returns crate', owner: 'Radu Mares', column: 'todo', points: 1 },
  { id: 't3', title: 'Fix scanner sync', owner: 'Ana Petrescu', column: 'doing', points: 5 },
  { id: 't4', title: 'Driver rota for May', owner: 'Dana Holm', column: 'doing', points: 3 },
  { id: 't5', title: 'Dock door checklist', owner: 'Jon Arvid', column: 'doing', points: 2 },
  { id: 't6', title: 'Pallet audit, Cluj', owner: 'Radu Mares', column: 'review', points: 3 },
  { id: 't7', title: 'Forklift service log', owner: 'Ana Petrescu', column: 'done', points: 1 },
]

const taskAccessors = {
  getItemId: (task: Task) => task.id,
  getColumnId: (task: Task) => task.column,
  setColumnId: (task: Task, column: string) => ({ ...task, column }),
}

/** Everything a board can let people change: column colours, limits, order, new and deleted
 *  columns, Add card, and the table view. Each change lands in this page's state at once, which
 *  is where an app would save it. In progress starts over its limit, so the warning shows. */
function SprintBoard() {
  const [columns, setColumns] = useState(SPRINT_COLUMNS)
  const [tasks, setTasks] = useState(TASKS)
  const [added, setAdded] = useState(0)
  return (
    <div className="w-full min-w-0">
      <KanbanBoard
        label="Sprint board"
        columns={columns.map(column => ({
          ...column,
          meta: `${tasks.filter(task => task.column === column.id).reduce((sum, task) => sum + task.points, 0)} pts`,
        }))}
        items={tasks}
        getItemId={taskAccessors.getItemId}
        getColumnId={taskAccessors.getColumnId}
        getItemLabel={task => task.title}
        renderCard={task => (
          <div className="flex flex-col gap-1">
            <p className="font-semibold">{task.title}</p>
            <p className="text-[var(--color-text-secondary)]">{task.points === 1 ? '1 point' : `${task.points} points`}</p>
          </div>
        )}
        renderCardCorner={task => <Avatar name={task.owner} size="sm" />}
        onMove={(id, column, index) => setTasks(current => applyKanbanMove(current, id, column, index, taskAccessors))}
        onColumnMove={(id, index) => setColumns(current => applyKanbanColumnMove(current, id, index))}
        onColumnAdd={(after, draft) =>
          setColumns(current => applyKanbanColumnAdd(current, after, { id: `column-${Date.now()}`, ...draft }))
        }
        onColumnEdit={(id, draft) => setColumns(current => current.map(column => (column.id === id ? { ...column, ...draft } : column)))}
        onColumnDelete={(id, moveTo) => {
          setColumns(current => current.filter(column => column.id !== id))
          setTasks(current => applyKanbanColumnDelete(current, id, moveTo, taskAccessors))
        }}
        onAddCard={column => {
          const n = added + 1
          setAdded(n)
          setTasks(current => [...current, { id: `new-${n}`, title: `New task ${n}`, owner: 'Dana Holm', column, points: 1 }])
        }}
        tableColumns={[
          { key: 'title', header: 'Task', cell: task => task.title, sortValue: task => task.title },
          { key: 'owner', header: 'Owner', cell: task => task.owner, sortValue: task => task.owner },
          { key: 'points', header: 'Points', cell: task => task.points, sortValue: task => task.points, numeric: true },
        ]}
        columnHeadingLevel={4}
      />
    </div>
  )
}

/** A small board for the two examples below: the sprint's columns, no column actions. */
function SmallSprintBoard({
  label,
  tasks,
  setTasks,
  loading,
}: {
  label: string
  tasks: Task[]
  setTasks: (update: (current: Task[]) => Task[]) => void
  loading?: boolean
}) {
  return (
    <KanbanBoard
      label={label}
      columns={SPRINT_COLUMNS}
      items={tasks}
      getItemId={taskAccessors.getItemId}
      getColumnId={taskAccessors.getColumnId}
      getItemLabel={task => task.title}
      renderCard={task => (
        <div className="flex flex-col gap-1">
          <p className="font-semibold">{task.title}</p>
          <p className="text-[var(--color-text-secondary)]">{task.points === 1 ? '1 point' : `${task.points} points`}</p>
        </div>
      )}
      onMove={(id, column, index) => setTasks(current => applyKanbanMove(current, id, column, index, taskAccessors))}
      loading={loading}
      columnHeadingLevel={4}
    />
  )
}

const NEXT_COLUMN: Record<string, string | undefined> = { todo: 'doing', doing: 'review', review: 'done' }

/** What a poll brings, played on demand: someone else moves a task on, or a new task arrives.
 *  Neither comes through onMove, so the board shows the change: the moved card slides to its new
 *  place, a new one snaps in. A move made on the board itself lands without a slide. */
function ChangesFromOutside() {
  const [tasks, setTasks] = useState(TASKS.slice(0, 5))
  const [arrived, setArrived] = useState(0)
  const moveOn = () =>
    setTasks(current => {
      const task = current.find(candidate => NEXT_COLUMN[candidate.column] !== undefined)
      return task ? applyKanbanMove(current, task.id, NEXT_COLUMN[task.column]!, 0, taskAccessors) : current
    })
  const arrive = () => {
    const n = arrived + 1
    setArrived(n)
    setTasks(current => [{ id: `arrived-${n}`, title: `Check delivery ${n}`, owner: 'Jon Arvid', column: 'todo', points: 1 }, ...current])
  }
  return (
    <div className="w-full min-w-0 flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" size="sm" onClick={moveOn}>
          Someone moves a task on
        </Button>
        <Button variant="secondary" size="sm" onClick={arrive}>
          A task arrives
        </Button>
      </div>
      <SmallSprintBoard label="Sprint board, changed from outside" tasks={tasks} setTasks={setTasks} />
    </div>
  )
}

/** A first load, replayed on demand: the tasks go away and come back 1.2 seconds later. Each load
 *  is a new dataset in the same place, so the board takes a new `key` and plays its arrival again;
 *  a board keeps the fact that it has arrived for as long as it is mounted. */
function LoadingBoard() {
  const [tasks, setTasks] = useState<Task[]>(() => TASKS.slice(0, 5))
  const [loading, setLoading] = useState(false)
  const [loadCount, setLoadCount] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const load = () => {
    clearTimeout(timer.current)
    setTasks([])
    setLoading(true)
    setLoadCount(count => count + 1)
    timer.current = setTimeout(() => {
      setTasks(TASKS.slice(0, 5))
      setLoading(false)
    }, 1200)
  }
  useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <div className="w-full min-w-0 flex flex-col gap-3">
      <div>
        <Button variant="secondary" size="sm" onClick={load}>
          Load again
        </Button>
      </div>
      <SmallSprintBoard key={loadCount} label="Sprint board, loading" tasks={tasks} setTasks={setTasks} loading={loading} />
    </div>
  )
}

export function KanbanBoardDocs() {
  return (
    <ComponentDocs meta={meta}>
      <Example caption="Columns people manage: colour, card limit, order, add and delete, and a table view">
        <SprintBoard />
      </Example>

      <Example caption="Hiring board">
        <HiringBoard />
      </Example>

      <Example caption="Work orders, with an empty column">
        <WorkOrders />
      </Example>

      <Example caption="Your own card menu, with renderCardMenu">
        <WorkOrdersWithMenu />
      </Example>

      <Example caption="Column icons: a status shape before each title">
        <IssueBoard />
      </Example>

      <Example caption="Changes from outside: a moved card slides to its place, a new one snaps in">
        <ChangesFromOutside />
      </Example>

      <Example caption="Loading: placeholder cards after 200ms, then the cards fade in (first load only)">
        <LoadingBoard />
      </Example>
    </ComponentDocs>
  )
}
