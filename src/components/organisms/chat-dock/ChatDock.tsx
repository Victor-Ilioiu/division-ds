import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, ChevronUp, X } from 'lucide-react'
import { cn } from '../../../lib/cn'
import { useMergedRefs } from '../../../lib/refs'
import { IconButton } from '../../atoms/icon-button/IconButton'

export type ChatDockProps = {
  /** Whether the dock is shown. Closed, it renders nothing. */
  open: boolean
  /** Called with false by Close, Escape and Ctrl+J, and with true by Ctrl+J while closed. */
  onOpenChange: (open: boolean) => void
  /** Required. The visible heading (an h2), and the dock's accessible name. */
  title: string
  /** The body: usually a ChatThread with className="min-h-0 flex-1". */
  children: ReactNode
  /** Pinned under the body: usually a PromptInput. Its first text box takes focus on open. */
  footer: ReactNode
  /** Controls in the header bar, before Minimize and Close: New chat, Open in window. */
  actions?: ReactNode
  /** Only the header bar shows. The body and footer stay mounted, hidden, so nothing is lost. */
  minimized?: boolean
  /** Shows the Minimize / Restore button. Without it the dock cannot be minimized, and a minimized
   *  dock cannot be restored. Called with false when a dock closed while minimized opens again. */
  onMinimizedChange?: (minimized: boolean) => void
  /** Ctrl+J (Cmd+J on a Mac) opens and closes the dock from anywhere on the page, a text field
   *  included, except inside a modal dialog or from a field whose own handler used the key.
   *  @default true */
  shortcut?: boolean
  className?: string
  ref?: Ref<HTMLElement>
}

/** A modal dialog or an alert dialog: Ctrl+J inside one is left alone, so the dock never opens
 *  under a modal. The dock itself is a dialog with aria-modal="false", and so not one of these. */
const MODAL = '[role="dialog"]:not([aria-modal="false"]), [role="alertdialog"]'

/** The footer's text box: PromptInput's textarea, or any field a caller puts there. */
const TEXTBOX =
  'textarea:not(:disabled), input:not(:disabled):not([type]), input:not(:disabled)[type="text"], input:not(:disabled)[type="search"], [contenteditable=""], [contenteditable="true"], [role="textbox"]'

/**
 * A floating chat window in the bottom-right corner, over whatever page is open, so a person can
 * talk to an assistant without leaving their work. Ctrl+J (Cmd+J) opens and closes it from any
 * page. It is a non-modal dialog: no scrim, no focus trap, and the page behind it keeps working.
 *
 * Focus: opening moves it to the footer's first text box (the PromptInput), or to the heading when
 * there is none; Escape inside the dock, Close and Ctrl+J give it back to the element that had it
 * before, when focus was still in the dock. Minimized, only the header bar shows; the body and the
 * footer stay mounted and hidden, so a draft and the thread's scroll position survive.
 *
 * Rendered into document.body through a portal: a fixed element inside anything with a transform,
 * a filter or a backdrop-filter (a Panel, a page mid-transition) is positioned against that
 * ancestor instead of the viewport.
 *
 * Contrast: the dock paints surface.base, as every overlay does, so the title reuses "text.primary
 * on surface.base", the header glyphs "text.secondary on surface.base", and focus rings "focus.ring
 * on surface.base". The border is hairline.strong, the edge of an overlay.
 */
