import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { offers, publicOffers, type OfferId } from '../../../shared/catalog'
import { existingSiteOffers } from '../../content/existing-site'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import './project.css'
import { PlanFeatures } from './PlanFeatures'
import { PlanTexture } from './PlanTexture'
import { PlanInk } from './PlanInk'
import { usePlanFlow } from './plan-flow'
import { MotionLink as Link, canAnimatePlanNavigation, usePlanTransition } from './plan-transition'

type Plan = (typeof offers)[number] | (typeof existingSiteOffers)[number]

type SelectedPlanCardProps = {
  plan: Plan
  children: ReactNode
  disabled?: boolean
  optimizedMobile?: boolean
  onOfferChange?: (offerId: OfferId) => void
}

export function SelectedPlanCard({
  plan,
  children,
  disabled = false,
  optimizedMobile = false,
  onOfferChange,
}: SelectedPlanCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const changeButtonRef = useRef<HTMLButtonElement>(null)
  const variant = 'variant' in plan ? plan.variant : plan.id
  usePlanFlow(cardRef, variant)
  const href = 'slug' in plan ? `/forfaits/${plan.slug}` : plan.href
  const surfaceTransition = usePlanTransition(variant, href)
  const contentTransition = usePlanTransition(variant, href, 'content')
  const headingTransition = usePlanTransition(variant, href, 'heading')

  useLayoutEffect(() => {
    const card = cardRef.current
    const column = card?.closest<HTMLElement>('.configurator-card-column')
    if (!card || !column) return
    // A tall card follows the page until its bottom fits the viewport. Keep
    // every option accessible without creating a second scrolling region.
    const measure = () => column.style.setProperty('--selected-plan-height', `${Math.ceil(card.getBoundingClientRect().height)}px`)
    const observer = new ResizeObserver(measure)
    // The public configurator stacks its columns through 1199px (project.css).
    const sticky = window.matchMedia(column.closest('.public-shell') ? '(width > 1199px)' : '(width > 760px)')
    const update = () => {
      observer.disconnect()
      if (sticky.matches) {
        measure()
        observer.observe(card)
      } else {
        // The stacked card is in normal flow. Measuring and writing its height
        // during every selection frame only creates extra layout work.
        column.style.removeProperty('--selected-plan-height')
      }
    }
    update()
    sticky.addEventListener('change', update)
    return () => {
      observer.disconnect()
      sticky.removeEventListener('change', update)
      column.style.removeProperty('--selected-plan-height')
    }
  }, [])

  return (
    <div ref={cardRef} className={`selected-plan pricing-card--${variant}`}>
      <span className="selected-plan__surface" style={surfaceTransition} aria-hidden="true">
        <PlanTexture key={variant} variant={variant} extend={'slug' in plan} optimizedMobile={optimizedMobile} />
      </span>
      <div className="selected-plan__content" role="region" aria-label="Détails du forfait et fonctionnalités choisies">
        <div className="selected-plan__heading-frame">
          <div className="selected-plan__heading" style={headingTransition}>
            <span className="selected-plan__eyebrow">Votre forfait</span>
            {/* The native visual is decorative. Its live trigger stays outside
                the captured subtree so an early click still reaches Radix. */}
            <span className="selected-plan__change selected-plan__change-visual" aria-hidden="true">
              Changer <ChevronDown size={14} aria-hidden="true" />
            </span>
          </div>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <button ref={changeButtonRef} type="button" className="selected-plan__change" disabled={disabled}>
                Changer <ChevronDown size={14} aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="public-offers-menu selected-plan-menu"
              aria-label="Changer de forfait"
              onInteractOutside={(event) => {
                const target = event.detail.originalEvent.target
                // The trigger handles its own toggle. A departing menu stays
                // mounted for its exit and must not dismiss a rapid reopening.
                if (target instanceof Node && changeButtonRef.current?.contains(target)) event.preventDefault()
              }}
            >
              {publicOffers.map((item) => {
                const className = `public-offer-link pricing-card--${item.variant}`
                const current = item.id === plan.id ? 'page' : undefined
                const label = (
                  <>
                    <PlanInk variant={item.variant} />
                    {item.title}
                    {current ? <Check size={16} aria-hidden="true" /> : null}
                  </>
                )

                return onOfferChange ? (
                  <DropdownMenuItem
                    key={item.id}
                    className={className}
                    aria-current={current}
                    onSelect={() => onOfferChange(item.id)}
                  >
                    {label}
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem key={item.id} asChild className={className}>
                    <Link to={`/forfaits/${item.slug}`} viewTransition={canAnimatePlanNavigation()} aria-current={current}>
                      {label}
                    </Link>
                  </DropdownMenuItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="selected-plan__copy" style={contentTransition}>
          <h1>{plan.title}</h1>
          <PlanFeatures
            className="selected-plan__features"
            features={plan.features}
          />
          <div className="selected-plan__bottom">{children}</div>
        </div>
      </div>
    </div>
  )
}
