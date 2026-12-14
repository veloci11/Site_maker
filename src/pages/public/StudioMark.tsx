import type { PointerEvent } from 'react'
import './studio-mark.css'

function tiltMark({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLDivElement>) {
  if (pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { left, top, width, height } = currentTarget.getBoundingClientRect()
  currentTarget.style.setProperty('--pitch', `${((clientY - top) / height - .5) * -16}deg`)
  currentTarget.style.setProperty('--yaw', `${((clientX - left) / width - .5) * 22}deg`)
}

export function StudioMark() {
  return (
    <div className="studio-mark" aria-hidden="true">
      <div className="home-hues" />
      <div className="studio-mark__stage" onPointerMove={tiltMark}>
        <svg className="studio-mark__orbit" viewBox="0 0 540 330" fill="none">
          <ellipse cx="270" cy="164" rx="248" ry="91" transform="rotate(-18 270 164)" stroke="currentColor" />
        </svg>
        <img className="studio-mark__code" src="/assets/studio/code.webp" alt="" width="326" height="326" />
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
          <img className="studio-mark__track" src="/assets/studio/toggle.webp" alt="" width="360" height="360" />
          <img className="studio-mark__knob" src="/assets/studio/knob.webp" alt="" width="360" height="360" />
        </div>
        <img className="studio-mark__arrow" src="/assets/studio/arrow.webp" alt="" width="330" height="330" />
        <img className="studio-mark__cursor" src="/assets/studio/cursor.webp" alt="" width="300" height="300" />
      </div>
    </div>
  )
}
