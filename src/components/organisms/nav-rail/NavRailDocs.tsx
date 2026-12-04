import { useState, type ReactNode } from 'react'
import { Bot, Briefcase, CircleHelp, Folder, Inbox, LayoutList, MessageSquare, Settings, Sparkles } from 'lucide-react'
import { ComponentDocs } from '../../docs/ComponentDocs'
import { Example } from '../../docs/Example'
import { Sidebar, type SidebarGroup } from '../sidebar/Sidebar'
import { meta } from './NavRail.meta'
import { NavRail, type NavRailItem } from './NavRail'

type SectionId = 'inbox' | 'work' | 'agents' | 'chat'

const SECTIONS: { id: SectionId; label: string; icon: ReactNode }[] = [
  { id: 'inbox', label: 'Inbox', icon: <Inbox /> },
  { id: 'work', label: 'Work', icon: <Briefcase /> },
  { id: 'agents', label: 'Agents', icon: <Bot /> },
  { id: 'chat', label: 'Chat', icon: <MessageSquare /> },
]

// One Sidebar per section: picking a section in the rail swaps the column beside it.
const PAGES: Record<SectionId, SidebarGroup[]> = {
  inbox: [
    {
      title: 'Inbox',
      collapsible: false,
      items: [
        { label: 'Mentions', href: '#mentions', current: true, count: 2 },
        { label: 'Assigned to me', href: '#assigned' },
        { label: 'Archive', href: '#archive' },
      ],
    },
  ],
  work: [
    {
      title: 'Views',
      collapsible: false,
      items: [
        { label: 'My issues', href: '#my-issues', icon: <LayoutList />, current: true },
        { label: 'Board', href: '#board', icon: <LayoutList /> },
      ],
    },
    {
      title: 'Projects',
      items: [
        { label: 'Spring restock', href: '#spring-restock', icon: <Folder /> },
        { label: 'Warehouse move', href: '#warehouse-move', icon: <Folder /> },
      ],
    },
  ],
  agents: [
    {
      title: 'Agents',
      collapsible: false,
      items: [
        { label: 'Runs', href: '#runs', icon: <Sparkles />, current: true },
        { label: 'Skills', href: '#skills', icon: <Sparkles /> },
      ],
    },
  ],
  chat: [
    {
      title: 'Chats',
      collapsible: false,
      items: [
        { label: 'Today', href: '#today', current: true },
        { label: 'Earlier', href: '#earlier' },
      ],
    },
  ],
}

// Settings is the longest label a rail item should carry: eight letters, still whole at 64px.
const FOOTER: NavRailItem[] = [
  { id: 'settings', label: 'Settings', icon: <Settings />, href: '#settings' },
  { id: 'help', label: 'Help', icon: <CircleHelp />, href: '#help' },
]

function ShellExample() {
  const [open, setOpen] = useState<SectionId>('work')
  const items: NavRailItem[] = SECTIONS.map(section => ({
    ...section,
    current: section.id === open,
    onSelect: () => setOpen(section.id),
  }))
  const title = SECTIONS.find(section => section.id === open)!.label
  return (
    <div className="flex h-96 w-full">
      <NavRail label="App sections" items={items} footerItems={FOOTER} className="h-full border-r border-[var(--color-border-hairline)]" />
      <div className="min-w-0 flex-1 max-w-64 pl-4 pt-2">
        <Sidebar label={`${title} pages`} groups={PAGES[open]} className="border-e-0" />
      </div>
    </div>
  )
}

const BADGES: NavRailItem[] = [
  { id: 'inbox', label: 'Inbox', icon: <Inbox />, href: '#inbox', count: 3 },
  { id: 'work', label: 'Work', icon: <Briefcase />, href: '#work', current: true, count: 12 },
  { id: 'agents', label: 'Agents', icon: <Bot />, href: '#agents', count: 128 },
  { id: 'chat', label: 'Chat', icon: <MessageSquare />, href: '#chat', dot: true },
]

export function NavRailDocs() {
  return (
    <ComponentDocs meta={meta}>
      <Example caption="Beside a Sidebar: each section in the rail swaps the column next to it" className="block">
        <ShellExample />
      </Example>

      <Example caption="Badges: a count, a count past 99, a count on the current item and a dot">
        <NavRail label="Sections with badges" items={BADGES} />
      </Example>
    </ComponentDocs>
  )
}
