import { useState } from 'react'

export type ValueSwitch = {
  /** Put on the element that shows the value: a new key on every change makes a new element, so
   *  the animation plays again. */
  key: number
  /** `anim-value-switch` once the value has changed at least once; undefined before. */
  className: string | undefined
}

/**
 * The M5 value switch for a value that changes in place (a Stat figure, a Sidebar count). The
 * first render and a re-render with the same value change nothing; each new value gets a new key
 * and the `.anim-value-switch` class, so the element is replaced and switches in with the stepped
 * opacity of `src/styles/motion.css`. A value that appears (undefined, then a value: a count shown
 * for the first time) is a change too, and switches in.
 *
 * Pass a string or a number, not a React element: a new element on every render is never equal to
 * the last, and would switch on every render.
 */
export function useValueSwitch(value: string | number | undefined): ValueSwitch {
  const [last, setLast] = useState({ value, changes: 0 })
  let current = last
  if (!Object.is(last.value, value)) {
    // Adjusted during render, so the frame that shows the new value already has its key.
    current = { value, changes: last.changes + 1 }
    setLast(current)
  }
  return { key: current.changes, className: current.changes > 0 ? 'anim-value-switch' : undefined }
}
