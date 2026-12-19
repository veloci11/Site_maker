/** Camera offsets are in units of card width, as in plan-texture.css. A
 * mirrored surface is cropped from the opposite side of the same original. */
export function planCrop(x: number, y: number, scaleX: number, scaleY: number) {
  const horizontal = scaleX < 0 ? 1 - x : x
  const vertical = scaleY < 0 ? 1 - y : y
  return [.55 * horizontal, (1.55 / 1.5 - 1 / 1.45) * vertical, scaleX, scaleY] as const
}

/** Take the central horizontal strip of the card, without squashing the
 * pigments to match the aspect ratio of a menu item or a tiny badge. */
export function planStripCrop(crop: ReturnType<typeof planCrop>, width: number, height: number) {
  const [left, top, sx, sy] = crop
  return [left, top + Math.max(0, (1 / 1.45 - height / width) / 2), sx, sy] as const
}

/** Use the physical pixel grid. Only selected plans can grow vertically.
 * Reserve their next strip so adding an option doesn't reallocate every frame. */
export function planRaster(width: number, height: number, density: number, growing: boolean) {
  const rows = growing ? Math.ceil(height / 96) * 96 : height
  const maxPixels = 4_000_000
  const scale = Math.min(density, 4096 / rows, 4096 / width, Math.sqrt(maxPixels / (width * rows)))
  const w = Math.max(1, Math.floor(width * scale))
  const h = Math.min(Math.ceil(rows * w / width), 4096, Math.floor(maxPixels / w))
  return { w, h }
}
