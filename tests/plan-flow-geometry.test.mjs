import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { planCrop, planRaster, planStripCrop } from '../src/lib/plan-flow-geometry.ts'
import { planTime } from '../src/lib/plan-clock.ts'

test('opening a menu or adding duplicate badges does not speed up or reset the approved motion', () => {
  for (const [variant, initial] of [['vitrine', 1.6], ['connecte', 4.8], ['immersif', 2.8]]) {
    assert.equal(planTime(variant, 100, 0), initial)
    const first = planTime(variant, 116, 100)
    assert.equal(first, initial + 16 * .00043)
    const second = planTime(variant, 133, 100)
    assert.equal(second, first + 17 * .00043)
    for (let badge = 0; badge < 9; badge++) assert.equal(planTime(variant, 133, 116), second)
    assert.equal(planTime(variant, 122, 100), second)
    // Remount the selected plan after a long pause and a suspended frame.
    assert.equal(planTime(variant, 20_000, 0), second)
    assert.equal(planTime(variant, 21_000, 20_000), second + 64 * .00043)
  }
})

test('menu links, filters and badges show the centre of the plan without stretching it', () => {
  for (const crop of [planCrop(.04, .1, 1, 1), planCrop(.42, .75, -1, 1), planCrop(.92, .74, -1, -1)]) {
    for (const [width, height] of [[210, 44], [75, 42], [84, 26], [252, 78]]) {
      const [x, y, sx, sy] = planStripCrop(crop, width, height)
      assert.deepEqual([x, sx, sy], [crop[0], crop[2], crop[3]])
      assert.ok(Math.abs((y + height / width / 2) - (crop[1] + .5 / 1.45)) < 1e-8)
    }
  }
})

test('card, button and growing quote keep a width-based physical pixel grid', () => {
  assert.deepEqual(planRaster(397, 252, 2, false), { w: 794, h: 504 })
  assert.deepEqual(planRaster(235, 44, 2, false), { w: 470, h: 88 })
  assert.deepEqual(planRaster(350, 483, 3, true), { w: 1050, h: 1728 })
  assert.deepEqual(planRaster(350, 570, 3, true), planRaster(350, 483, 3, true))
  assert.equal(planRaster(350, 579, 3, true).w, 1050)
})

test('tall quotes, fractional zoom and very dense screens stay within the render budget', () => {
  for (const [width, height, density] of [[350, 1800, 3], [760, 1250, 4], [1440, 780, 3], [280, 2200, 4], [613, 472, 1.25]]) {
    const { w, h } = planRaster(width, height, density, true)
    assert.ok(w > 0 && h > 0 && w * h <= 4_000_000)
    assert.ok(w <= 4096 && h <= 4096)
    assert.ok(Math.abs(h - Math.ceil(height / 96) * 96 * w / width) <= 1)
  }
})

test('the three crops use the same positions and mirrors as the CSS fallback', () => {
  const styles = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8')
  for (const [name, x, y, sx, sy] of [
    ['vitrine', .04, .1, 1, 1], ['connecte', .42, .75, -1, 1], ['immersif', .92, .74, -1, -1],
  ]) {
    const rule = styles.split('.pricing-card--' + name + ' {')[1].split('}')[0]
    const variable = (key, fallback) => Number(rule.split('--' + key + ':')[1]?.split(';')[0] ?? fallback)
    const [left, top, flipX, flipY] = planCrop(variable('plasma-x'), variable('plasma-y'),
      variable('card-scale-x', 1), variable('card-scale-y', 1))
    assert.ok(Math.abs(left - .55 * ((1 - sx) / 2 + x * sx)) < 1e-8, name)
    assert.ok(Math.abs(top - (1.55 * 2 / 3 - 1 / 1.45) * ((1 - sy) / 2 + y * sy)) < 1e-8, name)
    assert.equal(flipX, sx)
    assert.equal(flipY, sy)
  }
})

test('one continuous palette covers the top, main print and two lower sections', () => {
  const { columns, rgb } = JSON.parse(readFileSync(new URL('../src/assets/plan-pigments.json', import.meta.url), 'utf8'))
  const samples = Buffer.from(rgb, 'base64')
  assert.equal(samples.length, columns * (columns / 1.5) * 4 * 3)
  assert.equal((columns * 3) % 4, 0)
  assert.ok(samples.length < 16 * 1024)
})
