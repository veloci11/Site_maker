import { lazy, Suspense, useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, ShieldCheck } from 'lucide-react'
import {
  publicOffers,
  isPublicOffer,
  getOffer,
  getOptionDescription,
  examples,
  faqs,
  optionGroups,
  formatOptionPrice,
  normalizeConfiguration,
  isOptionIncluded,
  type OfferId,
} from '../../../shared/catalog'
import { getPublicOptions } from '../../../shared/offer-options'
import { PricingCard } from '../../components/layout/PricingCard'
import { PixelitoLoading } from '../../components/layout/PixelitoLogo'
import { MotionLink as Link, canAnimatePlanNavigation } from '../../components/layout/plan-transition'
import { Button } from '../../components/ui/button'
import { Reveal } from '../../components/layout/motion'
import { didRestorePlanScroll } from '../../lib/plan-return'
import { priceEstimateNote } from '../../content/configurator-copy'
import { homeAgencySaving, homeDescription } from '../../content/home-copy'
import { FaqList } from './FaqList'
import { OfferComparison } from './OfferComparison'
import { configureHref, startingPrice, usePricing } from './pricing'
import '../public.css'

const ProjectBriefForm = lazy(() =>
  import('../../components/inquiries/ProjectBriefForm').then((module) => ({
    default: module.ProjectBriefForm,
  })),
)

function Intro({
  title,
  description,
  eyebrow,
  action,
}: {
  title: string
  description?: string
  eyebrow?: string
  action?: ReactNode
}) {
  return (
    <section className={`container page-intro public-intro${action ? ' public-intro--split' : ''}`}>
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="page-heading">{title}</h1>
        {description ? <p className="page-subtitle">{description}</p> : null}
      </div>
      {action ? <div className="public-intro__action">{action}</div> : null}
    </section>
  )
}

