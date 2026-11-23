import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { publicOffers, publicPageCounts, type Pricing, type PublicOfferId } from '../../../shared/catalog'
import { MotionLink as Link, canAnimatePlanNavigation, usePlanTransition } from '../../components/layout/plan-transition'
import { configureHref, startingPrice } from './pricing'
import { preloadPlanImages } from '../../lib/plan-images'
import { PlanTexture } from '../../components/layout/PlanTexture'

type ComparisonStatus = 'included' | 'absent' | (typeof publicPageCounts)[keyof typeof publicPageCounts]
type ComparisonRow = { title: string; values: readonly ComparisonStatus[]; hint: string }
const comparisonCheckStops = {
  vitrine: ['#104dc3', '#673b79', '#ca3c2b'],
  connecte: ['#e65592', '#843b87', '#137b73'],
  immersif: ['#e94606', '#a53963', '#3554da'],
} as const satisfies Record<PublicOfferId, readonly [string, string, string]>

const comparisonSections: readonly { title: string; rows: readonly ComparisonRow[] }[] = [
  {
    title: 'Inclus dès Vitrine',
    rows: [
      { title: 'Nombre de pages', values: publicOffers.map((offer) => publicPageCounts[offer.id]), hint: 'Pour Premium / 3D, le nombre de pages est défini selon les contenus, les animations et la 3D du projet.' },
      { title: 'Mobile, tablette et ordinateur', values: ['included', 'included', 'included'], hint: 'La mise en page, les textes et les interactions s’adaptent à la taille de l’écran du visiteur.' },
      { title: 'Formulaire de contact', values: ['included', 'included', 'included'], hint: 'Vos visiteurs peuvent vous envoyer une demande directement depuis votre site.' },
      { title: 'Bases du référencement technique', values: ['included', 'included', 'included'], hint: 'Des réglages techniques de base pour aider les moteurs de recherche à lire et comprendre vos pages.' },
      { title: 'Mise en ligne', values: ['included', 'included', 'included'], hint: 'Installation et publication du site sur l’hébergement retenu, une fois le projet validé.' },
    ],
  },
  {
    title: 'Inclus dès Business',
    rows: [
      { title: 'CMS pour gérer vos textes et images', values: ['absent', 'included', 'included'], hint: 'Un espace de gestion pour mettre à jour les contenus des pages de votre forfait.' },
      { title: 'Mise en place d’une adresse e-mail professionnelle', values: ['absent', 'included', 'included'], hint: 'Une boîte e-mail sur votre domaine, reliée au formulaire de votre site. L’abonnement éventuel à la messagerie reste séparé.' },
      { title: 'Bases du référencement local', values: ['absent', 'included', 'included'], hint: 'Les informations de votre activité et de votre zone géographique sont prises en compte pour les recherches locales.' },
      { title: 'Statistiques de visites', values: ['absent', 'included', 'included'], hint: 'Suivez vos visites et une action utile, comme l’envoi du formulaire, avec Google Analytics 4 ou un outil adapté à votre site.' },
    ],
  },
  {
    title: 'Les plus de Premium / 3D',
    rows: [
      { title: 'Reprise de vos anciens contenus', values: ['absent', 'absent', 'included'], hint: 'Nous choisissons avec vous les textes, images et pages de votre ancien site à intégrer au nouveau.' },
      { title: 'Animations avancées et interactions', values: ['absent', 'absent', 'included'], hint: 'Des éléments qui s’animent au défilement ou réagissent aux actions du visiteur, selon les besoins de votre présentation.' },
      { title: 'Intégration d’un élément 3D interactif', values: ['absent', 'absent', 'included'], hint: 'Intégration d’un modèle 3D fourni avec des interactions adaptées. La création du modèle et les éléments supplémentaires sont chiffrés séparément.' },
      { title: 'Optimisation des performances renforcée', values: ['absent', 'absent', 'included'], hint: 'Un travail approfondi sur le chargement et la fluidité du site, notamment en présence d’animations ou de 3D.' },
      { title: 'Accompagnement renforcé', values: ['absent', 'absent', 'included'], hint: 'Un suivi plus poussé pour préciser les choix visuels, les fonctions et les ajustements de votre projet.' },
      { title: 'Étude des demandes sur mesure', values: ['absent', 'absent', 'included'], hint: 'Vos besoins spécifiques sont étudiés pour définir les solutions possibles et leur prix avant le démarrage.' },
    ],
  },
]

