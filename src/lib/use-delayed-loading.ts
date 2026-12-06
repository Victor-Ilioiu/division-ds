import { useEffect, useRef, useState } from 'react'

export type DelayedLoadingOptions = {
  /** Milliseconds a load must last before the placeholder shows. @default 200 */
  delay?: number
  /** Milliseconds the placeholder stays once it has shown. @default 300 */
  minVisible?: number
}

/**
 * Whether to show a loading placeholder for a `loading` flag. A load that ends within `delay`
 * never shows one, so a fast response does not flash a skeleton; one that does show stays for at
 * least `minVisible`, so it does not blink away the moment data lands.
 *
 * Pass the first load only. A refresh keeps its content: do not feed it a refetch flag.
 */
export function useDelayedLoading(loading: boolean, { delay = 200, minVisible = 300 }: DelayedLoadingOptions = {}): boolean {
  const [shown, setShown] = useState(false)
  const shownAt = useRef(0)
  const shownNow = useRef(false)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const show = () => {
      shownAt.current = Date.now()
      shownNow.current = true
      setShown(true)
    }
    const hide = () => {
      shownNow.current = false
      setShown(false)
    }
    if (loading) {
      // Already showing (a new load began during the hold): keep it, no restart.
      if (!shownNow.current) timer = setTimeout(show, delay)
    } else if (shownNow.current) {
      const remaining = minVisible - (Date.now() - shownAt.current)
      if (remaining <= 0) hide()
      else timer = setTimeout(hide, remaining)
    }
    return () => clearTimeout(timer)
  }, [loading, delay, minVisible])

  return shown
}
