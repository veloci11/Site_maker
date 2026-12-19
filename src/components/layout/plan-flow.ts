import { useLayoutEffect, type RefObject } from 'react'
import { isPublicOffer } from '../../../shared/catalog'
import { planRaster } from '../../lib/plan-flow-geometry'
import { LIVE_PLAN_MOTION_QUERY } from '../../lib/plan-motion-policy'
import { planTime } from '../../lib/plan-clock'
import { createPlanRenderer, readPlanCrop } from './plan-renderer'

/** Enhance the static print on public offers. No canvas is required for SSR,
 * reduced motion, unavailable WebGL or a lost graphics context. */
export function usePlanFlow(ref: RefObject<HTMLElement | null>, variant: string) {
  useLayoutEffect(() => {
    const card = ref.current
    if (!isPublicOffer(variant) || !card?.closest('.public-shell')) return
    return mountPlanFlow(card, variant)
  }, [ref, variant])
}

function mountPlanFlow(card: HTMLElement, variant: string) {
  const [surface, button] = card.querySelectorAll<HTMLElement>('.plan-texture__paint')
  if (!surface) return
  const crop = readPlanCrop(surface)
  const automatic = window.matchMedia(LIVE_PLAN_MOTION_QUERY)
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  const cta = button?.closest<HTMLElement>('.pricing-card__cta')
  const selected = card.classList.contains('selected-plan')
  const listeners = new AbortController()
  const { signal } = listeners
  let visible = false
  let active = false
  let failed = false
  let copyButton = false
  let frame = 0
  let previous = 0
  let dirty = true
  let renderer: ReturnType<typeof createPlanRenderer>
  let canvas: HTMLCanvasElement | undefined
  let copy: CanvasRenderingContext2D | null = null

  function resize() {
    if (!renderer || !canvas) return
    const width = surface.clientWidth
    const height = surface.clientHeight
    if (!width || !height) return
    const { w, h } = planRaster(width, height, window.devicePixelRatio || 1, selected)
    renderer.resize(w, h)
    renderer.frame(crop, width)
    if (copy && cta) {
      const strip = Math.ceil(cta.clientHeight * canvas.width / width)
      if (copy.canvas.width !== canvas.width) copy.canvas.width = canvas.width
      if (copy.canvas.height !== strip) copy.canvas.height = strip
    }
    dirty = false
  }

  function draw(now: number) {
    if (!active || !renderer || !canvas) return
    frame = requestAnimationFrame(draw)
    const resized = dirty
    if (dirty) resize()
    if (dirty) return
    // A slow liquid surface does not need 120 redraws per second on ProMotion.
    if (!resized && previous && now - previous < 1000 / 60 - 1) return
    renderer.draw(planTime(variant, now, previous))
    previous = now
    if (copyButton && copy) {
      // Only mirror the visible strip at the bottom, not the entire card.
      const { width, height } = copy.canvas
      copy.drawImage(canvas, 0, canvas.height - height, width, height, 0, 0, width, height)
    }
  }

  function dispose() {
    active = false
    cancelAnimationFrame(frame)
    copy?.canvas.remove()
    copy = null
    canvas?.removeEventListener('webglcontextlost', fallback)
    canvas?.remove()
    canvas = undefined
    renderer?.dispose()
    renderer = undefined
    dirty = true
  }

  function fallback() {
    failed = true
    dispose()
  }

  function update(snapshot = false) {
    if (signal.aborted || failed) return
    if (!motion.matches) return dispose()
    const focus = card.matches(':focus-visible')
    copyButton = Boolean(cta && (focus || cta.matches(':hover, :active')))
    const engaged = focus || card.matches(':active') || (automatic.matches ? Boolean(button) : card.matches(':hover'))
    active = visible && !document.hidden && (selected || engaged)
    cancelAnimationFrame(frame)
    if (!active && !snapshot) return
    if (!canvas) {
      canvas = document.createElement('canvas')
      renderer = createPlanRenderer(canvas)
      if (!renderer) return fallback()
      canvas.addEventListener('webglcontextlost', fallback)
      surface.append(canvas)
    }
    if (copyButton && button && !copy) {
      const strip = document.createElement('canvas')
      copy = strip.getContext('2d', { alpha: false })
      if (copy) {
        button.append(strip)
        dirty = true
      }
    }
    previous = 0
    if (active) draw(performance.now())
    else {
      resize()
      renderer?.draw(planTime(variant, performance.now(), 0))
    }
  }

  const size = new ResizeObserver(() => { dirty = true })
  size.observe(surface)
  if (cta) size.observe(cta)
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  })
  observer.observe(surface)
  // Paint before the browser captures the shared element. On the way back,
  // keep this single frame until the hit test or the observer takes over.
  const snapshot = surface.closest<HTMLElement>('.plan-texture')?.parentElement
  if (snapshot?.style.viewTransitionName && !document.hidden) update(true)
  const refresh = () => update()
  if (!selected) {
    for (const name of ['pointerenter', 'pointerleave', 'focusin', 'focusout'])
      card.addEventListener(name, refresh, { signal })
    cta?.addEventListener('pointerenter', refresh, { signal })
    cta?.addEventListener('pointerleave', refresh, { signal })
  }
  document.addEventListener('visibilitychange', refresh, { signal })
  window.addEventListener('resize', () => { dirty = true }, { signal })
  motion.addEventListener('change', refresh, { signal })
  automatic.addEventListener('change', refresh, { signal })
  return () => {
    observer.disconnect()
    size.disconnect()
    listeners.abort()
    dispose()
  }
}
