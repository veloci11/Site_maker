import { preload } from 'react-dom'
import { isPublicOffer } from '../../shared/catalog'

const mobileViewport = '(width <= 760px)'
const desktopViewport = '(width > 760px)'
export const desktopPlanMasterImage = '/assets/textures/grain-plasma-master.webp'
export const mobilePlanMasterImage = '/assets/textures/grain-plasma-master-mobile.webp'

export function preloadPlanMasterImage(optimizedMobile = false) {
  preload(desktopPlanMasterImage, {
    as: 'image', type: 'image/webp', fetchPriority: 'high', media: optimizedMobile ? desktopViewport : undefined,
  })
  if (optimizedMobile) preload(mobilePlanMasterImage, {
    as: 'image', type: 'image/webp', fetchPriority: 'high', media: mobileViewport,
  })
}

/** Warm only the selected plan's images on intent; navigation never awaits them. */
export function preloadPlanImages(variant: string) {
  if (typeof window === 'undefined') return
  const optimizedMobile = isPublicOffer(variant)
  const continuation = variant === 'custom' || variant === 'immersif' ? '-top' : ''
  preloadPlanMasterImage(optimizedMobile)
  if (!optimizedMobile && variant !== 'evolution' && variant !== 'refonte') {
    preload(`/assets/textures/grain-plasma-vitrine-continuation${continuation}.webp`, {
      as: 'image', type: 'image/webp', fetchPriority: 'low',
    })
  }
  if (optimizedMobile) preload(`/assets/textures/grain-plasma-vitrine-continuation${continuation}-mobile.webp`, {
    as: 'image', type: 'image/webp', fetchPriority: 'low', media: mobileViewport,
  })
}