export function HomePage() {
  const pricing = usePricing()
  const location = useLocation()
  const { hash } = location
  useEffect(() => {
    if (hash && !didRestorePlanScroll(location))
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, [hash])
  const homeFaqs = faqs.slice(0, 3)
  return (
    <>
      <section className="container home-hero" aria-labelledby="home-title">
        <Reveal className="home-hero__copy">
          <h1 id="home-title">
            Votre site internet.
            <br />
            Clé en main.
          </h1>
          <p className="home-hero__description">
            {homeDescription}
          </p>
          <p className="home-hero__saving">
            <strong>{homeAgencySaving.highlight}</strong>{' '}
            <span>{homeAgencySaving.comparison}</span>
          </p>
          <div className="home-hero__actions">
            <Button asChild size="lg">
              <Link to="#forfaits">
                Choisir mon forfait <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </Button>
            <Link className="text-link" to="#fonctionnement">
              Les étapes du projet
            </Link>
          </div>
          <p className="home-hero__reassurance">
            Un doute sur le forfait ? Nous vérifions votre choix avec vous avant de commencer.
          </p>
        </Reveal>
      </section>
      <section className="container home-offers" id="forfaits" aria-labelledby="home-offers-title">
        <Reveal className="home-section-heading">
          <h2 id="home-offers-title">Choisissez votre forfait.</h2>
          <Link className="text-link" to="#comparer">
            Comparer les forfaits <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
        <div className="pricing-grid">
          {publicOffers.map((offer, index) => (
            <Reveal key={offer.id} delay={index * 65}>
              <PricingCard
                slug={offer.slug}
                title={offer.title}
                price={startingPrice(offer.id, pricing)}
                features={offer.features}
                href={configureHref(offer.id)}
                variant={offer.variant}
                cta="Configurer"
                featured={offer.id === 'connecte'}
              />
            </Reveal>
          ))}
        </div>
        <p className="pricing-estimate-note">{priceEstimateNote}</p>
      </section>
      <section
        className="container home-method"
        id="fonctionnement"
        aria-labelledby="home-method-title"
      >
        <h2 id="home-method-title">Les étapes du projet</h2>
        <ol className="home-method__steps" role="list">
          {[
            [
              'Composez votre site',
              'Choisissez un forfait et ajoutez les fonctions dont vous avez besoin.',
            ],
            [
              'Décrivez votre projet',
              'Dites-nous en quelques lignes ce que vous attendez de votre site. Vos choix sont joints à la demande.',
            ],
            [
              'Validez les détails',
              'Un développeur vous contacte pour confirmer les prestations, le prix et le calendrier avant le démarrage.',
            ],
          ].map(([title, text], index) => (
            <li className="home-method__step" key={title}>
              <span className="home-method__number" aria-hidden="true">{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="container home-assurance" aria-label="Sécurité et protection des données">
        <div className="home-assurance__item">
          <ShieldCheck size={20} aria-hidden="true" />
          <div>
            <h2>Une revue de sécurité avant livraison.</h2>
            <p>Les accès, les formulaires et la protection des données sont contrôlés avant la mise en ligne.</p>
          </div>
        </div>
        <div className="home-assurance__item">
          <ShieldCheck size={20} aria-hidden="true" />
          <div>
            <h2>Un site conçu pour respecter le RGPD.</h2>
            <p>Formulaires, gestion du consentement et informations sur les données personnelles sont préparés selon les outils retenus.</p>
          </div>
        </div>
      </section>
      <section
        className="container home-comparison"
        id="comparer"
        aria-labelledby="home-comparison-title"
      >
        <Reveal className="section-heading">
          <h2 id="home-comparison-title">Comparer les forfaits</h2>
        </Reveal>
        <Reveal>
          <OfferComparison pricing={pricing} id="home-comparison" />
        </Reveal>
      </section>
      <section className="container home-faq" aria-labelledby="home-faq-title">
        <Reveal>
          <div className="section-heading">
            <h2 id="home-faq-title">Questions fréquentes</h2>
          </div>
          <FaqList items={homeFaqs} prefix="home" />
          <Link className="text-link home-faq__all" to="/faq" viewTransition={canAnimatePlanNavigation()}>
            Toutes les questions <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  )
}

export function OffersPage() {
  const pricing = usePricing()
  return (
    <>
      <Intro
        title="Comparer les forfaits"
        description="Comparez ce que comprend chaque forfait, puis personnalisez votre site."
        action={(
          <Link className="text-link" to="/options" viewTransition={canAnimatePlanNavigation()}>
            Voir les fonctionnalités <ArrowRight size={18} aria-hidden="true" />
          </Link>
        )}
      />
      <section className="container public-comparison" aria-label="Comparaison des forfaits">
        <OfferComparison pricing={pricing} id="forfaits-comparison" />
        <p className="pricing-estimate-note">{priceEstimateNote}</p>
      </section>
    </>
  )
}

function OptionRows({ offerId = 'vitrine' }: { offerId?: OfferId }) {
  const pricing = usePricing()
  const configuration = normalizeConfiguration({ offerId })
  return (
    <div className="public-option-list">
      {optionGroups.filter(group => getPublicOptions(offerId).some(option => option.group === group.id)).map((group) => (
        <section
          className="public-option-group"
          key={group.id}
          aria-labelledby={`options-${group.id}`}
        >
          <h2 id={`options-${group.id}`}>{group.title}</h2>
          {getPublicOptions(offerId)
            .filter((option) => option.group === group.id)
            .map((option) => {
              const included = isOptionIncluded(configuration, option.id)
              return (
                <div className="public-option" key={option.id}>
                  <div>
                    <h3>{option.title}</h3>
                    <p>{getOptionDescription(offerId, option)}</p>
                  </div>
                  <div className="public-option__action">
                    <span>
                      {included
                        ? 'Compris'
                        : formatOptionPrice(option.id, pricing)}
                    </span>
                    {included ? (
                      <Check size={22} aria-label="Compris dans le forfait" />
                    ) : (
                      <Button asChild variant="outline" size="sm">
                        <Link
                          aria-label={`Choisir ${option.title}`}
                          to={`${configureHref(offerId)}?option=${option.id}`}
                        >
                          Choisir <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              )
            })}
        </section>
      ))}
    </div>
  )
}

function MissingPage({ title = 'Cette page n’est pas disponible.' }: { title?: string }) {
  return (
    <section className="container page-section public-missing">
      <h1>{title}</h1>
      <p>Retrouvez les forfaits et les exemples pour continuer votre visite.</p>
      <Button asChild>
        <Link to="/forfaits">
          Voir les forfaits <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Button>
    </section>
  )
}

export function CustomProjectPage() {
  return <Navigate to={configureHref('immersif')} replace />
}

/** Kept only for older lazy imports; public routes now open the configurator directly. */
export function OfferDetailPage() {
  const { slug } = useParams()
  const offer = getOffer(slug)
  return offer ? <Navigate to={configureHref(offer.id)} replace /> : <MissingPage />
}

export function OptionsPage() {
  const [search, setSearch] = useSearchParams()
  const candidate = getOffer(search.get('forfait'))
  const offer = candidate && isPublicOffer(candidate.id) ? candidate : publicOffers[0]
  return (
    <>
      <Intro title="Fonctionnalités du site" description="À ajouter à votre forfait selon vos besoins." />
      <section className="container public-options-page">
        <div className="field">
          <label htmlFor="options-offer">Votre forfait</label>
          <select id="options-offer" className="input" value={offer.id} onChange={event => setSearch({ forfait: event.target.value })}>
            {publicOffers.map(item => <option value={item.id} key={item.id}>{item.title}</option>)}
          </select>
        </div>
        <OptionRows offerId={offer.id} />
        <p className="public-reference-note">
          La mise en production est comprise dans chaque forfait. Les offres d’hébergement et de suivi sont facultatives et mensuelles ; un seul abonnement est facturé à la fois.
        </p>
        <Button asChild>
          <Link to="/forfaits" viewTransition={canAnimatePlanNavigation()}>
            Choisir mon forfait <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </>
  )
}

const exampleFilters = [
  { id: 'all', label: 'Tous' },
  ...publicOffers.map(offer => ({ id: offer.id, label: offer.title })),
]

export function ExamplesPage() {
  const [search, setSearch] = useSearchParams()
  const filter = exampleFilters.find((item) => item.id === search.get('type'))?.id ?? 'all'
  const filtered = examples.filter((example) => filter === 'all' || example.offerId === filter)
  const results = useRef<HTMLDivElement>(null)
  const previousResults = useRef<{ bounds: DOMRect; cards: Map<HTMLElement, DOMRect> } | null>(null)
  const moves = useRef<Animation[]>([])

  useLayoutEffect(() => {
    const before = previousResults.current
    previousResults.current = null
    const container = results.current
    if (!before || !container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = container.getBoundingClientRect()
    const movesToPlay = Array.from(container.querySelectorAll<HTMLElement>('.public-example-tile'), card => {
      const old = before.cards.get(card)
      if (!old) return null
      const next = card.getBoundingClientRect()
      return { card, x: old.left - next.left, y: old.top - next.top }
    })
    const timing = { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)' }
    // A footer already near the viewport should follow the shrinking grid.
    if (Math.min(before.bounds.bottom, bounds.bottom) <= window.innerHeight + 200
      && Math.abs(before.bounds.height - bounds.height) > 1) {
      moves.current.push(container.animate([
        { height: `${before.bounds.height}px` },
        { height: `${bounds.height}px` },
      ], timing))
    }
    for (const move of movesToPlay) {
      if (!move || (Math.abs(move.x) < 1 && Math.abs(move.y) < 1)) continue
      // When a filter removes whole rows, use a short entrance so the first
      // results are visible immediately instead of sliding across an empty grid.
      const longMove = Math.abs(move.x) > 24 || Math.abs(move.y) > 24
      moves.current.push(move.card.animate([
        { translate: longMove ? '0px 12px' : `${move.x}px ${move.y}px`, opacity: longMove ? .45 : 1 },
        { translate: '0px 0px', opacity: 1 },
      ], timing))
    }
  }, [filter])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cancel = () => {
      for (const move of moves.current) move.cancel()
      moves.current = []
    }
    reducedMotion.addEventListener('change', cancel)
    return () => {
      reducedMotion.removeEventListener('change', cancel)
      cancel()
    }
  }, [])

  function changeFilter(id: string) {
    if (id === filter) return
    const container = results.current
    if (container && typeof container.animate === 'function'
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const cards = new Map<HTMLElement, DOMRect>()
      for (const card of container.querySelectorAll<HTMLElement>('.public-example-tile')) {
        const rect = card.getBoundingClientRect()
        if (rect.bottom > 0 && rect.top < window.innerHeight) cards.set(card, rect)
      }
      previousResults.current = { bounds: container.getBoundingClientRect(), cards }
    }
    for (const move of moves.current) move.cancel()
    moves.current = []
    setSearch(
      (previous) => {
        const next = new URLSearchParams(previous)
        if (id === 'all') next.delete('type')
        else next.set('type', id)
        return next
      },
      { preventScrollReset: true },
    )
  }
  return (
    <>
      <section className="container public-examples-page">
        <h1 className="public-sr-only">Exemples de sites</h1>
        <div className="public-gallery-toolbar">
          <div>
            <div
              className="public-gallery-filters"
              role="group"
              aria-label="Filtrer les exemples par usage"
            >
              {exampleFilters.map((item) => {
                const offer = getOffer(item.id)
                return (
                  <button
                    type="button"
                    key={item.id}
                    className={offer ? `public-gallery-filter pricing-card--${offer.variant}` : undefined}
                    aria-pressed={filter === item.id}
                    onClick={() => changeFilter(item.id)}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
            <p className="public-gallery-note">
              Exemples classés par usage. <Link to="/#comparer">Voir les inclusions des forfaits</Link>
            </p>
          </div>
          <span className="public-gallery-count" role="status">
            {filtered.length} référence{filtered.length > 1 ? 's' : ''} externe{filtered.length > 1 ? 's' : ''}
          </span>
        </div>
        <div ref={results} className="public-gallery-results">
          <div className="public-examples-grid">
            {filtered.map((example, index) => (
              <article className="public-example-tile" key={example.id}>
                <a
                  className="public-example-tile__image"
                  href={example.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    example.archived
                      ? `Voir la présentation de ${example.title}, projet archivé (nouvel onglet)`
                      : `Ouvrir le site ${example.title} (nouvel onglet)`
                  }
                >
                  <img
                    src={example.image}
                    alt={`Aperçu du site ${example.title}`}
                    width="1672"
                    height="940"
                    loading={index < 2 ? 'eager' : 'lazy'}
                  />
                </a>
                <div className="public-example-tile__body">
                  <span
                    className={`public-example-tag pricing-card--${getOffer(example.offerId)!.variant}`}
                  >
                    {exampleFilters.find((item) => item.id === example.offerId)?.label ??
                      example.category}
                  </span>
                  <a
                    className="public-example-tile__title"
                    href={example.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${example.title} (nouvel onglet)`}
                  >
                    <h2>{example.title}</h2>
                    <ArrowRight size={21} aria-hidden="true" />
                  </a>
                  <p className="public-example-tile__description">
                    {example.archived ? 'Projet archivé · ' : ''}
                    {example.description}
                  </p>
                  <div className="public-example-tile__links">
                    <a
                      className="public-example-credit"
                      href={example.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Source de ${example.title} : ${example.creator} (nouvel onglet)`}
                    >
                      Source : {example.creator}
                    </a>
                    <a
                      className="text-link"
                      href={example.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${example.archived ? 'Voir la présentation de' : 'Voir le site'} ${example.title} (nouvel onglet)`}
                    >
                      {example.archived ? 'Voir la présentation' : 'Voir le site'}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {!filtered.length ? (
            <div className="empty-state">
              <p>Aucune référence pour ce type de site.</p>
              <Button variant="outline" onClick={() => changeFilter('all')}>
                Voir toutes les références
              </Button>
            </div>
          ) : null}
        </div>
      </section>
    </>
  )
}

export function ExampleDetailPage() {
  const { slug } = useParams()
  const example = examples.find((item) => item.id === slug)
  useEffect(() => {
    if (example) window.location.replace(example.url)
  }, [example])

  if (!example) return <MissingPage title="Cet exemple n’est pas disponible." />
  return (
    <section className="container page-section public-missing">
      <h1>{example.title}</h1>
      {example.archived && <p>Projet archivé</p>}
      <Button asChild>
        <a href={example.url}>{example.archived ? 'Voir la présentation' : 'Voir le site'}</a>
      </Button>
    </section>
  )
}

export function FaqPage() {
  const { hash } = useLocation()
  return (
    <>
      <Intro title="Questions fréquentes" />
      <section className="container public-faq-page">
        <FaqList items={faqs} filterable anchor={hash.slice(1)} />
        <div className="public-faq-contact">
          <p>Vous avez une autre question ?</p>
          <Button asChild>
            <Link to="/contact">
              Nous contacter <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}

function InquiryForm() {
  return (
    <Suspense fallback={<PixelitoLoading label="Chargement du formulaire…" />}>
      <ProjectBriefForm requestType="contact" configuration={null} />
    </Suspense>
  )
}

export function ContactPage() {
  return (
    <>
      <Intro
        title="Contacter le studio"
        description="Décrivez votre projet ou posez votre question. Nous vous recontactons par e-mail pour préciser votre besoin."
      />
      <section className="container public-contact-page">
        <div className="public-contact-copy">
          <div>
            <h2>Choisir un forfait</h2>
            <p>Vous pouvez nous écrire sans avoir choisi. Le comparatif peut vous aider à préciser votre besoin.</p>
            <Link className="text-link" to="/forfaits">
              Comparer les forfaits <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <InquiryForm />
      </section>
    </>
  )
}
