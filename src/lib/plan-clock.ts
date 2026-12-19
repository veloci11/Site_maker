const clocks = new Map([
  ['vitrine', { phase: 1.6, last: 0 }],
  ['connecte', { phase: 4.8, last: 0 }],
  ['immersif', { phase: 2.8, last: 0 }],
])

/** Multiple badges or a menu and an open card can show the same offer.
 * Advance it only once per frame, and omit time spent off screen. */
export function planTime(variant: string, now: number, previous: number) {
  const clock = clocks.get(variant)
  if (!clock) return 0
  if (previous) clock.phase += Math.min(64, Math.max(0, now - Math.max(previous, clock.last))) * .00043
  clock.last = Math.max(now, clock.last)
  return clock.phase
}
