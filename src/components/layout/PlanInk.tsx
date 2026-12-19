import { useEffect, useRef } from 'react'
import './plan-ink.css'

export function PlanInk({ variant }: { variant: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    // A closed navigation menu must not load the palette on every page.
    // Keep the printed frame if offline or if the menu closed mid-import.
    let closed = false
    let detach: (() => void) | undefined
    void import('./plan-ink-sheet').then(({ mountInk }) => {
      if (!closed) detach = mountInk(element, variant)
    }, () => {})
    return () => {
      closed = true
      detach?.()
    }
  }, [variant])
  return <span className="plan-ink" aria-hidden="true" ref={ref} />
}
