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
import { PublicLayout, PortalLayout } from './components/layout'
import { AuthProvider, useAuth } from './lib/auth'
import { ProjectProvider } from './lib/project'
import { RouteMetadata } from './components/layout/RouteMetadata'
import { PageRecovery } from './components/layout/PageRecovery'
import { PixelitoLoading } from './components/layout/PixelitoLogo'
import { capturePlanPageScroll, getPlanBackHref, rememberPlanPageScroll, restorePlanScroll } from './lib/plan-return'
import { canAnimatePlanNavigation, discardPlanNavigationIntent, getPlanNavigationIntent } from './components/layout/plan-transition'
import { withPlanMotionPolicy } from './lib/plan-motion-policy'

function page<T, K extends keyof T>(load: () => Promise<T>, name: K) {
  return lazy<ComponentType>(async () => ({ default: (await load())[name] as ComponentType }))
}
const publicModule = () => import('./pages/public/index')
const authModule = () => import('./pages/auth/index')
const portalModule = () => import('./pages/portal/index')
const collaborationModule = () => import('./pages/collaboration/index')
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
    const params = new URLSearchParams(location.search)
    // Existing private projects keep their original offer and saved configuration.
    if (slug === 'sur-mesure' && !params.has('projet') && !params.has('projectId')) {
      return <Navigate to={`/forfaits/immersif-3d${location.search}${location.hash}`} replace />
    }
    return <ForfaitConfiguratorPage />
  } }
}
const loadPublicPage = (name: keyof Awaited<ReturnType<typeof publicModule>>) =>
  async () => ({ Component: (await publicModule())[name] as ComponentType })
const Register = page(authModule, 'RegisterPage')
const Login = page(authModule, 'LoginPage')
const Forgot = page(authModule, 'ForgotPasswordPage')
const Reset = page(authModule, 'ResetPasswordPage')
const Dashboard = page(portalModule, 'DashboardPage')
const Contents = page(portalModule, 'ContentsPage')
const Account = page(portalModule, 'AccountPage')
const Messages = page(collaborationModule, 'MessagesPage')
const Previews = page(collaborationModule, 'PreviewsPage')
const Checkout = page(ordersModule, 'CheckoutPage')
const Order = page(ordersModule, 'PortalOrderPage')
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

function LegalNoticePage() {
  return (
    <section className="container page-section legal-page">
      <div className="stack legal-notice">
        <h1 className="page-heading">Mentions légales</h1>

        <section className="stack stack--sm">
          <h2>Devis et livrables</h2>
          <p>
            Les prestations présentées sous le nom Pixelito sont proposées par deux entrepreneurs individuels.
            Pour chaque projet, le devis identifie l’entrepreneur qui s’engage auprès du client et émet la facture.
          </p>
          <p>
            Les prix et estimations affichés sont indicatifs. La demande de devis est sans engagement.
            Le devis ou le contrat précise le prix, le périmètre, les livrables, la remise éventuelle du code source,
            les droits d’utilisation accordés et, le cas échéant, les droits cédés.
          </p>
          <Link className="text-link" to="/conditions">Conditions des demandes de devis</Link>
        </section>

        <div className="stack stack--sm">
          <p><strong>Mathis Gil</strong> · SIRET 131 232 266 00018</p>
          <p><strong>Raphaël Ferreira</strong> · SIRET 949 241 616 00018</p>
          <p><a className="text-link" href="mailto:contact@pixelito.dev">contact@pixelito.dev</a></p>
        </div>

        <section className="stack stack--sm">
          <h2>Propriété intellectuelle</h2>
          <p>
            Les droits sur le code source original de ce site, ses textes, son logo et ses créations graphiques
            sont réservés à leurs titulaires respectifs. Leur reproduction, modification ou réutilisation
            nécessite l’autorisation du titulaire des droits, sous réserve des exceptions légales et des licences applicables.
          </p>
          <p>
            Les bibliothèques, polices, images et autres éléments de tiers restent soumis à leurs licences et aux droits
            de leurs titulaires. Les références externes de la galerie illustrent les formats de sites et leurs usages.
          </p>
        </section>

        <div className="cluster">
          <Link className="text-link" to="/contact">Nous contacter</Link>
          <Link className="text-link" to="/confidentialite">Politique de confidentialité</Link>
        </div>
      </div>
    </section>
  )
}