function ComparisonCell({ status, checkGradientId }: { status: ComparisonStatus; checkGradientId: string }) {
  if (status === 'included')
    return (
      <span className="comparison-included">
        <Check size={19} strokeWidth={2.5} stroke={`url(#${checkGradientId}) currentColor`} aria-hidden="true" />
        <span className="public-sr-only">Compris dans le forfait</span>
      </span>
    )
  if (status === 'absent')
    return (
      <span className="comparison-absent">
        <span aria-hidden="true">—</span>
        <span className="public-sr-only">Non compris dans le forfait</span>
      </span>
    )
  return <span className="comparison-status">{status}</span>
}

function ComparisonReveal({ children, collapsed }: { children: ReactNode; collapsed: boolean }) {
  return (
    <div className="comparison-detail-reveal" aria-hidden={collapsed}>
      <div className="comparison-detail-reveal__inner">{children}</div>
    </div>
  )
}

function ComparisonConfigureButton({ offer, price }: { offer: (typeof publicOffers)[number]; price: string }) {
  const href = configureHref(offer.id)
  const surface = usePlanTransition(offer.variant, href, 'surface', 'comparison')
  const label = usePlanTransition(offer.variant, href, 'thumbnail', 'comparison')
  const prepare = () => {
    preloadPlanImages(offer.variant)
    void import('../configurator/index').catch(() => {})
  }
  return (
    <Link
      className={`plan-cta comparison-cta pricing-card--${offer.variant}`}
      to={href}
      viewTransition={canAnimatePlanNavigation()}
      aria-label={`Configurer le forfait ${offer.title}, ${price}`}
      onPointerEnter={prepare}
      onFocus={(event) => {
        prepare()
        const link = event.currentTarget
        if (!link.matches(':focus-visible')) return
        link.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
      }}
    >
      <span className="comparison-cta__surface" style={surface} aria-hidden="true">
        <PlanTexture preview extend={false} className="comparison-cta__texture" />
      </span>
      <span className="comparison-cta__label" style={label}>Configurer</span>
    </Link>
  )
}

