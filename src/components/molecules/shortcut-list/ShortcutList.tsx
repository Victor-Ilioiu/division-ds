import { Fragment, type Ref } from 'react'
import { cn } from '../../../lib/cn'
import { Button } from '../../atoms/button/Button'
import { Kbd } from '../../atoms/kbd/Kbd'

export type Shortcut = {
  /** Handed to onEdit. Unique across the whole list. */
  id: string
  /** What the shortcut does: "Go to Work". */
  label: string
  /** One line more, when the label needs it. */
  description?: string
  /** Steps pressed one after another, each a chord of keys pressed together.
   *  `[['G'], ['W']]` is "G then W"; `[['Ctrl', 'K']]` is "Ctrl + K". Empty, the row says "Not set". */
  keys: string[][]
}

export type ShortcutGroup = {
  /** The group's heading, and its React key: unique within the list. */
  title: string
  shortcuts: Shortcut[]
}

export type ShortcutListProps = {
  groups: ShortcutGroup[]
  /** Adds an Edit button to every row, named "Edit shortcut for <label>". Gets the shortcut's id. */
  onEdit?: (id: string) => void
  /** The level of each group's title. 3 under a dialog or section title, 2 under a page title. @default 3 */
  headingLevel?: 2 | 3 | 4
  className?: string
  ref?: Ref<HTMLDivElement>
}

const JOIN = 'font-body text-sm text-[var(--color-text-secondary)]'

/** One step: its keys side by side, "+" between them. */
function Chord({ keys }: { keys: string[] }) {
  return (
    <span className="inline-flex items-center gap-1">
      {keys.map((key, index) => (
        <Fragment key={`${key}-${index}`}>
          {index > 0 && <> <span className={JOIN}>+</span> </>}
          <Kbd>{key}</Kbd>
        </Fragment>
      ))}
    </span>
  )
}

/**
 * Keyboard shortcuts in named groups: one `dl` per group, the label in a `dt`, the keys in a `dd`.
 * A shortcut is a list of steps and each step a chord, so "G then W" and "Ctrl + K" share one
 * shape. The words "then" and "+" are real text with spaces around them, so a screen reader reads
 * "G then W" rather than "GW".
 *
 * Each row is a grid: the label (and its description under it) on the left, the keys and the Edit
 * button on the right. The description is a second `dd` in the same pair, the way HTML lets a term
 * have several descriptions. The group title is the label role (mono, uppercase, 11px), as a real
 * heading so the groups are in the page outline.
 */
export function ShortcutList({ groups, onEdit, headingLevel = 3, className, ref }: ShortcutListProps) {
  const Heading = `h${headingLevel}` as const
  return (
    <div ref={ref} className={cn('flex flex-col gap-6 min-w-0', className)}>
      {groups.map(group => (
        <div key={group.title} className="flex flex-col gap-2 min-w-0">
          <Heading className="m-0 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-secondary)]">
            {group.title}
          </Heading>
          <dl className="m-0">
            {group.shortcuts.map(shortcut => (
              <div
                key={shortcut.id}
                data-shortcut-row=""
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 py-2 border-t border-[var(--color-border-hairline)]"
              >
                <dt className="col-start-1 font-body text-sm text-[var(--color-text-primary)] break-words">{shortcut.label}</dt>
                {shortcut.description && (
                  <dd className="col-start-1 row-start-2 m-0 font-body text-sm text-[var(--color-text-secondary)] break-words">
                    {shortcut.description}
                  </dd>
                )}
                <dd className="col-start-2 row-start-1 row-span-2 m-0 flex flex-wrap items-center justify-end gap-x-2 gap-y-1">
                  {shortcut.keys.length === 0 && <span className={JOIN}>Not set</span>}
                  {shortcut.keys.map((step, index) => (
                    <Fragment key={index}>
                      {index > 0 && <> <span className={JOIN}>then</span> </>}
                      <Chord keys={step} />
                    </Fragment>
                  ))}
                  {onEdit && (
                    <>
                      {' '}
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-label={`Edit shortcut for ${shortcut.label}`}
                        onClick={() => onEdit(shortcut.id)}
                      >
                        Edit
                      </Button>
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  )
}
