import { useEffect, type RefObject } from 'react'
import { desktopPlanMasterImage } from '../../lib/plan-images'

// A single, continuous coordinate field. Both axes ease back to the original
// pixels at the edges, including the seam with the lower part of a long card.
const vertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
  uv = vec2(p.x, 1. - p.y);
  gl_Position = vec4(p * 2. - 1., 0., 1.);
}`

const fragment = `#version 300 es
precision highp float;
uniform sampler2D artwork;
uniform vec2 motion;
in vec2 uv;
out vec4 color;
void main() {
  float time = motion.x;
  vec2 edge = 4. * uv * (1. - uv);
  vec2 flow = vec2(
    sin(6.6 * uv.y + time) + .46 * cos(4. * uv.x + 3.2 * uv.y - .73 * time),
    cos(6.2 * uv.x - .83 * time) + .54 * sin(5. * uv.y - 3. * uv.x + .61 * time)
  );
  vec2 offset = vec2(.032, .054) * flow * edge.x * edge.y;
  color = texture(artwork, uv + offset * smoothstep(0., .9, motion.y));
}`

function createRenderer(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' })
  if (!gl) return
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
  gl.useProgram(program)
  const motion = gl.getUniformLocation(program, 'motion')
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  // Filter the fine grain before downsampling so it stays stable in motion.
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
  gl.generateMipmap(gl.TEXTURE_2D)
  if (gl.getError() !== gl.NO_ERROR) return
  return {
    draw(seconds: number, phase: number) {
      gl.uniform2f(motion, (seconds + phase) * .63, seconds)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.deleteTexture(texture)
      gl.deleteProgram(program)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}

/** Enhance the existing print only while visible. CSS owns the crop, colours
 * and static fallback, including when WebGL or the full image is unavailable. */
export function usePlanFlow(ref: RefObject<HTMLElement | null>, variant: string) {
  useEffect(() => {
    const card = ref.current
    if (!card?.closest('.public-shell')) return
    return mountPlanFlow(card, variant)
  }, [ref, variant])
}

function mountPlanFlow(card: HTMLElement, variant: string) {
  const [surface, button] = card.querySelectorAll<HTMLElement>('.plan-texture__master')
  if (!surface) return
  const mobile = window.matchMedia('(width <= 760px)')
  const touch = window.matchMedia('(hover: none), (pointer: coarse)')
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  const picture = surface.querySelector('img')
  const cta = button?.closest('.pricing-card__cta')
  const phase = variant === 'connecte' ? 4 : variant === 'immersif' ? 8 : 0
  let visible = false
  let active = false
  let failed = false
  let copyButton = false
  let frame = 0
  let elapsed = 0
  let lastFrame = 0
  let renderer: ReturnType<typeof createRenderer>
  let pending: HTMLImageElement | undefined
  let canvas: HTMLCanvasElement | undefined
  let copy: CanvasRenderingContext2D | null = null

  function draw(now: number) {
    if (!active || !renderer || !canvas) return
    // Resume from the last rendered shape even after a long pause.
    elapsed += Math.min(50, Math.max(0, now - lastFrame)) / 1000
    lastFrame = now
    renderer.draw(elapsed, phase)
    // The title and CTA are two crops of the exact same frame.
    if (copyButton && button) {
      if (!copy) {
        const mirror = canvas.cloneNode() as HTMLCanvasElement
        copy = mirror.getContext('2d', { alpha: false })
        if (copy) button.append(mirror)
      }
      copy?.drawImage(canvas, 0, 0)
    }
    frame = requestAnimationFrame(draw)
  }

  function dispose() {
    cancelAnimationFrame(frame)
    elapsed = 0
    pending = undefined
    copy?.canvas.remove()
    copy = null
    canvas?.removeEventListener('webglcontextlost', fallback)
    canvas?.remove()
    canvas = undefined
    renderer?.dispose()
    renderer = undefined
  }

  function fallback() {
    failed = true
    dispose()
  }

  function prepare() {
    const image = mobile.matches && picture ? picture : new Image()
    if (image === picture) {
      if (!image.complete || image.naturalWidth <= 1) return
    } else {
      image.src = desktopPlanMasterImage
    }
    pending = image
    const source = image.currentSrc || image.src
    void image.decode().then(() => {
      if (pending !== image || image.currentSrc !== source) return
      pending = undefined
      if (!active) return
      canvas = document.createElement('canvas')
      canvas.width = Math.min(button ? 900 : 1200, image.naturalWidth)
      canvas.height = Math.round(canvas.width * image.naturalHeight / image.naturalWidth)
      renderer = createRenderer(canvas, image)
      if (!renderer) return fallback()
      canvas.addEventListener('webglcontextlost', fallback)
      surface.append(canvas)
      draw(performance.now())
    }).catch(() => { if (pending === image) pending = undefined })
  }

  function update() {
    const focus = card.matches(':focus-visible')
    copyButton = Boolean(cta && (focus || cta.matches(':hover, :active')))
    active = visible && !document.hidden && !failed && motion.matches &&
      (!button || mobile.matches || touch.matches || focus || card.matches(':hover, :active'))
    cancelAnimationFrame(frame)
    if (!motion.matches) return dispose()
    if (!active) return
    if (renderer) frame = requestAnimationFrame(draw)
    else if (!pending) prepare()
  }

  function changeImage() {
    dispose()
    update()
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  })
  observer.observe(surface)
  const listeners = new AbortController()
  const { signal } = listeners
  if (button) {
    for (const name of ['pointerenter', 'pointerleave', 'focusin', 'focusout'])
      card.addEventListener(name, update, { signal })
    cta?.addEventListener('pointerenter', update, { signal })
    cta?.addEventListener('pointerleave', update, { signal })
  }
  document.addEventListener('visibilitychange', update, { signal })
  motion.addEventListener('change', update, { signal })
  touch.addEventListener('change', update, { signal })
  mobile.addEventListener('change', changeImage, { signal })
  picture?.addEventListener('load', changeImage, { signal })
  return () => {
    observer.disconnect()
    listeners.abort()
    dispose()
  }
}
