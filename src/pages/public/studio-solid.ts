import symbol from '../../assets/logo-pixelito-symbole.svg?raw'
import { studioMesh } from '../../lib/studio-geometry'
import vertex from './studio-solid.vert?raw'
import fragment from './studio-solid.frag?raw'

// Share the official stops with the flat mark instead of maintaining a
// second palette for the model. The shader works in the SVG's sRGB values.
const stops = Array.from(symbol.matchAll(/stop-color="#([0-9a-f]{6})"/gi), ([, hex]) =>
  [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)).flat()

export function mountStudioSolid(host: HTMLElement) {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!gl) return

  const program = gl.createProgram()
  const buffer = gl.createBuffer()
  const triangles = gl.createBuffer()
  const release = () => {
    if (gl.isContextLost()) return
    gl.deleteBuffer(triangles)
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
  if (!program || !buffer || !triangles || stops.length !== 15) return release()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return release()
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (import.meta.env.DEV) console.warn('Pixelito 3D', gl.getProgramInfoLog(program))
    return release()
  }
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  const angle = gl.getUniformLocation(program, 'angle')
  const relief = gl.getUniformLocation(program, 'relief')
  gl.uniform3fv(gl.getUniformLocation(program, 'stops[0]'), stops)
  const { vertices, indices } = studioMesh()
  const count = indices.length
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangles)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)
  let offset = 0
  for (const [index, size] of [3, 3, 2, 1].entries()) {
    gl.enableVertexAttribArray(index)
    gl.vertexAttribPointer(index, size, gl.FLOAT, false, 36, offset)
    offset += size * 4
  }
  if (gl.getError() !== gl.NO_ERROR) return release()

  let visible = false
  let reduced = false
  let destroyed = false
  let dirty = true
  let frame = 0
  let last = 0
  let time = 0
  let from = 0
  let target = 0
  let level = 0
  let change = 0
  let tx = 0, ty = 0
  let x = 0, y = 0

  const wake = () => {
    if (!destroyed && !frame && visible && !document.hidden && (target || level || canvas.parentNode))
      frame = requestAnimationFrame(paint)
  }

  const paint = (now: number) => {
    frame = 0
    if (!visible || document.hidden) return
    const elapsed = last ? Math.max(0, now - last) : 0
    const moving = level !== target || Math.abs(tx - x) + Math.abs(ty - y) > .005
    if (!dirty && last && elapsed < 1000 / (moving ? 60 : 30) - 1) return wake()
    last = now
    if (dirty) {
      // The visible mark never exceeds 331 CSS px. Keep a little extra
      // sampling detail on standard screens, and cap GPU memory on Retina.
      const pixels = Math.min(1024, Math.ceil(host.clientWidth * Math.max(1.5, window.devicePixelRatio)))
      if (!pixels) return
      if (canvas.width !== pixels) canvas.width = canvas.height = pixels
      gl.viewport(0, 0, pixels, pixels)
      dirty = false
    }
    const dt = Math.min(elapsed, 50)
    time += dt * .001
    const t = Math.min(1, Math.max(0, now - change) / 360)
    level = reduced || t === 1 ? target : from + (target - from) * (1 - (1 - t) ** 3)
    if (!level) {
      canvas.remove()
      last = 0
      return wake()
    }
    const follow = 1 - Math.exp(-dt / 145)
    x += (tx - x) * follow
    y += (ty - y) * follow
    const pitch = reduced ? 0 : .034 * Math.sin(time * .92) - .064 * y
    const yaw = reduced ? 0 : .044 * Math.sin(time * .72) + .084 * x
    gl.uniform2f(angle, pitch, yaw)
    gl.uniform1f(relief, level)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0)
    if (!canvas.parentNode) host.append(canvas)
    if (!reduced) wake()
  }

  const resize = () => { dirty = true; wake() }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', wake)
  const dispose = () => {
    if (destroyed) return
    destroyed = true
    cancelAnimationFrame(frame)
    observer.disconnect()
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', wake)
    canvas.removeEventListener('webglcontextlost', dispose)
    canvas.remove()
    release()
  }
  canvas.addEventListener('webglcontextlost', dispose)

  return {
    move(horizontal: number, vertical: number) {
      tx = horizontal
      ty = vertical
    },
    show(inView: boolean, still: boolean) {
      visible = inView
      reduced = still
      last = 0
      if (!visible) {
        cancelAnimationFrame(frame)
        frame = 0
      }
      wake()
    },
    set(value: number, immediate: boolean) {
      target = value
      if (immediate || reduced) {
        level = target
        last = 0
      }
      from = level
      change = performance.now()
      wake()
    },
    dispose,
  }
}
