import { defaultPricing, examples, faqs, getFaqAnswerItems, getOffer, publicOffers, type Pricing } from './catalog.ts'
import { legalPagePath, privacyPath, quoteConditionsPath } from './legal.ts'
import { homeMetaDescription } from '../src/content/home-copy.ts'

// A fixed, verified public origin keeps canonicals independent of request headers.
export const siteOrigin = 'https://pixelito.dev'
export const siteSocialImage = `${siteOrigin}/assets/brand/logo-pixelito-512.png?v=20261120-miami`

export type RouteSeo = {
  title: string
  description: string
  canonical: string | null
  robots: 'index, follow' | 'noindex, nofollow'
  status: 200 | 301 | 404
  redirect?: string
}

const page = (title: string, description: string, pathname: string): RouteSeo => ({
  title: `${title} · pixelito`,
  description,
  canonical: `${siteOrigin}${pathname}`,
  robots: 'index, follow',
  status: 200,
})

const publicPages: Record<string, RouteSeo> = {
  '/': page(
    'Création de sites internet clé en main',
    homeMetaDescription(defaultPricing),
    '/',
  ),
  '/forfaits': page(
    'Comparer les forfaits de création de sites',
    'Comparez les trois forfaits Vitrine, Business et Premium / 3D : pages, gestion des contenus, référencement, statistiques et animations pour votre site internet.',
    '/forfaits',
  ),
  '/exemples': page(
    'Exemples de sites',
    'Explorez des références externes créditées pour comparer les formats Vitrine, Business et Premium / 3D. Elles illustrent les possibilités de votre site.',
    '/exemples',
  ),
  '/faq': page(
    'Questions fréquentes',
    'Préparez votre projet de site internet : contenus, frais après création, modifications, hébergement, mobile et référencement Google.',
    '/faq',
  ),
  '/contact': page(
    'Contacter Pixelito',
    'Présentez votre projet de site internet à Pixelito et transmettez les informations utiles pour préciser votre besoin.',
    '/contact',
  ),
}

const privatePages: Record<string, string> = {
  '/configurateur': 'Configurer votre site',
  '/connexion': 'Connexion',
  '/mot-de-passe-oublie': 'Mot de passe oublié',
  '/reinitialiser-mot-de-passe': 'Réinitialiser le mot de passe',
  '/admin': 'Administration',
}

const excludedPage = (title: string, status: 200 | 404 = 200): RouteSeo => ({
  title: `${title} · pixelito`,
  description: status === 404
    ? 'Cette adresse ne correspond à aucune page du site.'
    : 'Espace réservé ou page hors des résultats de recherche.',
  canonical: null,
  robots: 'noindex, nofollow',
  status,
})

const legalPage: RouteSeo = {
  ...excludedPage('Mentions légales et confidentialité'),
  description: 'Mentions légales, politique de confidentialité, cookies et conditions de demande de devis de Pixelito.',
}

const offerPage = (idOrSlug: string): RouteSeo | undefined => {
  const offer = getOffer(idOrSlug)
  if (!offer) return undefined
  const title = offer.id === 'vitrine' ? 'Création de site vitrine'
    : offer.id === 'connecte' ? 'Création de site Business avec CMS'
    : offer.id === 'immersif' ? 'Création de site Premium et 3D' : 'Sur mesure'
  return page(
    title,
    offer.description,
    `/forfaits/${offer.slug}`,
  )
}

function currentPage(pathname: string): RouteSeo | undefined {
  if (publicPages[pathname]) return publicPages[pathname]
  if (pathname === legalPagePath) return legalPage
  const offer = /^\/forfaits\/([^/]+)$/.exec(pathname)
  if (offer) return offerPage(offer[1])
  if (privatePages[pathname]) return excludedPage(privatePages[pathname])
  return undefined
}

export const publicPagePaths = [
  '/',
  '/forfaits',
  ...publicOffers.map(offer => `/forfaits/${offer.slug}`),
  '/exemples',
  '/faq',
  '/contact',
] as const

