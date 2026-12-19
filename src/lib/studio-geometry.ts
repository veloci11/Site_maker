// Coordinates are in the 228 × 217 symbol. Z runs away from the viewer.
// Each row holds the front face, the projected depth and the corner radius.
// The six outer vertices of the unlit pose follow the original SVG outline
// (left top, left bottom, front right, side right, back right, back left).
export const studioBlocks = [
  { box: [115, 25, 87, 28, 22, 1.65], outline: [[115, 28.5], [115, 53], [215.4, 53], [224, 44.6], [224, 3], [140.5, 3]] },
  { box: [3, 107, 184, 41, 38, 2.25], outline: [[3, 106.6], [3, 148], [187, 148], [225, 110.4], [225, 69], [41.2, 69]] },
  { box: [32, 186, 89, 27, 22, 1.65], outline: [[32, 189.5], [32, 213], [124.5, 213], [143, 194.4], [143, 164.5], [57.5, 164]] },
] as const

// Vertex layout: position, smooth normal, matching point on the flat mark,
// block index. Subdivide only the rounded edge strips, not the broad faces.
export function studioMesh() {
  const vertices: number[] = []
  const indices: number[] = []
  // Two parallel rows with identical normals span the unrounded face.
  const ring = [-1, -2/3, -1/3, 0, 0, 1/3, 2/3, 1]
  for (const [layer, { box, outline }] of studioBlocks.entries()) {
    const [left, top, width, height, depth, radius] = box
    const size = [width, height, depth * Math.SQRT2]
    for (let axis = 0; axis < 3; axis++) {
      for (const sign of [-1, 1]) {
        const start = vertices.length / 9
        const vertex = (i: number, j: number) => {
          const direction = [0, 0, 0]
          direction[axis] = sign
          direction[(axis + 1) % 3] = ring[i]
          direction[(axis + 2) % 3] = ring[j]
          const length = Math.hypot(...direction)
          const normal = direction.map(v => v / length)
          const side = [0, 0, 0]
          side[axis] = Number(sign > 0)
          side[(axis + 1) % 3] = Number(i >= ring.length / 2)
          side[(axis + 2) % 3] = Number(j >= ring.length / 2)
          const p = normal.map((n, k) => radius * (1 + n) + side[k] * (size[k] - 2 * radius))
          const [x, y, z] = side
          const index = [0, 5, 1, -1, -1, 4, 2, 3][4*x + 2*y + z]
          const flat = outline[index] ?? [left + width*x + depth*z, top + height*y - depth*z]
          vertices.push(left + p[0], top + p[1], p[2], ...normal, ...flat, layer)
        }
        for (let i = 0; i < ring.length; i++) {
          for (let j = 0; j < ring.length; j++) {
            vertex(i, j)
            if (!i || !j) continue
            const end = start + i * ring.length + j
            const prev = end - ring.length
            indices.push(prev - 1, end - 1, end, end, prev, prev - 1)
          }
        }
      }
    }
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) }
}
