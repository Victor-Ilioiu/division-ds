import { useState } from 'react'
import { ComponentDocs } from '../../docs/ComponentDocs'
import { Example } from '../../docs/Example'
import { meta } from './ShortcutList.meta'
import { ShortcutList, type ShortcutListProps } from './ShortcutList'

const GROUPS: ShortcutListProps['groups'] = [
  {
    title: 'Go to',
    shortcuts: [
      { id: 'go-work', label: 'Work', keys: [['G'], ['W']] },
      { id: 'go-agents', label: 'Agents', keys: [['G'], ['A']] },
      { id: 'go-docs', label: 'Docs', description: 'Project notes, specs and commands', keys: [['G'], ['D']] },
    ],
  },
  {
    title: 'Anywhere',
    shortcuts: [
      { id: 'palette', label: 'Open the command palette', keys: [['Ctrl', 'K']] },
      { id: 'chat', label: 'Open the chat', keys: [['Ctrl', 'Shift', 'L']] },
      { id: 'help', label: 'Show these shortcuts', keys: [['?']] },
    ],
  },
]

function EditableExample() {
  const [editing, setEditing] = useState<string | null>(null)
  const label = GROUPS.flatMap(group => group.shortcuts).find(shortcut => shortcut.id === editing)?.label
  return (
    <div className="flex flex-col gap-3 w-full max-w-xl">
      <ShortcutList groups={GROUPS} onEdit={setEditing} />
      <p role="status" className="min-h-6 text-sm text-[var(--color-text-secondary)]">
        {label ? `Press the new keys for “${label}”.` : ''}
      </p>
    </div>
  )
}

export function ShortcutListDocs() {
  return (
    <ComponentDocs meta={meta}>
      <Example caption="Sequences and chords, in groups">
        <ShortcutList groups={GROUPS} className="w-full max-w-xl" />
      </Example>

      <Example caption="With onEdit: an Edit button on every row">
        <EditableExample />
      </Example>
    </ComponentDocs>
  )
}
