import { useEffect, useRef, useState, type CSSProperties } from 'react'
import arrowIcon from '../../assets/studio/arrow.webp?no-inline'
import codeIcon from '../../assets/studio/code.webp?no-inline'
import cursorIcon from '../../assets/studio/cursor.webp?no-inline'
import { StudioSwitch } from './StudioSwitch'
import './studio-mark.css'

type Solid = ReturnType<typeof import('./studio-solid').mountStudioSolid>

export function StudioMark() {
  const stageRef = useRef<HTMLDivElement>(null)
  const model = useRef<Solid>(undefined)
  const [intro, setIntro] = useState<'arriving' | 'clicking' | 'done'>('arriving')
  const [checked, setChecked] = useState(true)
  const [drag, setDrag] = useState<number | null>(null)
  const level = drag ?? Number(checked)
  const depth = intro === 'arriving' ? 0 : level
  const dragging = drag !== null
  const ready = intro === 'done'
  const currentDepth = useRef(depth)

  useEffect(() => {
    currentDepth.current = depth
    model.current?.set(depth, dragging)
  }, [depth, dragging])

  useEffect(() => {
    const stage = stageRef.current
    const mark = stage?.parentElement
    const symbol = stage?.querySelector<HTMLElement>('.studio-mark__symbol')
    const cursor = stage?.querySelector<HTMLElement>('.studio-mark__cursor')
    if (!stage || !mark || !symbol || !cursor) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let active = true
    let requested = false
    let visible = false
    const loadModel = async () => {
      requested = true
      // The SVG and CSS faces work on their own if the chunk is unavailable.
      const module = await import('./studio-solid').catch(() => undefined)
      if (!active || !module) return
      const solid = module.mountStudioSolid(symbol)
      model.current = solid
      solid?.show(visible, reduced.matches)
      // On a slow connection the CSS faces may already be visible. Join
      // their current pose without replaying the initial lift.
      solid?.set(currentDepth.current, true)
    }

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
        visible = entry.isIntersecting
        stage.toggleAttribute('data-paused', !visible)
        if (visible && !requested) void loadModel()
        model.current?.show(visible, reduced.matches)
      }
    }, { threshold: [0, .62] })
    observer.observe(stage)
    if (hero) observer.observe(hero)

    const skip = () => {
      // Animation blockers can suppress animationend independently of the OS.
      if (reduced.matches || !getComputedStyle(cursor).animationName.includes('studio-click')) {
        stage.setAttribute('data-skip', '')
        setIntro('done')
      }
      model.current?.show(visible, reduced.matches)
    }
    skip()
    reduced.addEventListener('change', skip)

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (any-pointer: fine)')
    // Sample the pointer once per paint. One set of coordinates drives both the
    // solid logo and the foreground/background objects at different depths.
    let frame = 0
    let x = 0
    let y = 0
    const project = () => {
      frame = 0
      const box = stage.getBoundingClientRect()
      if (!box.width || !box.height) return
      const horizontal = Math.max(-1, Math.min(1, (x - box.left) / box.width * 2 - 1))
      const vertical = Math.max(-1, Math.min(1, (y - box.top) / box.height * 2 - 1))
      stage.style.setProperty('--look-x', String(horizontal))
      stage.style.setProperty('--look-y', String(vertical))
      model.current?.move(horizontal, vertical)
    }
    const tilt = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !motion.matches) return
      if (event.target !== stage) return
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(project)
    }
    const reset = () => {
      cancelAnimationFrame(frame)
      frame = 0
      stage.style.removeProperty('--look-x')
      stage.style.removeProperty('--look-y')
      model.current?.move(0, 0)
    }
    stage.addEventListener('pointermove', tilt)
    stage.addEventListener('pointerleave', reset)
    motion.addEventListener('change', reset)
    return () => {
      active = false
      model.current?.dispose()
      model.current = undefined
      observer.disconnect()
      reduced.removeEventListener('change', skip)
      reset()
      stage.removeEventListener('pointermove', tilt)
      stage.removeEventListener('pointerleave', reset)
      motion.removeEventListener('change', reset)
    }
  }, [])

  return (
    <div className="studio-mark">
      <div className="home-hues" />
      <div
        className="studio-mark__stage"
        ref={stageRef}
        data-waiting=""
        data-intro={ready ? undefined : ''}
        data-dragging={dragging ? '' : undefined}
        style={{ '--switch': level, '--relief': depth } as CSSProperties}
      >
        <svg className="studio-mark__orbit" aria-hidden="true" viewBox="0 0 540 330" fill="none">
          <g transform="rotate(-18 270 164)">
            <ellipse cx="270" cy="164" rx="248" ry="91" stroke="currentColor" strokeOpacity=".17" />
            <ellipse className="studio-mark__pulse" cx="270" cy="164" rx="248" ry="91" pathLength="100"
              stroke="white" strokeWidth="2" strokeLinecap="round" strokeDasharray="15 85" />
          </g>
        </svg>
        <img className="studio-mark__code" src={codeIcon} alt="" width="464" height="464" />
        <div className="studio-mark__symbol" aria-hidden="true">
          <div className="studio-mark__flat">
            <span className="studio-mark__strip studio-mark__strip--top" />
            <span className="studio-mark__strip studio-mark__strip--middle" />
            <span className="studio-mark__strip studio-mark__strip--bottom" />
          </div>
          <div className="studio-mark__view">
            <div className="studio-mark__blocks">
              <span className="studio-mark__block studio-mark__block--top" />
              <span className="studio-mark__block studio-mark__block--middle" />
              <span className="studio-mark__block studio-mark__block--bottom" />
            </div>
          </div>
        </div>
        <StudioSwitch
          ready={ready}
          checked={checked && intro !== 'arriving'}
          onStart={() => setIntro(previous => previous === 'arriving' ? 'clicking' : previous)}
          onMove={setDrag}
          onChange={value => {
            setDrag(null)
            setChecked(value)
          }}
        />
        <img className="studio-mark__arrow" src={arrowIcon} alt="" width="420" height="420" />
        <img
          className="studio-mark__cursor" src={cursorIcon} alt="" width="448" height="448"
          onAnimationEnd={event => { if (event.animationName === 'studio-click') setIntro('done') }}
        />
      </div>
    </div>
  )
}
