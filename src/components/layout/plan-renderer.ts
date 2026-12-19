import { planCrop } from '../../lib/plan-flow-geometry'
import pigments from '../../assets/plan-pigments.json'
import vertex from './plan-flow.vert?raw'
import fragment from './plan-flow.frag?raw'

let samples: Uint8Array<ArrayBuffer> | undefined

export function readPlanCrop(surface: HTMLElement) {
  const style = getComputedStyle(surface)
  const x = Number(style.getPropertyValue('--plasma-x'))
  const y = Number(style.getPropertyValue('--plasma-y'))
  const scaleX = Number(style.getPropertyValue('--card-scale-x'))
  const scaleY = Number(style.getPropertyValue('--card-scale-y'))
  return planCrop(x, y, scaleX, scaleY)
}

export function createPlanRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' })
  if (!gl) return
  const program = gl.createProgram()
  const texture = gl.createTexture()
  const dispose = () => {
    gl.deleteTexture(texture)
    gl.deleteProgram(program)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
  if (!program || !texture) return dispose()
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
  const windowCrop = gl.getUniformLocation(program, 'crop')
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
    canvas,
    resize(w: number, h: number) {
      if (canvas.width !== w) canvas.width = w
      if (canvas.height !== h) canvas.height = h
    },
    frame(crop: ReturnType<typeof planCrop>, cssWidth: number, w = canvas.width, h = canvas.height, top = 0) {
      gl.viewport(0, canvas.height - top - h, w, h)
      gl.uniform4f(windowCrop, ...crop)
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
