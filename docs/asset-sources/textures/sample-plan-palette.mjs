// Run from the repository root with node docs/asset-sources/textures/sample-plan-palette.mjs.
// Measure only the average sRGB pigments, never the printed grain. The three
// parts form one continuous field in the original (unmirrored) coordinates.
import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const columns = 36
const cellSize = 1536 / columns
const palette = []
for (const part of ['vitrine-continuation-top', 'master', 'vitrine-continuation']) {
  const { data, info } = await sharp(`public/assets/textures/grain-plasma-${part}.webp`)
    .removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height, channels } = info
  if (width !== 1536 || height !== (part === 'vitrine-continuation' ? 2048 : 1024) || channels !== 3)
    throw Error(`Unexpected dimensions for ${part}`)
  for (let row = 0; row < Math.round(height / cellSize); row++) {
    const top = Math.round(row * cellSize)
    const bottom = Math.round((row + 1) * cellSize)
    for (let col = 0; col < columns; col++) {
      const left = Math.round(col * cellSize)
      const right = Math.round((col + 1) * cellSize)
      const sums = [0, 0, 0]
      for (let y = top; y < bottom; y++) {
        for (let x = left; x < right; x++) {
          const index = (y * width + x) * 3
          for (let c = 0; c < 3; c++) sums[c] += data[index + c]
        }
      }
      const area = (right - left) * (bottom - top)
      palette.push(...sums.map(sum => Math.round(sum / area)))
    }
  }
}

const field = { columns, rgb: Buffer.from(palette).toString('base64') }
await writeFile('src/assets/plan-pigments.json', JSON.stringify(field) + '\n')
