import { useEffect, useRef, useState } from 'react'
import { mobilePlanMasterImage, preloadPlanMasterImage } from '../../lib/plan-images'
import './plan-texture.css'

const mobileViewport = '(max-width: 760px)'
const mobileRetina = `${mobileViewport} and (min-resolution: 1.5dppx)`
// On desktop the CSS provides the artwork, so the picture needs no remote fallback.
const transparentPixel = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs='

function revealDecodedImage(image: HTMLImageElement | null) {
  if (!image?.complete || image.naturalWidth <= 1) return
  const source = image.currentSrc
  const reveal = () => {
    if (image.isConnected && image.currentSrc === source) image.dataset.textureReady = ''
  }
  void image.decode().then(reveal, () => {})
}

function MobilePlanImage({ src, retina }: { src: string; retina?: string }) {
  return (
    <picture className="plan-texture__mobile-image">
      {retina ? <source media={mobileRetina} srcSet={retina} /> : null}
      <source media={mobileViewport} srcSet={src} />
      <img
        ref={revealDecodedImage}
        onLoad={event => revealDecodedImage(event.currentTarget)}
        src={transparentPixel}
        loading="lazy"
        decoding="async"
        alt=""
      />
    </picture>
  )
}

/** A single image plane shared by thumbnails, comparison buttons and plans. */
export function PlanTexture({
  className = '', preview = false, extend = true, optimizedMobile = false, variant,
}: {
  className?: string; preview?: boolean; extend?: boolean; optimizedMobile?: boolean; variant?: string;
}) {
  const frame = useRef<HTMLSpanElement>(null)
  const continuation = useRef<HTMLSpanElement>(null)
  const [desktopSlices, setDesktopSlices] = useState(0)
  const deferContinuation = !preview && extend && optimizedMobile
  const showMobileImage = preview || optimizedMobile
  const shortContinuation = variant === 'immersif' || variant === 'custom' || variant === 'refonte'
  const extensionPath = `/assets/textures/grain-plasma-vitrine-continuation${shortContinuation ? '-top' : ''}`

  useEffect(() => {
    const surface = frame.current
    const extension = continuation.current
    if (!deferContinuation || !surface || !extension) return

    const desktop = window.matchMedia('(width > 760px)')
    const measure = () => {
      if (!desktop.matches) return
      // Warm the next slice just before a growing selection reveals it.
      const coveredHeight = surface.clientHeight + 32 - extension.offsetTop
      const slices = coveredHeight < 0 ? 0 : coveredHeight < extension.clientHeight / 2 ? 1 : 2
      setDesktopSlices(current => Math.max(current, slices))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(surface)
    observer.observe(extension)
    // On stacked layouts the summary scrolls away while options stay visible.
    const visibility = new IntersectionObserver(([entry]) => {
      surface.toggleAttribute('data-paused', !entry.isIntersecting)
    }, { rootMargin: '120px 0px' })
    visibility.observe(surface)
    desktop.addEventListener('change', measure)
    return () => {
      observer.disconnect()
      visibility.disconnect()
      desktop.removeEventListener('change', measure)
    }
  }, [deferContinuation])

  if (!preview) preloadPlanMasterImage(optimizedMobile)
  return (
    <span
      ref={frame}
      className={`plan-texture ${preview ? 'plan-texture--preview' : ''} ${optimizedMobile ? 'plan-texture--mobile-optimized' : ''} ${className}`}
      data-desktop-slices={deferContinuation ? desktopSlices : undefined}
      aria-hidden="true"
    >
      <span className="plan-texture__paint">
        <span className="plan-texture__master">
          {showMobileImage ? (
            <MobilePlanImage
              src={preview ? '/assets/textures/grain-plasma-card.webp' : mobilePlanMasterImage}
              retina={preview ? mobilePlanMasterImage : undefined}
            />
          ) : null}
        </span>
        {extend ? (
          <span ref={continuation} className="plan-texture__continuation">
            {showMobileImage ? (
              <MobilePlanImage
                src={`${extensionPath}${preview ? '-1x' : '-mobile'}.webp`}
                retina={preview ? `${extensionPath}-mobile.webp` : undefined}
              />
            ) : null}
          </span>
        ) : null}
      </span>
    </span>
  )
}
