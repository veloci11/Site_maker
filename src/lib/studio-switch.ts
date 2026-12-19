/** The projected travel between knob centres is 36.4% of the full
 * transparent render. Keep the grab offset even when grabbed near an edge. */
export function switchPosition(checked: boolean, distance: number, width: number) {
  if (width <= 0) return Number(checked)
  return Math.max(0, Math.min(1, Number(checked) + distance / (width * .364)))
}

export function switchKey(key: string) {
  if (key === 'ArrowLeft' || key === 'Home') return false
  if (key === 'ArrowRight' || key === 'End') return true
}
