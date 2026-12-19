import { useLayoutEffect, type RefObject } from 'react'
import { planCrop, planRaster } from '../../lib/plan-flow-geometry'
import { LIVE_PLAN_MOTION_QUERY } from '../../lib/plan-motion-policy'
import pigments from '../../assets/plan-pigments.json'
import vertex from './plan-flow.vert?raw'
import fragment from './plan-flow.frag?raw'

// Preserve the shape as the same offer moves between thumbnail and quote.
const clocks = new Map([
  ['vitrine', { phase: 1.6 }],
  ['connecte', { phase: 4.8 }],
  ['immersif', { phase: 2.8 }],
])
let samples: Uint8Array<ArrayBuffer> | undefined

function createRenderer(canvas: HTMLCanvasElement, surface: HTMLElement) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' })
  if (!gl) return
  const program = gl.createProgram()
  const texture = gl.createTexture()
  const dispose = () => {
    gl.deleteTexture(texture)
    gl.deleteProgram(program)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return dispose()
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (import.meta.env.DEV) console.warn('Pixelito', gl.getProgramInfoLog(program))
    return dispose()
  }
  gl.useProgram(program)
  const style = getComputedStyle(surface)
  const x = Number(style.getPropertyValue('--plasma-x'))
  const y = Number(style.getPropertyValue('--plasma-y'))
  const scaleX = Number(style.getPropertyValue('--card-scale-x'))
  const scaleY = Number(style.getPropertyValue('--card-scale-y'))
  gl.uniform4f(gl.getUniformLocation(program, 'crop'), ...planCrop(x, y, scaleX, scaleY))
  const aspect = gl.getUniformLocation(program, 'aspect')
  const time = gl.getUniformLocation(program, 'time')
  const rasterWidth = gl.getUniformLocation(program, 'rasterWidth')
  const grainAmount = gl.getUniformLocation(program, 'grainAmount')
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  const { columns, rgb } = pigments
  samples ??= Uint8Array.from(atob(rgb), c => c.charCodeAt(0))
  const rows = samples.length / (columns * 3)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, columns, rows, 0, gl.RGB, gl.UNSIGNED_BYTE, samples)
  if (gl.getError() !== gl.NO_ERROR) return dispose()
  return {
    resize(w: number, h: number, cssWidth: number) {
      if (canvas.width !== w) canvas.width = w
      if (canvas.height !== h) canvas.height = h
      gl.viewport(0, 0, w, h)
      gl.uniform1f(aspect, h / w)
      gl.uniform1f(rasterWidth, w)
      // One grain per physical pixel. Give the finer dots on Retina a
      // little more contrast instead of scaling up the paper texture.
      gl.uniform1f(grainAmount, .115 * Math.min(1.43, Math.sqrt(w / cssWidth)))
    },
    draw(phase: number) {
      gl.uniform1f(time, phase)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose,
  }
}

/** Enhance the static print on public offers. No canvas is required for SSR,
 * reduced motion, unavailable WebGL or a lost graphics context. */
export function usePlanFlow(ref: RefObject<HTMLElement | null>, variant: string) {
  useLayoutEffect(() => {
    const card = ref.current
    const clock = clocks.get(variant)
    if (!clock || !card?.closest('.public-shell')) return
    return mountPlanFlow(card, clock)
  }, [ref, variant])
}

function mountPlanFlow(card: HTMLElement, clock: { phase: number }) {
  const [surface, button] = card.querySelectorAll<HTMLElement>('.plan-texture__paint')
  if (!surface) return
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
  let renderer: ReturnType<typeof createRenderer>
  let canvas: HTMLCanvasElement | undefined
  let copy: CanvasRenderingContext2D | null = null

  function resize() {
    if (!renderer || !canvas) return
    const width = surface.clientWidth
    const height = surface.clientHeight
    if (!width || !height) return
    const { w, h } = planRaster(width, height, window.devicePixelRatio || 1, selected)
    renderer.resize(w, h, width)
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
    const elapsed = previous ? Math.min(64, Math.max(0, now - previous)) : 0
    clock.phase += elapsed * .00043
    previous = now
    renderer.draw(clock.phase)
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
    const engaged = focus || (automatic.matches ? Boolean(button) : card.matches(':hover, :active'))
    active = visible && !document.hidden && (selected || engaged)
    cancelAnimationFrame(frame)
    if (!active && !snapshot) return
    if (!canvas) {
      canvas = document.createElement('canvas')
      renderer = createRenderer(canvas, surface)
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
      renderer?.draw(clock.phase)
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
