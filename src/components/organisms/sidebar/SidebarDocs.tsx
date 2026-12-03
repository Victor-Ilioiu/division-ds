import { Boxes, Circle, CircleCheck, Folder, FolderKanban, Inbox, Plus, LayoutDashboard, Map, Package, Settings, Box, Truck, UserCog, Users, Warehouse } from 'lucide-react'
import { ComponentDocs } from '../../docs/ComponentDocs'
import { meta } from './Sidebar.meta'
import { Example } from '../../docs/Example'
import { Button, IconButton } from '../../atoms'
import type { LinkRenderProps } from '../../../lib/render-link'
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '../sheet/Sheet'
import { Sidebar, type SidebarGroup } from './Sidebar'

const GROUPS: SidebarGroup[] = [
  {
    title: 'Operations',
    icon: <Warehouse />,
    items: [
      { label: 'Overview', href: '#overview', icon: <LayoutDashboard /> },
      { label: 'Orders', href: '#orders', icon: <Package />, current: true, count: 12 },
      { label: 'Shipments', href: '#shipments', icon: <Truck /> },
      { label: 'Returns', href: '#returns', icon: <Inbox />, count: 3 },
    ],
  },
  {
    title: 'Catalogue',
    icon: <Boxes />,
    defaultOpen: false,
    items: [
      { label: 'Products', href: '#products', icon: <Box /> },
      { label: 'Inventory', href: '#inventory', icon: <Map /> },
    ],
  },
  {
    title: 'Account',
    icon: <UserCog />,
    collapsible: false,
    items: [
      { label: 'Settings', href: '#settings', icon: <Settings /> },
      { label: 'Team', href: '#team', icon: <Users /> },
    ],
  },
]

// A group count in the title row, and a bar under each item showing its share of the stock.
const METER_GROUPS: SidebarGroup[] = [
  {
    title: 'Warehouses',
    icon: <Warehouse />,
    count: '3/4',
    items: [
      { label: 'North depot and loading bay', href: '#north', icon: <Box />, count: 412, bar: { value: 412, max: 600, color: 'teal' } },
      { label: 'Harbour store', href: '#harbour', icon: <Box />, count: 268, bar: { value: 268, max: 600, color: 'teal' } },
      { label: 'East yard', href: '#east', icon: <Box />, count: 74, bar: { value: 74, max: 600, color: 'teal' } },
    ],
  },
]

// A group with an action in its title row and a footer under its items. The action is an
// IconButton (the system's icon-only Button), ghost and sm; the footer a ghost sm Button.
const PROJECT_GROUPS: SidebarGroup[] = [
  {
    title: 'Projects',
    icon: <FolderKanban />,
    action: (
      <IconButton label="New project" variant="ghost" size="sm">
        <Plus aria-hidden="true" />
      </IconButton>
    ),
    items: [
      { label: 'Spring restock', href: '#spring-restock', icon: <Folder /> },
      { label: 'Warehouse move', href: '#warehouse-move', icon: <Folder /> },
    ],
    footer: (
      <Button variant="ghost" size="sm">
        <Plus aria-hidden="true" />
        New project
      </Button>
    ),
  },
]

// Each project folds open to show its tasks; the task in progress is the current page, so its
// project starts open. A row action (New task) shows on hover and on focus, beside the fold toggle.
// Returns audit has no tasks and no action, so its row keeps both widths free and its count lines
// up with Spring restock's.
const newTask = (project: string) => (
  <IconButton label={`New task in ${project}`} variant="ghost" size="sm">
    <Plus aria-hidden="true" />
  </IconButton>
)
const NESTED_GROUPS: SidebarGroup[] = [
  {
    title: 'Projects',
    icon: <FolderKanban />,
    items: [
      {
        label: 'Spring restock',
        href: '#spring-restock',
        icon: <Folder />,
        count: 2,
        action: newTask('Spring restock'),
        children: [
          { label: 'Count bay 4', href: '#count-bay-4', icon: <Circle />, current: true },
          { label: 'Order shelf labels', href: '#order-labels', icon: <CircleCheck /> },
        ],
      },
      {
        label: 'Warehouse move',
        href: '#warehouse-move',
        icon: <Folder />,
        action: newTask('Warehouse move'),
        children: [
          { label: 'Book the trucks', href: '#book-trucks', icon: <Circle /> },
          { label: 'Label the racks', href: '#label-racks', icon: <Circle /> },
        ],
      },
      { label: 'Returns audit', href: '#returns-audit', icon: <Folder />, count: 14 },
    ],
  },
]

// Contrast: "text.primary on surface.raised (over surface.base)" in the Example wrapper, which is
// surface.raised, and "text.primary on surface.base" inside the Sheet example, which is base.
const HEADER = <p className="font-display font-semibold">Hexline ops</p>
// Contrast: "alert body and ghost dismiss (text.secondary) on surface.raised (over surface.base)" in the
// Example wrapper, and "text.secondary on surface.base" inside the Sheet example.
const FOOTER = <p className="text-xs text-[var(--color-text-secondary)]">Signed in as Ana Pop</p>

// Sidebar itself never closes a Sheet it's placed in — unlike Navbar, it doesn't own the Sheet, so
// it has no open state to flip. Wrapping the rendered link in SheetClose (asChild, so the anchor
// stays the DOM node) closes the sheet the moment a reader picks a destination, the pattern any app
// composing Sidebar inside a Sheet should follow.
// Radix's Close is a button and sets type="button"; asChild carries that onto the anchor, where
// `type` names a MIME type. Passing undefined overrides it, so the anchor carries no type at all.
const closeOnChoose = ({ onClick, ...props }: LinkRenderProps) => (
  <SheetClose asChild type={undefined}>
    <a {...props} onClick={onClick} />
  </SheetClose>
)

export function SidebarDocs() {
  return (
    <ComponentDocs meta={meta}>
      <Example caption="Dashboard navigation" className="block">
        <div className="max-w-64">
          <Sidebar label="Dashboard navigation" groups={GROUPS} header={HEADER} footer={FOOTER} />
        </div>
      </Example>

      <Example caption="A Projects group with an action in its title row and a footer under its items" className="block">
        <div className="max-w-64">
          <Sidebar label="Projects navigation" groups={PROJECT_GROUPS} />
        </div>
      </Example>

      <Example caption="Projects that fold open to their tasks, with a New task action on hover and focus, and counts in one column" className="block">
        <div className="max-w-64">
          <Sidebar label="Project tasks" groups={NESTED_GROUPS} />
        </div>
      </Example>

      <Example caption="Group counts, item bars and a narrow column: labels truncate, counts stay" className="block">
        <div className="max-w-48">
          <Sidebar label="Warehouse navigation" groups={METER_GROUPS} />
        </div>
      </Example>

      <Example caption="In a sheet on a narrow screen: picking a link closes the sheet, through renderLink" className="block">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="secondary">Open navigation</Button>
          </SheetTrigger>
          <SheetContent side="left" title="Navigation">
            <Sidebar
              label="Dashboard navigation, in a sheet"
              groups={GROUPS}
              header={HEADER}
              footer={FOOTER}
              renderLink={closeOnChoose}
            />
          </SheetContent>
        </Sheet>
      </Example>
    </ComponentDocs>
  )
}