/** Only known routes and meaningful service parameters become canonical URLs. */
export function getRouteSeo(pathname: string, search = '', pricing: Pricing = defaultPricing): RouteSeo {
  const params = new URLSearchParams(search)
  const legacySearch = params.size ? `?${params.toString()}` : ''
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/'
  if (!pathname.startsWith('/') || pathname.startsWith('//') || pathname.includes('\\')) {
    return excludedPage('Page introuvable', 404)
  }

  if (normalized === '/contact' && ['evolution', 'refonte'].includes(params.get('besoin') ?? '')) {
    params.delete('besoin')
    const remaining = params.size ? `?${params.toString()}` : ''
    return { ...publicPages['/contact'], status: 301, redirect: `/contact${remaining}` }
  }
  if (params.has('projet') || params.has('projectId')) {
    // Do not forward identifiers from retired configuration links.
    params.delete('projet')
    params.delete('projectId')
    if (normalized === '/configurateur' || /^\/(forfaits|formules)\/[^/]+$/.test(normalized)) {
      const target = normalized.endsWith('/sur-mesure') ? '/forfaits/immersif-3d' : normalized.replace(/^\/formules\//, '/forfaits/')
      const metadata = currentPage(target)
      if (metadata) {
        const destination = metadata.canonical ? new URL(metadata.canonical).pathname : target
        return { ...metadata, status: 301, redirect: `${destination}${params.size ? `?${params}` : ''}` }
      }
    }
    return { ...(currentPage(normalized) ?? excludedPage('Page introuvable', 404)), canonical: null, robots: 'noindex, nofollow' }
  }
  if (['/forfaits/sur-mesure', '/formules/sur-mesure'].includes(normalized)) {
    return { ...offerPage('immersif')!, status: 301, redirect: `/forfaits/immersif-3d${legacySearch}` }
  }

  if (normalized === '/formules') {
    return { ...publicPages['/forfaits'], status: 301, redirect: `/forfaits${legacySearch}` }
  }
  const legacyOffer = /^\/formules\/([^/]+)$/.exec(normalized)
  if (legacyOffer) {
    const metadata = offerPage(legacyOffer[1])
    if (!metadata) return excludedPage('Page introuvable', 404)
    return { ...metadata, status: 301, redirect: `${new URL(metadata.canonical!).pathname}${legacySearch}` }
  }
  if (normalized === '/methode') {
    return { ...publicPages['/'], status: 301, redirect: '/#fonctionnement' }
  }
  if (normalized === '/options') {
    return { ...publicPages['/'], status: 301, redirect: '/#forfaits' }
  }
  if (normalized === '/confidentialite' || normalized === '/conditions') {
    return { ...legalPage, status: 301, redirect: normalized === '/confidentialite' ? privacyPath : quoteConditionsPath }
  }
  const legacyExample = /^\/exemples\/([^/]+)$/.exec(normalized)
  if (legacyExample) {
    const example = examples.find(item => item.id === legacyExample[1])
    if (!example) return excludedPage('Page introuvable', 404)
    return { ...excludedPage(example.title), status: 301, redirect: example.url }
  }

  const metadata = currentPage(normalized)
  if (!metadata) return excludedPage('Page introuvable', 404)
  const canonicalPath = metadata.canonical ? new URL(metadata.canonical).pathname : normalized
  if (pathname !== normalized || canonicalPath !== normalized) {
    return { ...metadata, status: 301, redirect: `${canonicalPath}${legacySearch}` }
  }
  if (normalized === '/') {
    return { ...metadata, description: homeMetaDescription(pricing) }
  }
  return { ...metadata }
}

/** Describe the site and visible pages without inventing a legal entity or reviews. */
export function getStructuredData(metadata: RouteSeo, pricing: Pricing = defaultPricing) {
  if (!metadata.canonical || metadata.robots.startsWith('noindex')) return null
  const pathname = new URL(metadata.canonical).pathname
  const brand = {
    '@type': 'Brand', '@id': `${siteOrigin}/#brand`, name: 'Pixelito',
    url: `${siteOrigin}/`, logo: siteSocialImage,
  }
  const website = {
    '@type': 'WebSite', '@id': `${siteOrigin}/#website`, name: brand.name,
    alternateName: new URL(siteOrigin).hostname,
    url: brand.url, inLanguage: 'fr-FR', about: { '@id': brand['@id'] },
  }
  const pageId = `${metadata.canonical}#webpage`
  const offer = publicOffers.find(item => pathname === `/forfaits/${item.slug}`)
  const service = offer ? {
    '@type': 'Service', '@id': `${metadata.canonical}#service`,
    name: metadata.title.replace(' · pixelito', ''), description: offer.description,
    url: metadata.canonical, brand: { '@id': brand['@id'] }, mainEntityOfPage: { '@id': pageId },
  } : null
  const page = {
    '@type': pathname === '/faq' ? 'FAQPage' : ['/forfaits', '/exemples'].includes(pathname) ? 'CollectionPage' : pathname === '/contact' ? 'ContactPage' : 'WebPage',
    '@id': pageId, url: metadata.canonical,
    name: metadata.title, description: metadata.description, inLanguage: 'fr-FR',
    isPartOf: { '@id': website['@id'] },
    ...(service ? { mainEntity: { '@id': service['@id'] } } : {}),
    ...(pathname === '/faq' ? { mainEntity: faqs.map(item => ({
      '@type': 'Question', name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: [item.answer, ...(getFaqAnswerItems(item, pricing) ?? [])].join('\n') },
    })) } : {}),
  }
  const crumbs = pathname === '/' ? [] : [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${siteOrigin}/` },
    ...(pathname.startsWith('/forfaits/') ? [{ '@type': 'ListItem', position: 2, name: 'Forfaits', item: `${siteOrigin}/forfaits` }] : []),
    { '@type': 'ListItem', position: pathname.startsWith('/forfaits/') ? 3 : 2, name: metadata.title.replace(' · pixelito', ''), item: metadata.canonical },
  ]
  return { '@context': 'https://schema.org', '@graph': [website, brand, page,
    ...(service ? [service] : []),
    ...(crumbs.length ? [{ '@type': 'BreadcrumbList', '@id': `${metadata.canonical}#breadcrumbs`, itemListElement: crumbs }] : []),
  ] }
}
