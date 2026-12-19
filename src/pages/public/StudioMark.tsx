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

    // On short screens the scene starts below the text. Wait for the switch
    // and cursor to be on screen together before playing their single click.
    const hero = mark.closest('.home-hero')
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) {
          mark.toggleAttribute('data-paused', !entry.isIntersecting)
          continue
        }
        const shortViewport = entry.boundingClientRect.height > (entry.rootBounds?.height ?? Infinity)
        if (entry.isIntersecting && (entry.intersectionRatio >= .62 || shortViewport))
          stage.removeAttribute('data-waiting')
        stage.toggleAttribute('data-paused', !entry.isIntersecting)
      }
    }, { threshold: [0, .62] })
    observer.observe(stage)
    if (hero) observer.observe(hero)

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (any-pointer: fine)')
    // Sample the pointer once per paint. One set of coordinates drives both the
    // solid logo and the foreground/background objects at different depths.
    let frame = 0
    let x = 0
    let y = 0
    const project = () => {
      frame = 0
      const { clientWidth, clientHeight } = stage
      if (!clientWidth || !clientHeight) return
      stage.style.setProperty('--look-x', String(x / clientWidth * 2 - 1))
      stage.style.setProperty('--look-y', String(y / clientHeight * 2 - 1))
    }
    const tilt = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !motion.matches) return
      x = event.offsetX
      y = event.offsetY
      if (!frame) frame = requestAnimationFrame(project)
    }
    const reset = () => {
      cancelAnimationFrame(frame)
      frame = 0
      stage.style.removeProperty('--look-x')
      stage.style.removeProperty('--look-y')
    }
    stage.addEventListener('pointermove', tilt)
    stage.addEventListener('pointerleave', reset)
    motion.addEventListener('change', reset)
    return () => {
      observer.disconnect()
      reset()
      stage.removeEventListener('pointermove', tilt)
      stage.removeEventListener('pointerleave', reset)
      motion.removeEventListener('change', reset)
    }
  }, [])

  return (
    <div className="studio-mark" aria-hidden="true">
      <div className="home-hues" />
      <div className="studio-mark__stage" ref={stageRef} data-waiting="">
        <svg className="studio-mark__orbit" viewBox="0 0 540 330" fill="none">
          <g transform="rotate(-18 270 164)">
            <ellipse cx="270" cy="164" rx="248" ry="91" stroke="currentColor" strokeOpacity=".17" />
            <ellipse className="studio-mark__pulse" cx="270" cy="164" rx="248" ry="91" pathLength="100"
              stroke="white" strokeWidth="2" strokeLinecap="round" strokeDasharray="15 85" />
          </g>
        </svg>
        <img className="studio-mark__code" src={codeIcon} alt="" width="464" height="464" />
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
          <img className="studio-mark__track" src={toggleIcon} alt="" width="464" height="464" />
          <img className="studio-mark__knob" src={knobIcon} alt="" width="464" height="464" />
        </div>
        <img className="studio-mark__arrow" src={arrowIcon} alt="" width="420" height="420" />
        <img className="studio-mark__cursor" src={cursorIcon} alt="" width="448" height="448" />
      </div>
    </div>
  )
}
