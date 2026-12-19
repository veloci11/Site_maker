import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { switchKey, switchPosition } from '../../lib/studio-switch'
import knobIcon from '../../assets/studio/knob.webp?no-inline'
import toggleIcon from '../../assets/studio/toggle.webp?no-inline'

const dragThreshold = 4

type Grab = {
  id: number
  start: number
  width: number
  moved: boolean
}

export function StudioSwitch({ ready }: { ready: boolean }) {
  const [checked, setChecked] = useState(true)
  const [drag, setDrag] = useState<number | null>(null)
  const grip = useRef<Grab | null>(null)
  const dragged = useRef(false)

  const commit = (value: boolean) => {
    setDrag(null)
    setChecked(value)
  }

  const start = (event: PointerEvent<HTMLButtonElement>) => {
    if (!ready || !event.isPrimary || event.button !== 0 || grip.current) return
    const width = event.currentTarget.parentElement!.clientWidth
    event.currentTarget.setPointerCapture(event.pointerId)
    grip.current = { id: event.pointerId, start: event.clientX, width, moved: false }
    dragged.current = false
  }

  const move = (event: PointerEvent<HTMLButtonElement>) => {
    const grab = grip.current
    if (!grab || grab.id !== event.pointerId) return
    const dx = event.clientX - grab.start
    if (!grab.moved && Math.abs(dx) < dragThreshold) return
    grab.moved = true
    setDrag(switchPosition(checked, dx, grab.width))
  }

  const release = (event: PointerEvent<HTMLButtonElement>) => {
    const grab = grip.current
    if (!grab || grab.id !== event.pointerId) return
    grip.current = null
    const dx = event.clientX - grab.start
    if (!grab.moved && Math.abs(dx) < dragThreshold) return
    // A drag is followed by a synthetic click. Consume only that click,
    // leaving subsequent taps and keyboard activation to the native button.
    dragged.current = true
    const value = switchPosition(checked, dx, grab.width)
    commit(value >= .5)
  }

  const cancel = (event: PointerEvent<HTMLButtonElement>) => {
    if (grip.current?.id !== event.pointerId) return
    grip.current = null
    setDrag(null)
  }

  return (
    <div
      className="studio-mark__switch"
      data-dragging={drag === null ? undefined : ''}
      style={ready ? { '--switch': drag ?? Number(checked) } as CSSProperties : undefined}
    >
      <img className="studio-mark__track" src={toggleIcon} alt="" draggable={false} width="464" height="464" />
      <img className="studio-mark__knob" src={knobIcon} alt="" draggable={false} width="464" height="464" />
      <button
        type="button"
        role="switch"
        className="studio-mark__handle"
        aria-label="Interrupteur Pixelito"
        aria-checked={ready && checked}
        disabled={!ready}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={cancel}
        onLostPointerCapture={cancel}
        onClick={event => {
          if (!dragged.current || event.detail === 0) commit(!checked)
          dragged.current = false
        }}
        onKeyDown={event => {
          const value = switchKey(event.key)
          if (value === undefined) return
          event.preventDefault()
          commit(value)
        }}
      />
    </div>
  )
}
