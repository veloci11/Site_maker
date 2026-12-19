import { planRaster, planStripCrop } from '../../lib/plan-flow-geometry'
import { planTime } from '../../lib/plan-clock'
import { createPlanRenderer, readPlanCrop } from './plan-renderer'

type Tile = {
  variant: string
  width: number
  w: number
  h: number
  top: number
  crop: ReturnType<typeof planStripCrop>
  copies: CanvasRenderingContext2D[]
}

// All the small surfaces use a single WebGL buffer. Equal badges reuse the
// same strip, including its grain. CSS controls which filters and links appear.
function createSheet() {
  const members = new Map<HTMLElement, string>()
  const visible = new Set<HTMLElement>()
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  let renderer: ReturnType<typeof createPlanRenderer>
  let failed = false
  let tiles: Tile[] = []
  let previous = 0
  let frame = 0
  let pending = 0

  function paint(now: number) {
    if (!renderer) return
    frame = requestAnimationFrame(paint)
    if (previous && now - previous < 1000 / 30 - 1) return
    for (const { crop, width, w, h, top, variant } of tiles) {
      renderer.frame(crop, width, w, h, top)
      renderer.draw(planTime(variant, now, previous))
    }
    for (const { copies, w, h, top } of tiles)
      for (const ctx of copies) ctx.drawImage(renderer.canvas, 0, top, w, h, 0, 0, w, h)
    previous = now
  }

  // A filter change can replace the whole list in one commit. Rebuild
  // the buffer once after all its elements have entered or left.
  function refresh() {
    cancelAnimationFrame(frame)
    if (!pending) pending = requestAnimationFrame(layout)
  }

  function release() {
    cancelAnimationFrame(frame)
    tiles = []
    for (const element of members.keys()) element.querySelector('canvas')?.remove()
    renderer?.canvas.removeEventListener('webglcontextlost', fallback)
    renderer?.dispose()
    renderer = undefined
  }

  function fallback() {
    failed = true
    release()
  }

  function layout() {
    pending = 0
    previous = 0
    tiles = []
    if (document.hidden || failed || !motion.matches || !members.size || !visible.size) return
    const density = window.devicePixelRatio || 1
    let top = 0
    for (const element of visible) {
      const variant = members.get(element)
      const width = element.clientWidth
      const height = element.clientHeight
      if (!variant || !width || !height) continue
      if (!renderer) {
        renderer = createPlanRenderer(document.createElement('canvas'))
        if (!renderer) return fallback()
        renderer.canvas.addEventListener('webglcontextlost', fallback)
      }
      const { w, h } = planRaster(width, height, density, false)
      let tile = tiles.find(t => t.variant === variant && t.w === w && t.h === h)
      if (!tile) {
        const crop = planStripCrop(readPlanCrop(element), w, h)
        tile = { variant, width, w, h, top, crop, copies: [] }
        tiles.push(tile)
        top += h
      }
      const canvas = element.querySelector('canvas') ?? document.createElement('canvas')
      const context = canvas.getContext('2d')
      if (!context) continue
      if (canvas.width !== w) canvas.width = w
      if (canvas.height !== h) canvas.height = h
      if (!canvas.parentNode) element.append(canvas)
      tile.copies.push(context)
    }
    if (!renderer || !tiles.length) return
    renderer.resize(Math.max(...tiles.map(t => t.w)), top)
    paint(performance.now())
  }

  const resize = new ResizeObserver(refresh)
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target as HTMLElement
      if (entry.isIntersecting && members.has(element)) visible.add(element)
      else visible.delete(element)
    }
    refresh()
  })
  document.addEventListener('visibilitychange', refresh)
  window.addEventListener('resize', refresh)
  const setMotion = () => motion.matches ? refresh() : release()
  motion.addEventListener('change', setMotion)

  return (element: HTMLElement, variant: string) => {
    members.set(element, variant)
    observer.observe(element)
    resize.observe(element)
    return () => {
      members.delete(element)
      observer.unobserve(element)
      resize.unobserve(element)
      element.querySelector('canvas')?.remove()
      if (visible.delete(element)) refresh()
      if (members.size) return
      cancelAnimationFrame(pending)
      observer.disconnect()
      resize.disconnect()
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('resize', refresh)
      motion.removeEventListener('change', setMotion)
      release()
      sheet = undefined
    }
  }
}

let sheet: ReturnType<typeof createSheet> | undefined

export function mountInk(element: HTMLElement, variant: string) {
  sheet ??= createSheet()
  return sheet(element, variant)
}
