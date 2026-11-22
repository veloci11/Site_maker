import { preloadPlanMasterImage } from '../../lib/plan-images'
import './plan-texture.css'

/** A single image plane shared by thumbnails, comparison buttons and plans. */
export function PlanTexture({ className = '', preview = false, extend = true, optimizedMobile = false }: { className?: string; preview?: boolean; extend?: boolean; optimizedMobile?: boolean }) {
  if (!preview) preloadPlanMasterImage(optimizedMobile)
  return (
    <span className={`plan-texture ${preview ? 'plan-texture--preview' : ''} ${optimizedMobile ? 'plan-texture--mobile-optimized' : ''} ${className}`} aria-hidden="true">
      <span className="plan-texture__paint">
        <span className="plan-texture__master" />
        {extend ? <span className="plan-texture__continuation" /> : null}
      </span>
    </span>
  )
}
