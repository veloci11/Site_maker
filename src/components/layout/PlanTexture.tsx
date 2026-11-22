import { useEffect, useRef, useState } from 'react'
import { preloadPlanMasterImage } from '../../lib/plan-images'
import './plan-texture.css'

/** A single image plane shared by thumbnails, comparison buttons and plans. */
export function PlanTexture({ className = '', preview = false, extend = true, optimizedMobile = false }: { className?: string; preview?: boolean; extend?: boolean; optimizedMobile?: boolean }) {
  const frame = useRef<HTMLSpanElement>(null)
  const continuation = useRef<HTMLSpanElement>(null)
  const [desktopSlices, setDesktopSlices] = useState(0)
  const deferContinuation = !preview && extend && optimizedMobile

  useEffect(() => {
    const surface = frame.current
    const extension = continuation.current
    if (!deferContinuation || !surface || !extension) return

    const desktop = window.matchMedia('(width > 760px)')
    const measure = () => {
      if (!desktop.matches) return
      // Warm the next slice just before a growing selection reveals it.
      const coveredHeight = surface.clientHeight + 32 - extension.offsetTop
      const slices = coveredHeight < 0 ? 0 : coveredHeight < extension.clientHeight / 2 ? 1 : 2
      setDesktopSlices(current => Math.max(current, slices))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(surface)
    observer.observe(extension)
    desktop.addEventListener('change', measure)
    return () => {
      observer.disconnect()
      desktop.removeEventListener('change', measure)
    }
  }, [deferContinuation])

  if (!preview) preloadPlanMasterImage(optimizedMobile)
  return (
    <span
      ref={frame}
      className={`plan-texture ${preview ? 'plan-texture--preview' : ''} ${optimizedMobile ? 'plan-texture--mobile-optimized' : ''} ${className}`}
      data-desktop-slices={deferContinuation ? desktopSlices : undefined}
      aria-hidden="true"
    >
      <span className="plan-texture__paint">
        <span className="plan-texture__master" />
        {extend ? <span ref={continuation} className="plan-texture__continuation" /> : null}
      </span>
    </span>
  )
}
