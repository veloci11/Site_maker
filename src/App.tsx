import {
  Component,
  Suspense,
  lazy,
  type ComponentType,
  type ReactNode,
  useLayoutEffect,
  useRef,
} from 'react'
import {
  createBrowserRouter,
  createRoutesFromElements,
  Link,
  Navigate,
  Outlet,
  Route,
  RouterProvider,
  useLocation,
  useNavigate,
  useNavigation,
  useNavigationType,
  useParams,
} from 'react-router-dom'
import { PublicLayout } from './components/layout'
import { AuthProvider, useAuth } from './lib/auth'
import { RouteMetadata } from './components/layout/RouteMetadata'
import { PageRecovery } from './components/layout/PageRecovery'
import { PixelitoLoading } from './components/layout/PixelitoLogo'
import { capturePlanPageScroll, getPlanBackHref, rememberPlanPageScroll, restorePlanScroll } from './lib/plan-return'
import { canAnimatePlanNavigation, discardPlanNavigationIntent, getPlanNavigationIntent } from './components/layout/plan-transition'
import { withPlanMotionPolicy } from './lib/plan-motion-policy'
import { legalPagePath, privacyPath, quoteConditionsPath } from '../shared/legal'

function page<T, K extends keyof T>(load: () => Promise<T>, name: K) {
  return lazy<ComponentType>(async () => ({ default: (await load())[name] as ComponentType }))
}
const publicModule = () => import('./pages/public/index')
const authModule = () => import('./pages/auth/index')
const ordersModule = () => import('./pages/orders/index')
const configuratorModule = () => import('./pages/configurator/index')
const Configurator = page(configuratorModule, 'ConfiguratorPage')
// Resolve these route modules before committing, so the transition captures the
// real card and options on the first visit rather than a Suspense fallback.
const loadForfait = async () => {
  const { ForfaitConfiguratorPage } = await configuratorModule()
  return { Component: function ForfaitRoute() {
    const { slug } = useParams()
    const location = useLocation()
    if (slug === 'sur-mesure') {
      return <Navigate to={`/forfaits/immersif-3d${location.search}${location.hash}`} replace />
    }
    return <ForfaitConfiguratorPage />
  } }
}
const loadPublicPage = (name: keyof Awaited<ReturnType<typeof publicModule>>) =>
  async () => ({ Component: (await publicModule())[name] as ComponentType })
const loadLegalPage = async () => ({ Component: (await import('./pages/legal')).LegalPage })
const Login = page(authModule, 'LoginPage')
const Forgot = page(authModule, 'ForgotPasswordPage')
const Reset = page(authModule, 'ResetPasswordPage')
const Admin = page(ordersModule, 'AdminPage')

function NotFound() {
  return (
    <section className="container page-section">
      <p className="eyebrow">Page introuvable</p>
      <h1 className="page-heading">Reprenons le bon chemin.</h1>
      <p className="page-subtitle">Cette adresse ne correspond à aucune page du site.</p>
      <Link className="button" to="/">Revenir à l’accueil</Link>
    </section>
  )
}

function LegacyOffer() {
  const { slug } = useParams()
  const location = useLocation()
  const publicSlug = slug === 'immersif' ? 'immersif-3d' : slug
  return <Navigate to={`/forfaits/${publicSlug || ''}${location.search}${location.hash}`} replace />
}