export function OfferComparison({ pricing, id }: { pricing: Pricing; id: string }) {
  const [details, setDetails] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const mobileFrameRef = useRef<HTMLDivElement>(null)
  const checkGradientId = (offerId: PublicOfferId) => `${id}-check-gradient-${offerId}`

  useLayoutEffect(() => {
    const frame = mobileFrameRef.current
    const table = frame?.querySelector('table')
    const heading = table?.querySelector('thead')
    const navigation = document.querySelector('.public-header-wrap')
    if (!frame || !table || !heading || !navigation) return
    const sections = Array.from(table.querySelectorAll('tbody'))
    const phone = window.matchMedia('(max-width: 760px)')
    const nativeClipping = CSS.supports('animation-timeline: view(block 1px 0px)') && CSS.supports('animation-range: exit-crossing')
    // Native scroll timelines clip only rows that have crossed the sticky
    // heading. Older browsers use a mobile-only, frame-coalesced fallback.
    let headingHeight = -1
    let tableHeight = -1
    let headingClip = ''
    let animationFrame: number | undefined
    const update = () => {
      animationFrame = undefined
      if (!phone.matches) return
      // Group all geometry reads before setting sizes or clipping variables.
      const headingBounds = heading.getBoundingClientRect()
      const tableBounds = table.getBoundingClientRect()
      const navigationBottom = nativeClipping ? 0 : navigation.getBoundingClientRect().bottom
      const sectionClips = nativeClipping ? [] : sections.map((section) =>
        Math.max(0, Math.ceil(headingBounds.bottom - section.getBoundingClientRect().top)))
      if (headingHeight !== headingBounds.height) {
        headingHeight = headingBounds.height
        frame.style.setProperty('--comparison-mobile-heading-height', `${headingHeight}px`)
      }
      if (tableHeight !== tableBounds.height) {
        tableHeight = tableBounds.height
        frame.style.setProperty('--comparison-mobile-table-height', `${tableHeight}px`)
      }
      if (nativeClipping) return
      const overlap = Math.max(0, navigationBottom + headingHeight - tableBounds.bottom)
      const nextClip = overlap > 0 ? `inset(${overlap}px -1px -1px)` : 'none'
      if (headingClip !== nextClip) {
        headingClip = nextClip
        heading.style.setProperty('--comparison-mobile-heading-clip', headingClip)
      }
      sections.forEach((section, index) => section.style.setProperty('--comparison-mobile-rows-clip-top', `${sectionClips[index]}px`))
    }
    const scheduleUpdate = () => {
      if (animationFrame === undefined) animationFrame = window.requestAnimationFrame(update)
    }
    const updateViewport = () => {
      window.removeEventListener('scroll', scheduleUpdate)
      if (!nativeClipping && phone.matches) window.addEventListener('scroll', scheduleUpdate, { passive: true })
      if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame)
      update()
    }
    updateViewport()
    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(table)
    observer.observe(heading)
    observer.observe(navigation)
    window.addEventListener('resize', scheduleUpdate)
    phone.addEventListener('change', updateViewport)
    return () => {
      observer.disconnect()
      if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      phone.removeEventListener('change', updateViewport)
      frame.style.removeProperty('--comparison-mobile-heading-height')
      frame.style.removeProperty('--comparison-mobile-table-height')
      heading.style.removeProperty('--comparison-mobile-heading-clip')
      sections.forEach((section) => section.style.removeProperty('--comparison-mobile-rows-clip-top'))
    }
  }, [])

  useLayoutEffect(() => {
    const scroller = scrollRef.current
    const navigation = document.querySelector('.public-header-wrap')
    const table = scroller?.querySelector('table')
    const heading = scroller?.querySelector('thead')
    if (!scroller || !navigation || !table || !heading) return
    const sections = Array.from(scroller.querySelectorAll('tbody'))
    const desktop = window.matchMedia('(width > 760px)')
    const nativeClipping = CSS.supports('animation-timeline: view(block 1px 0px)') && CSS.supports('animation-range: exit-crossing')
    let headingHeight = -1
    let tableHeight = -1
    let headingClip = ''

    const clipAtHeader = () => {
      // The phone comparison uses native sticky/scroll masking. Its page scroll
      // must not trigger desktop geometry reads or clipping writes.
      if (!desktop.matches) return
      const headingBounds = heading.getBoundingClientRect()
      const tableBounds = table.getBoundingClientRect()
      if (headingHeight !== headingBounds.height) {
        headingHeight = headingBounds.height
        scroller.style.setProperty('--comparison-heading-height', `${headingHeight}px`)
      }
      if (tableHeight !== tableBounds.height) {
        tableHeight = tableBounds.height
        scroller.style.setProperty('--comparison-table-height', `${tableHeight}px`)
      }
      if (nativeClipping) return

      const navigationBottom = navigation.getBoundingClientRect().bottom
      const overlap = Math.max(0, navigationBottom + headingHeight - tableBounds.bottom)
      const nextClip = overlap > 0 ? `inset(${overlap}px -1px -1px)` : 'none'
      if (headingClip !== nextClip) {
        headingClip = nextClip
        heading.style.setProperty('--comparison-heading-clip', headingClip)
      }
      const sectionClips = sections.map((section) =>
        Math.max(0, Math.ceil(headingBounds.bottom - section.getBoundingClientRect().top)))
      sections.forEach((section, index) => section.style.setProperty('--comparison-rows-clip-top', `${sectionClips[index]}px`))
    }

    const updateViewport = () => {
      window.removeEventListener('scroll', clipAtHeader)
      window.removeEventListener('animationend', clipAtHeader)
      if (!nativeClipping && desktop.matches) {
        window.addEventListener('scroll', clipAtHeader, { passive: true })
        window.addEventListener('animationend', clipAtHeader)
      }
      clipAtHeader()
    }

    updateViewport()
    const observer = new ResizeObserver(clipAtHeader)
    observer.observe(scroller)
    observer.observe(table)
    observer.observe(navigation)
    observer.observe(heading)
    window.addEventListener('resize', clipAtHeader)
    desktop.addEventListener('change', updateViewport)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', clipAtHeader)
      window.removeEventListener('resize', clipAtHeader)
      window.removeEventListener('animationend', clipAtHeader)
      desktop.removeEventListener('change', updateViewport)
      scroller.style.removeProperty('--comparison-heading-height')
      scroller.style.removeProperty('--comparison-table-height')
      heading.style.removeProperty('--comparison-heading-clip')
      sections.forEach((section) => section.style.removeProperty('--comparison-rows-clip-top'))
    }
  }, [])

  return (
    <div className="offer-comparison" data-details-open={details}>
      <svg className="public-sr-only" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          {publicOffers.map(({ id: offerId }) => {
            const [start, middle, end] = comparisonCheckStops[offerId]
            return (
              <linearGradient key={offerId} id={checkGradientId(offerId)} x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor={start} />
                <stop offset="50%" stopColor={middle} />
                <stop offset="100%" stopColor={end} />
              </linearGradient>
            )
          })}
        </defs>
      </svg>
      <div
        ref={scrollRef}
        className="comparison-scroll"
        tabIndex={0}
        role="region"
        aria-label="Comparatif des trois forfaits"
      >
        <table id={`${id}-table`} className="comparison-table">
          <caption className="public-sr-only">
            Comparer les fonctions comprises dans les trois forfaits de création de sites internet.
          </caption>
          <thead>
            <tr>
              <th scope="col">
                <span>Fonctions</span>
              </th>
              {publicOffers.map((offer) => (
                <th key={offer.id} scope="col">
                  <div className="comparison-offer">
                    <h3>{offer.title}</h3>
                    <p>{startingPrice(offer.id, pricing)}</p>
                    <ComparisonConfigureButton offer={offer} price={startingPrice(offer.id, pricing)} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          {comparisonSections.map((section) => (
            <tbody key={section.title} className="comparison-section" aria-label={section.title}>
              {section.rows.map((row, rowIndex) => (
                <tr key={row.title}>
                  <th scope="row">
                    {rowIndex === 0 ? <span className="comparison-section-label">{section.title}</span> : null}
                    {row.title}
                    <ComparisonReveal collapsed={!details}>
                      <span className="comparison-row-hint">{row.hint}</span>
                    </ComparisonReveal>
                  </th>
                  {publicOffers.map((offer, index) => (
                    <td key={offer.id}>
                      <ComparisonCell status={row.values[index]} checkGradientId={checkGradientId(offer.id)} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <div className="comparison-mobile">
        <p id={`${id}-mobile-instruction`} className="comparison-mobile__instruction">
          Les trois forfaits, critère par critère.
        </p>
        <div ref={mobileFrameRef} className="comparison-mobile__frame">
          <table id={`${id}-mobile-table`} className="comparison-mobile__table">
            <caption className="public-sr-only">
              Comparer les fonctions comprises dans les trois forfaits de création de sites internet.
            </caption>
            <thead>
              <tr>
                {publicOffers.map((offer) => (
                  <th key={offer.id} id={`${id}-mobile-offer-${offer.id}`} scope="col">
                    <div className="comparison-mobile__offer">
                      <h3>{offer.title}</h3>
                      <p>{startingPrice(offer.id, pricing)}</p>
                      <ComparisonConfigureButton offer={offer} price={startingPrice(offer.id, pricing)} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            {comparisonSections.flatMap((section, sectionIndex) => section.rows.map((row, rowIndex) => {
              const featureId = `${id}-mobile-feature-${sectionIndex}-${rowIndex}`
              return (
                <tbody key={row.title} aria-labelledby={featureId}>
                  <tr className="comparison-mobile__feature">
                    <th id={featureId} colSpan={publicOffers.length} scope="rowgroup">
                      {rowIndex === 0 ? <span className="comparison-section-label">{section.title}</span> : null}
                      {row.title}
                      <ComparisonReveal collapsed={!details}>
                        <span className="comparison-row-hint">{row.hint}</span>
                      </ComparisonReveal>
                    </th>
                  </tr>
                  <tr className="comparison-mobile__values">
                    {publicOffers.map((offer, position) => (
                      <td key={offer.id} headers={`${featureId} ${id}-mobile-offer-${offer.id}`}>
                        <ComparisonCell status={row.values[position]} checkGradientId={checkGradientId(offer.id)} />
                      </td>
                    ))}
                  </tr>
                </tbody>
              )
            }))}
          </table>
        </div>
      </div>
      <button
        type="button"
        className="comparison-details-toggle"
        aria-expanded={details}
        aria-controls={`${id}-table ${id}-mobile-table`}
        onClick={() => setDetails((open) => !open)}
      >
        {details ? 'Masquer les détails' : 'Afficher plus de détails'}
        <ChevronDown size={18} aria-hidden="true" />
      </button>
    </div>
  )
}

