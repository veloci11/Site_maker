import { useEffect, useRef } from 'react'
import arrowIcon from '../../assets/studio/arrow.webp?no-inline'
import codeIcon from '../../assets/studio/code.webp?no-inline'
import cursorIcon from '../../assets/studio/cursor.webp?no-inline'
import knobIcon from '../../assets/studio/knob.webp?no-inline'
import toggleIcon from '../../assets/studio/toggle.webp?no-inline'
import './studio-mark.css'

export function StudioMark() {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    const mark = stage?.parentElement
    if (!stage || !mark) return

    // Keep the entire scene in sync, including the two larger background layers.
    const observer = new IntersectionObserver(([entry]) => {
      mark.toggleAttribute('data-paused', !entry.isIntersecting)
    }, { rootMargin: '400px 0px' })
    observer.observe(stage)

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    // Only the stage receives pointer events, so the offsets are local to it.
    const tilt = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !motion.matches) return
      const { clientWidth, clientHeight } = stage
      stage.style.setProperty('--pitch', `${(event.offsetY / clientHeight - .5) * -16}deg`)
      stage.style.setProperty('--yaw', `${(event.offsetX / clientWidth - .5) * 22}deg`)
    }
    stage.addEventListener('pointermove', tilt)
    return () => {
      observer.disconnect()
      stage.removeEventListener('pointermove', tilt)
    }
  }, [])

  return (
    <div className="studio-mark" aria-hidden="true">
      <div className="home-hues" />
      <div className="studio-mark__stage" ref={stageRef}>
        <svg className="studio-mark__orbit" viewBox="0 0 540 330" fill="none">
          <ellipse cx="270" cy="164" rx="248" ry="91" transform="rotate(-18 270 164)" stroke="currentColor" />
        </svg>
        <img className="studio-mark__code" src={codeIcon} alt="" width="326" height="326" />
        <div className="studio-mark__symbol">
          <div className="studio-mark__view">
            <div className="studio-mark__blocks">
              <span className="studio-mark__block studio-mark__block--top" />
              <span className="studio-mark__block studio-mark__block--middle" />
              <span className="studio-mark__block studio-mark__block--bottom" />
            </div>
          </div>
        </div>
        <div className="studio-mark__switch">
          <img className="studio-mark__track" src={toggleIcon} alt="" width="360" height="360" />
          <img className="studio-mark__knob" src={knobIcon} alt="" width="360" height="360" />
        </div>
        <img className="studio-mark__arrow" src={arrowIcon} alt="" width="330" height="330" />
        <img className="studio-mark__cursor" src={cursorIcon} alt="" width="300" height="300" />
      </div>
    </div>
  )
}
