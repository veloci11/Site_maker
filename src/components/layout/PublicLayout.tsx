import { Suspense, useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { PixelitoLoading, PixelitoLogo } from './PixelitoLogo'
import { publicOffers } from '../../../shared/catalog'
import { legalPagePath, privacyPath, quoteConditionsPath } from '../../../shared/legal'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import { cn } from '../../lib/utils'
import { PageTransition } from './motion'
import { AmbientGrain } from './AmbientGrain'
import { MotionLink as Link, MotionNavLink as NavLink, canAnimatePlanNavigation } from './plan-transition'

const offerLinks = publicOffers.map((offer) => ({
  title: offer.title,
  href: `/forfaits/${offer.slug}`,
  variant: offer.variant,
}))

function navigationClassName(baseClass: string) {
  return ({ isActive }: { isActive: boolean }) => cn(baseClass, isActive && 'is-active')
}

const desktopNavClassName = navigationClassName('nav-link')
const mobileNavClassName = navigationClassName('mobile-nav-heading')
const mobileOfferClassName = navigationClassName('mobile-offer-link')

function scrollHomeToTop(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0
    || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    || (event.currentTarget.target && event.currentTarget.target !== '_self')
    || event.currentTarget.href !== window.location.href) return

  event.preventDefault()
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}