function RequireAdmin({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <PixelitoLoading label="Ouverture de l’administration…" />
  if (user?.role !== 'admin') return <Navigate to={`/connexion?retour=${encodeURIComponent(location.pathname + location.search)}`} replace />
  return children
}
function ScrollTop() {
  const location = useLocation()
  const navigate = useNavigate()
  const navigationType = useNavigationType()
  const previousRoute = useRef<string | null>(null)
  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration
    // The route owns its final position. Native POP restoration otherwise
    // runs after the layout effect and can put a card halfway off screen.
    window.history.scrollRestoration = 'manual'
    window.addEventListener('scroll', capturePlanPageScroll, { passive: true })
    // A click can precede the next scheduled scroll event. Capture before the
    // Router or menu changes the DOM, including keyboard-generated clicks.
    document.addEventListener('pointerdown', capturePlanPageScroll, true)
    document.addEventListener('click', capturePlanPageScroll, true)
    return () => {
      window.history.scrollRestoration = previous
      window.removeEventListener('scroll', capturePlanPageScroll)
      document.removeEventListener('pointerdown', capturePlanPageScroll, true)
      document.removeEventListener('click', capturePlanPageScroll, true)
    }
  }, [])
  useLayoutEffect(() => {
    const returnHref = getPlanBackHref(location, navigationType)
    if (returnHref) {
      discardPlanNavigationIntent()
      void navigate(returnHref, { replace: true })
      return
    }
    const route = `${location.pathname}${location.hash}`
    const restored = restorePlanScroll(location, getPlanNavigationIntent(`${location.pathname}${location.search}${location.hash}`), navigationType)
    discardPlanNavigationIntent()
    if (!restored && !location.hash && previousRoute.current !== route)
      window.scrollTo({ top: 0, behavior: 'instant' })
    previousRoute.current = route
    return () => rememberPlanPageScroll(location)
  }, [location, navigate, navigationType])
  return null
}
class AppBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return <PageRecovery />
  }
}

function NavigationLoading() {
  const navigation = useNavigation()
  return navigation.state === 'idle' ? null : <PixelitoLoading placement="navigation" />
}

function ApplicationShell() {
  return (
    <AppBoundary>
      <ScrollTop />
      <RouteMetadata />
      <NavigationLoading />
      <Suspense fallback={<PixelitoLoading placement="page" />}>
        <Outlet />
      </Suspense>
    </AppBoundary>
  )
}

export const appRoutes = createRoutesFromElements(
  <Route
    element={<ApplicationShell />}
    errorElement={<PageRecovery />}
    hydrateFallbackElement={<PixelitoLoading placement="page" />}
  >
    <Route element={<PublicLayout />}>
      <Route index lazy={loadPublicPage('HomePage')} />
      <Route path="forfaits" lazy={loadPublicPage('OffersPage')} />
      <Route path="forfaits/:slug" lazy={loadForfait} />
      <Route path="formules" element={<Navigate to="/forfaits" replace />} />
      <Route path="formules/:slug" element={<LegacyOffer />} />
      <Route path="options" element={<Navigate to="/#forfaits" replace />} />
      <Route path="exemples" lazy={loadPublicPage('ExamplesPage')} />
      <Route path="exemples/:slug" lazy={loadPublicPage('ExampleDetailPage')} />
      <Route path="methode" element={<Navigate to="/#fonctionnement" replace />} />
      <Route path="faq" lazy={loadPublicPage('FaqPage')} />
      <Route path="contact" lazy={loadPublicPage('ContactPage')} />
      <Route path="configurateur" element={<Configurator />} />
      <Route element={<AuthProvider><Outlet /></AuthProvider>}>
        <Route path="connexion" element={<Login />} />
        <Route path="mot-de-passe-oublie" element={<Forgot />} />
        <Route path="reinitialiser-mot-de-passe" element={<Reset />} />
        <Route path="admin" element={<RequireAdmin><Admin /></RequireAdmin>} />
      </Route>
      <Route path={legalPagePath.slice(1)} lazy={loadLegalPage} />
      <Route path="confidentialite" element={<Navigate to={privacyPath} replace />} />
      <Route path="conditions" element={<Navigate to={quoteConditionsPath} replace />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Route>,
)

export const createAppRouter = () => withPlanMotionPolicy(createBrowserRouter(appRoutes), canAnimatePlanNavigation)

export function App({ router }: { router: ReturnType<typeof createAppRouter> }) {
  return <RouterProvider router={router} />
}
