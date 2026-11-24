import { useId } from 'react'
import { Check } from 'lucide-react'
import type { PublicOfferId } from '../../../shared/catalog'

const offerCheckStops = {
  vitrine: ['#104dc3', '#673b79', '#ca3c2b'],
  connecte: ['#e65592', '#843b87', '#137b73'],
  immersif: ['#df312f', '#c62539', '#9c2348'],
} as const satisfies Record<PublicOfferId, readonly [string, string, string]>

export function OfferCheckGradient({ id, offerId }: { id: string; offerId: PublicOfferId }) {
  const [start, middle, end] = offerCheckStops[offerId]
  return (
    <linearGradient id={id} x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stopColor={start} />
      <stop offset="50%" stopColor={middle} />
      <stop offset="100%" stopColor={end} />
    </linearGradient>
  )
}

export function PlanFeatures({ features, className, offerId }: {
  features: readonly string[]
  className: string
  offerId?: PublicOfferId
}) {
  const gradientId = `plan-features-${useId()}`
  return (
    <div className={className}>
      {offerId ? (
        <svg className="sr-only" width="0" height="0" aria-hidden="true" focusable="false">
          <defs><OfferCheckGradient id={gradientId} offerId={offerId} /></defs>
        </svg>
      ) : null}
      <ul className="plan-features__list" role="list">
        {features.map((feature) => (
          <li key={feature}>
            <Check
              className="plan-features__check"
              size={18}
              strokeWidth={2.25}
              stroke={offerId ? `url(#${gradientId}) currentColor` : 'currentColor'}
              aria-hidden="true"
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      {offerId ? <p className="plan-features__more">Et plus encore</p> : null}
    </div>
  )
}