function PrivacyPolicyPage() {
  return (
    <section className="container page-section legal-page">
      <div className="stack legal-notice">
        <h1 className="page-heading">Politique de confidentialité</h1>
        <p>
          Pixelito utilise vos données pour étudier votre demande, vous recontacter et suivre votre projet.
          Les SIRET des deux entreprises figurent dans les <Link className="text-link" to="/mentions-legales">mentions légales</Link>.
        </p>

        <section className="stack stack--sm">
          <h2>Données collectées</h2>
          <p>
            Quand vous envoyez une demande, nous recevons votre prénom, votre nom, votre e-mail et votre message.
            Le numéro de téléphone, l’entreprise et l’activité sont facultatifs.
            Si vous envoyez votre demande depuis le configurateur, nous recevons également le forfait et les options choisis.
          </p>
        </section>

        <section className="stack stack--sm">
          <h2>Utilisation de vos données</h2>
          <p>
            Nous utilisons les informations du formulaire pour répondre à vos questions et assurer le suivi des échanges,
            dans notre intérêt légitime à traiter vos demandes. Si vous demandez un devis ou signez un contrat en votre nom,
            nous traitons les données nécessaires à la préparation du devis ou à l’exécution de ce contrat.
            L’adresse IP sert à limiter les envois abusifs, dans notre intérêt légitime à protéger le site.
          </p>
        </section>

        <section className="stack stack--sm">
          <h2>Accès et conservation</h2>
          <p>
            L’accès aux demandes est limité aux personnes chargées de les traiter.
            Un récapitulatif peut leur être transmis par notre prestataire d’envoi d’e-mails.
          </p>
          <p>
            Les demandes enregistrées ne sont pas effacées automatiquement à une date fixe. Vous pouvez en demander
            la suppression via le formulaire de contact. Certaines données peuvent être conservées pour respecter une
            obligation légale ou pour établir, exercer ou défendre un droit.
          </p>
        </section>

        <section className="stack stack--sm">
          <h2>Stockage dans votre navigateur</h2>
          <p>
            Le configurateur enregistre vos choix dans votre navigateur pour vous permettre de les retrouver pendant
            30 jours. Vous pouvez effacer ces données depuis les réglages de votre navigateur.
          </p>
        </section>

        <section className="stack stack--sm">
          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander l’accès à vos données, leur rectification ou leur effacement, ainsi que la limitation
            du traitement. Selon le traitement, vous pouvez aussi vous y opposer ou demander la portabilité de vos données.
          </p>
          <p>
            Pour exercer vos droits, utilisez le <Link className="text-link" to="/contact">formulaire de contact</Link>.
            Vous pouvez aussi <a className="text-link" href="https://www.cnil.fr/fr/adresser-une-plainte">adresser une réclamation à la CNIL</a>.
          </p>
        </section>
      </div>
    </section>
  )
}

function ConditionsPage() {
  return (
    <section className="container page-section legal-page">
      <div className="stack legal-notice">
        <h1 className="page-heading">Conditions des demandes de devis</h1>
        <p>
          Vous pouvez nous décrire votre projet depuis le formulaire de contact ou nous transmettre les choix faits
          dans le configurateur. L’envoi de votre demande est gratuit et sans engagement.
        </p>
        <p>
          Les montants affichés sont des estimations. Après étude du projet, le devis précise le prestataire, le prix,
          les travaux prévus, les livrables et le calendrier. La mise en ligne est incluse dans les forfaits.
          Le nom de domaine, l’hébergement et les éventuels abonnements à des services tiers peuvent entraîner des frais distincts.
        </p>
        <div className="cluster">
          <Link className="text-link" to="/contact">Nous contacter</Link>
          <Link className="text-link" to="/mentions-legales">Mentions légales</Link>
          <Link className="text-link" to="/confidentialite">Politique de confidentialité</Link>
        </div>
      </div>
    </section>
  )
}

function RequireAuth({ children, admin = false }: { children: ReactNode; admin?: boolean }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <PixelitoLoading label="Ouverture de votre espace…" />
  if (!user) return <Navigate to={`/connexion?retour=${encodeURIComponent(location.pathname + location.search)}`} replace />
  if (admin && user.role !== 'admin') return <Navigate to="/espace" replace />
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
      <AuthProvider>
        <ProjectProvider>
          <ScrollTop />
          <RouteMetadata />
          <NavigationLoading />
          <Suspense fallback={<PixelitoLoading placement="page" />}>
            <Outlet />
          </Suspense>
        </ProjectProvider>
      </AuthProvider>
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
      <Route path="inscription" element={<Register />} />
      <Route path="connexion" element={<Login />} />
      <Route path="mot-de-passe-oublie" element={<Forgot />} />
      <Route path="reinitialiser-mot-de-passe" element={<Reset />} />
      <Route path="commande/:projectId" element={<RequireAuth><Checkout /></RequireAuth>} />
      <Route path="confidentialite" element={<PrivacyPolicyPage />} />
      <Route path="mentions-legales" element={<LegalNoticePage />} />
      <Route path="conditions" element={<ConditionsPage />} />
      <Route path="*" element={<NotFound />} />
    </Route>
    <Route element={<PortalLayout />}>
      <Route path="espace" element={<Dashboard />} />
      <Route path="espace/contenus" element={<Contents />} />
      <Route path="espace/messages" element={<Messages />} />
      <Route path="espace/maquettes" element={<Previews />} />
      <Route path="espace/commande" element={<Order />} />
      <Route path="espace/compte" element={<Account />} />
      <Route path="admin" element={<RequireAuth admin><Admin /></RequireAuth>} />
    </Route>
  </Route>,
)

export const createAppRouter = () => withPlanMotionPolicy(createBrowserRouter(appRoutes), canAnimatePlanNavigation)

export function App({ router }: { router: ReturnType<typeof createAppRouter> }) {
  return <RouterProvider router={router} />
}
