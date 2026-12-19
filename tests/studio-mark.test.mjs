import assert from 'node:assert/strict'
import test from 'node:test'
import { studioBlocks, studioMesh } from '../src/lib/studio-geometry.ts'
import { switchKey, switchPosition } from '../src/lib/studio-switch.ts'

test('the switch follows the initial grab in either direction and stops at both ends', () => {
  for (const width of [67, 84, 139]) {
    const travel = .364 * width
    for (const fraction of [0, .1, .5, .9, 1]) {
      const right = switchPosition(false, fraction * travel, width)
      const left = switchPosition(true, -fraction * travel, width)
      assert.ok(Math.abs(right - fraction) < 1e-6)
      assert.ok(Math.abs(left - (1 - fraction)) < 1e-6)
    }
    for (const on of [true, false]) {
      assert.equal(switchPosition(on, -width, width), 0)
      assert.equal(switchPosition(on, width, width), 1)
      assert.equal(switchPosition(on, 10, 0), Number(on))
    }
  }
})

test('directional keys select a state, leaving Tab, Enter and Space to the button', () => {
  for (const key of ['ArrowLeft', 'Home']) assert.equal(switchKey(key), false)
  for (const key of ['ArrowRight', 'End']) assert.equal(switchKey(key), true)
  for (const key of ['Tab', ' ', 'Enter', 'ArrowDown']) assert.equal(switchKey(key), undefined)
})

test('the three closed solids fold back onto the six original corners of each band', () => {
  const { vertices, indices } = studioMesh()
  const corners = studioBlocks.map(() => new Set())
  const edges = new Map()
  const points = []
  for (let i = 0; i < vertices.length; i += 9) {
    const [x, y, z, nx, ny, nz, flatX, flatY, layer] = vertices.subarray(i, i + 9)
    assert.ok(Math.abs(Math.hypot(nx, ny, nz) - 1) < 1e-6)
    const [left, top, width, height, depth] = studioBlocks[layer].box
    assert.ok(x >= left && x <= left + width && y >= top && y <= top + height)
    assert.ok(z >= 0 && z <= Math.SQRT2 * depth + 1e-5)
    corners[layer].add([flatX, flatY].map(n => n.toFixed(1)).join(','))
    points.push([layer, x, y, z].join(','))
  }
  assert.equal(studioBlocks.length, 3)
  for (const [layer, { outline }] of studioBlocks.entries()) {
    for (const point of outline) assert.ok(corners[layer].has(point.map(n => n.toFixed(1)).join(',')))
  }
  // The face grids share physical edges even when the vertex indices differ.
  // An edge with only one neighbouring triangle leaves a crack at oblique angles.
  for (let i = 0; i < indices.length; i += 3) {
    const triangle = indices.subarray(i, i + 3)
    for (let j = 0; j < 3; j++) {
      const edge = [points[triangle[j]], points[triangle[(j + 1) % 3]]]
      assert.ok(edge[0] && edge[1] && edge[0] !== edge[1])
      const key = edge.sort().join('/')
      edges.set(key, (edges.get(key) ?? 0) + 1)
    }
  }
  for (const [edge, neighbours] of edges) assert.equal(neighbours, 2, edge)
})