export function PublicHeader() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileOffersOpen, setMobileOffersOpen] = useState(false)
  const mobileOffersId = useId()
  const mobileMenuButton = useRef<HTMLButtonElement>(null)
  const [offersOpen, setOffersOpen] = useState(false)
  const offerActive = location.pathname.startsWith('/forfaits')
  const previousLocationKey = useRef(location.key)

  function changeMobileOpen(open: boolean) {
    setMobileOpen(open)
    if (open) setMobileOffersOpen(false)
  }

  useEffect(() => {
    // The initial state is already closed. A fast first tap must not be
    // dismissed by the mount effect while hydration is finishing.
    if (previousLocationKey.current === location.key) return
    previousLocationKey.current = location.key
    setMobileOpen(false)
    setOffersOpen(false)
  }, [location.key])

  return (
    <div className="public-header-wrap">
      <header className="site-header">
        <Link className="wordmark navigation-logo" to="/" onClick={scrollHomeToTop} viewTransition={canAnimatePlanNavigation()} aria-label="pixelito — accueil">
          <PixelitoLogo key={location.pathname === '/exemples' ? location.pathname : location.pathname + location.search} intro />
        </Link>
        <nav className="desktop-nav" aria-label="Navigation principale">
          <NavLink to="/" end onClick={scrollHomeToTop} viewTransition={canAnimatePlanNavigation()} className={desktopNavClassName}>
            Accueil
          </NavLink>
          <DropdownMenu open={offersOpen} onOpenChange={setOffersOpen} modal={false}>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={cn('nav-link nav-offers-trigger', offerActive && 'is-active')}
              >
                Forfaits
                <ChevronDown size={14} aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="public-offers-menu"
              align="start"
              sideOffset={10}
              collisionPadding={16}
            >
              {offerLinks.map((offer) => (
                <DropdownMenuItem key={offer.href} asChild>
                  <Link
                    to={offer.href}
                    data-plan-return="offers"
                    viewTransition={canAnimatePlanNavigation()}
                    className={`public-offer-link pricing-card--${offer.variant}`}
                    aria-current={location.pathname === offer.href ? 'page' : undefined}
                  >
                    {offer.title}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <NavLink to="/exemples" viewTransition={canAnimatePlanNavigation()} className={desktopNavClassName}>
            Exemples de sites
          </NavLink>
          <NavLink to="/faq" viewTransition={canAnimatePlanNavigation()} className={desktopNavClassName}>
            FAQ
          </NavLink>
        </nav>
        <div className="header-actions">
          <Link className="header-login" to="/contact" viewTransition={canAnimatePlanNavigation()}>
            Nous contacter
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Sheet open={mobileOpen} onOpenChange={changeMobileOpen}>
            <SheetTrigger asChild>
              <button
                ref={mobileMenuButton}
                type="button"
                className="icon-button mobile-menu-button"
                aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              >
                <Menu size={22} aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              className="mobile-navigation"
              side="right"
              showCloseButton={false}
              onCloseAutoFocus={(event) => {
                event.preventDefault()
                // Restoring focus must not interrupt an ongoing scroll to the top.
                mobileMenuButton.current?.focus({ preventScroll: true })
              }}
            >
              <SheetHeader className="mobile-navigation__header">
                <SheetTitle className="mobile-navigation__title">Menu</SheetTitle>
                <SheetDescription className="sr-only">Navigation du site</SheetDescription>
                <SheetClose asChild>
                  <button type="button" className="icon-button" aria-label="Fermer le menu">
                    <X size={22} aria-hidden="true" />
                  </button>
                </SheetClose>
              </SheetHeader>
              <nav aria-label="Navigation mobile" className="mobile-nav-list">
                <NavLink
                  to="/"
                  end
                  onClick={(event) => {
                    scrollHomeToTop(event)
                    changeMobileOpen(false)
                  }}
                  viewTransition={canAnimatePlanNavigation()}
                  className={mobileNavClassName}
                >
                  Accueil
                  <ArrowRight size={20} aria-hidden="true" />
                </NavLink>
                <div className="mobile-offers-menu" data-open={mobileOffersOpen}>
                  <button
                    type="button"
                    className={cn('mobile-nav-heading', offerActive && 'is-active')}
                    aria-expanded={mobileOffersOpen}
                    aria-controls={mobileOffersId}
                    onClick={() => setMobileOffersOpen(value => !value)}
                  >
                    Forfaits
                    <ChevronDown className="mobile-offers-chevron" size={20} aria-hidden="true" />
                  </button>
                  <div id={mobileOffersId} className="mobile-offers-reveal" aria-hidden={!mobileOffersOpen} inert={!mobileOffersOpen}>
                    <div className="mobile-offers-reveal__clip">
                      <div className="mobile-offers-submenu">
                        {offerLinks.map((offer) => (
                          <NavLink key={offer.href} to={offer.href} data-plan-return="offers" onClick={() => changeMobileOpen(false)} viewTransition={canAnimatePlanNavigation()} className={mobileOfferClassName}>
                            {offer.title}
                            <ArrowRight size={16} aria-hidden="true" />
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <NavLink to="/exemples" onClick={() => changeMobileOpen(false)} viewTransition={canAnimatePlanNavigation()} className={mobileNavClassName}>
                  Exemples de sites
                  <ArrowRight size={20} aria-hidden="true" />
                </NavLink>
                <NavLink to="/faq" onClick={() => changeMobileOpen(false)} viewTransition={canAnimatePlanNavigation()} className={mobileNavClassName}>
                  FAQ
                  <ArrowRight size={20} aria-hidden="true" />
                </NavLink>
                <Link to="/contact" onClick={() => changeMobileOpen(false)} viewTransition={canAnimatePlanNavigation()} className="mobile-nav-heading mobile-nav-contact">
                  Nous contacter
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </div>
  )
}

export function PublicFooter() {
  return (
    <footer className="site-footer container">
      <Link to="/" onClick={scrollHomeToTop} viewTransition={canAnimatePlanNavigation()} className="wordmark wordmark--small" aria-label="pixelito — accueil">
        <PixelitoLogo />
      </Link>
      <nav aria-label="Liens de pied de page">
        <Link to="/forfaits" viewTransition={canAnimatePlanNavigation()}>Comparer les forfaits</Link>
        <Link to="/exemples" viewTransition={canAnimatePlanNavigation()}>Exemples de sites</Link>
        <Link to="/faq" viewTransition={canAnimatePlanNavigation()}>FAQ</Link>
        <Link to="/contact" viewTransition={canAnimatePlanNavigation()}>Nous contacter</Link>
        <Link to={legalPagePath} viewTransition={canAnimatePlanNavigation()}>Mentions légales</Link>
        <Link to={privacyPath} viewTransition={canAnimatePlanNavigation()}>Confidentialité</Link>
        <Link to={quoteConditionsPath} viewTransition={canAnimatePlanNavigation()}>Conditions de demande de devis</Link>
      </nav>
    </footer>
  )
}

export function PublicLayout() {
  return (
    <div className="public-shell">
      <AmbientGrain />
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>
      <PublicHeader />
      <main id="main-content" className="public-main" tabIndex={-1}>
        <Suspense
          fallback={<PixelitoLoading />}
        >
          <PageTransition>
            <Outlet />
          </PageTransition>
        </Suspense>
      </main>
      <PublicFooter />
    </div>
  )
}