export function ChatDock({ open, onOpenChange, minimized = false, onMinimizedChange, shortcut = true, ...props }: ChatDockProps) {
  useEffect(() => {
    if (!shortcut) return
    const onKeyDown = (event: KeyboardEvent) => {
      // An IME mid-composition can dispatch the key that confirms it; a held key auto-repeats.
      if (event.isComposing || event.repeat) return
      // Chrome's autofill dropdown dispatches a keydown with no `key` at all.
      if (event.key?.toLowerCase() !== 'j' || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return
      // A field that already claimed the combination (its own keydown handler called
      // preventDefault, as a terminal does) keeps it. Any other field, a text box included, does
      // not: browsers open their downloads list on Ctrl+J, which no field uses for typing.
      if (event.defaultPrevented) return
      if (event.target instanceof Element && event.target.closest(MODAL)) return
      event.preventDefault()
      // Opening restores a minimized dock through the effect below.
      if (!open) {
        onOpenChange(true)
      } else if (minimized && onMinimizedChange) {
        onMinimizedChange(false)
      } else {
        onOpenChange(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [shortcut, open, minimized, onOpenChange, onMinimizedChange])

  // A dock closed while minimized opens restored, whatever opened it: Ctrl+J or the parent's own
  // launcher. Only on the change from closed to open; a dock first rendered open and minimized
  // stays as it was asked to be.
  const wasOpen = useRef(open)
  useEffect(() => {
    const opened = open && !wasOpen.current
    wasOpen.current = open
    if (opened && minimized) onMinimizedChange?.(false)
  }, [open, minimized, onMinimizedChange])

  if (!open) return null
  return createPortal(
    <OpenDock {...props} onOpenChange={onOpenChange} minimized={minimized} onMinimizedChange={onMinimizedChange} />,
    document.body
  )
}

type OpenDockProps = Omit<ChatDockProps, 'open' | 'shortcut'>

/** The mounted dock. A separate component so the opener is recorded once per open, in a layout
 *  effect that runs before anything inside can take focus, and handed back on unmount. */
function OpenDock({
  onOpenChange,
  title,
  children,
  footer,
  actions,
  minimized = false,
  onMinimizedChange,
  className,
  ref,
}: OpenDockProps) {
  const titleId = useId()
  const dock = useRef<HTMLElement | null>(null)
  const heading = useRef<HTMLHeadingElement | null>(null)
  const footerRef = useRef<HTMLDivElement | null>(null)
  const content = useRef<HTMLDivElement | null>(null)
  const minimizeButton = useRef<HTMLButtonElement | null>(null)
  const setRefs = useMergedRefs<HTMLElement>(dock, ref)

  const focusTextbox = () => {
    const box = footerRef.current?.querySelector<HTMLElement>(TEXTBOX) ?? heading.current
    box?.focus({ preventScroll: true })
  }

  // Record the opener before focus moves, and give it back on close, but only when focus is still
  // in the dock (or nowhere): someone who clicked into the page meanwhile keeps their place.
  useLayoutEffect(() => {
    const active = document.activeElement
    const opener = active instanceof HTMLElement && active !== document.body ? active : null
    if (minimized) heading.current?.focus({ preventScroll: true })
    else focusTextbox()
    const node = dock.current
    return () => {
      const now = document.activeElement
      const inside = now === null || now === document.body || Boolean(node?.contains(now))
      if (inside && opener?.isConnected) opener.focus({ preventScroll: true })
    }
    // Once per open: minimized is read only for where focus starts.
  }, [])

  // Minimizing hides whatever had focus in the body or footer, so focus moves to the button that
  // now says Restore; restoring puts it back in the text box.
  const wasMinimized = useRef(minimized)
  useLayoutEffect(() => {
    if (wasMinimized.current === minimized) return
    wasMinimized.current = minimized
    if (!minimized) {
      focusTextbox()
      return
    }
    const now = document.activeElement
    if (now === null || now === document.body || content.current?.contains(now)) {
      const next = minimizeButton.current ?? heading.current
      next?.focus({ preventScroll: true })
    }
  }, [minimized])

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    // An Escape the footer already used (PromptInput stops a busy reply with it) is not the dock's.
    if (event.defaultPrevented || event.key !== 'Escape') return
    // React events bubble through portals: an Escape that closes a menu or a listbox opened from
    // inside the dock belongs to that overlay.
    if (!(event.target instanceof Node) || !dock.current?.contains(event.target)) return
    if (event.nativeEvent.isComposing) return
    event.preventDefault()
    onOpenChange(false)
  }

  return (
    <section
      ref={setRefs}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      data-state={minimized ? 'minimized' : 'open'}
      onKeyDown={onKeyDown}
      className={cn(
        // Phone: the full width along the bottom. md and up: 400 by 560 in the bottom-right corner,
        // never taller than the viewport. Minimized, the header bar alone sets the height.
        'fixed inset-x-0 bottom-0 z-40 flex flex-col w-full origin-bottom-right anim-snap-in',
        'border border-[var(--color-border-hairline-strong)] bg-[var(--color-surface-base)]',
        'md:inset-x-auto md:bottom-4 md:right-4 md:w-[400px]',
        minimized ? 'h-auto' : 'h-[min(560px,100dvh)] md:h-[min(560px,calc(100dvh-2rem))]',
        className
      )}
    >
      <header
        className={cn(
          'flex shrink-0 items-center gap-2 py-2 pl-4 pr-2',
          minimized ? undefined : 'border-b border-[var(--color-border-hairline)]'
        )}
      >
        <h2
          ref={heading}
          id={titleId}
          tabIndex={-1}
          className="min-w-0 flex-1 truncate font-display text-base font-semibold text-[var(--color-text-primary)] outline-none"
        >
          {title}
        </h2>
        <div className="flex shrink-0 items-center gap-1">
          {actions}
          {onMinimizedChange ? (
            <IconButton
              ref={minimizeButton}
              label={minimized ? 'Restore' : 'Minimize'}
              variant="ghost"
              size="sm"
              onClick={() => onMinimizedChange(!minimized)}
            >
              {minimized ? <ChevronUp aria-hidden="true" className="h-4 w-4" /> : <ChevronDown aria-hidden="true" className="h-4 w-4" />}
            </IconButton>
          ) : null}
          <IconButton label="Close" variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            <X aria-hidden="true" className="h-4 w-4" />
          </IconButton>
        </div>
      </header>
      {/* Hidden, not unmounted, while minimized: a draft and the thread's scroll survive. */}
      <div ref={content} hidden={minimized} className={cn('min-h-0 flex-1 flex-col', minimized ? 'hidden' : 'flex')}>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto font-body text-sm text-[var(--color-text-primary)]">
          {children}
        </div>
        <div ref={footerRef} className="shrink-0 border-t border-[var(--color-border-hairline)] p-3">
          {footer}
        </div>
      </div>
    </section>
  )
}
