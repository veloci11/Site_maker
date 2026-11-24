import express from 'express';
import helmet from 'helmet';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { authRouter, optionalAuth, requireAdmin, csrfProtection } from './auth.mjs';
import { createFilesRouter } from './files.mjs';
import { createCollaborationRouter } from './collaboration.mjs';
import { createOrdersRouter, getPricing, getPaymentAvailability } from './orders.mjs';
import { createInquiriesRouter } from './inquiries.mjs';
import { createInquiryAdminRouter } from './inquiry-admin.mjs';
import { createSeoHandlers } from './seo.mjs';
import { publicOffers, optionDefinitions, normalizeConfiguration, quoteConfiguration } from '../shared/catalog.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const notFoundApi = (_req, res) => res.status(404).json({ error: 'Cette ressource est introuvable.' });

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  if (process.env.TRUST_PROXY) {
    if (process.env.TRUST_PROXY !== 'loopback') throw new Error('TRUST_PROXY accepte uniquement loopback.');
    app.set('trust proxy', 'loopback');
  }
  app.use(helmet({
    contentSecurityPolicy: process.env.NODE_ENV === 'production' ? {
      directives: { defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'"], imgSrc: ["'self'", 'data:', 'blob:'], fontSrc: ["'self'"], connectSrc: ["'self'"], frameSrc: ['https:'], objectSrc: ["'none'"], baseUri: ["'self'"], formAction: ["'self'"], frameAncestors: ["'none'"] },
    } : false,
    crossOriginEmbedderPolicy: false,
  }));
  app.use('/api/inquiries', express.json({ limit: '64kb' }));
  app.use(express.json({ limit: '1mb' }));
  app.use(optionalAuth);
  app.use('/api', (req, res, next) => { res.set({ 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }); next(); });
  app.use('/api', csrfProtection);
  app.get('/api/health', (_req, res) => res.json({ ok: true }));
  app.get('/api/catalogue', (_req, res) => res.json({ offers: publicOffers, options: optionDefinitions, pricing: getPricing(), paymentAvailable: getPaymentAvailability().enabled }));
  app.post('/api/quote', (req, res) => {
    try { res.json({ quote: quoteConfiguration(normalizeConfiguration(req.body?.configuration), getPricing()) }); }
    catch { res.status(400).json({ error: 'Vérifiez le forfait et les fonctionnalités choisies.' }); }
  });
  app.use('/api/auth', authRouter);
  // Historical project documents remain readable through the administration.
  const archivedProjectPaths = /^\/[^/]+\/(?:messages|previews|files\/[^/]+\/(?:download|preview))\/?$/;
  app.use('/api/projects', (req, res, next) => {
    if (!['GET', 'HEAD'].includes(req.method) || !archivedProjectPaths.test(req.path)) return notFoundApi(req, res);
    return requireAdmin(req, res, next);
  }, createFilesRouter({ requireAuth: requireAdmin }), createCollaborationRouter({ requireAuth: requireAdmin }), notFoundApi);
  app.use('/api/inquiries', createInquiriesRouter());
  app.use('/api', createInquiryAdminRouter());

  app.use('/api', createOrdersRouter({ requireAuth: requireAdmin }));
  app.use('/api', notFoundApi);
  const client = path.join(root, 'dist/client');
  if (existsSync(path.join(client, 'index.html'))) {
    const rendererFile = path.join(root, 'dist/ssr/entry-server.js');
    if (process.env.NODE_ENV === 'production' && !existsSync(rendererFile)) throw new Error('Missing public SSR build. Run npm run build.');
    const renderer = existsSync(rendererFile) ? import(pathToFileURL(rendererFile).href) : null;
    const seo = createSeoHandlers({ clientDirectory: client, getPricing,
      renderPage: renderer ? async (href, pricing) => (await renderer).renderPublicPage(href, pricing) : undefined,
    });
    app.get('/robots.txt', seo.robots);
    app.get('/sitemap.xml', seo.sitemap);
    app.get('/index.html', (_req, res) => res.redirect(301, '/'));
    app.use(express.static(client, { index: false, maxAge: process.env.NODE_ENV === 'production' ? '1h' : 0,
      setHeaders(res, file) {
        // Only Vite's content-hashed assets can safely stay cached for a year.
        if (process.env.NODE_ENV === 'production' && /-[A-Za-z0-9_-]{8,}\.(?:js|css|woff2?)$/.test(file)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
      },
    }));
    app.get('/{*path}', seo.page);
  }
  app.use((error, _req, res, _next) => {
    if (res.headersSent) return _next(error);
    res.type('application/json');
    if (error instanceof SyntaxError && error.type === 'entity.parse.failed') return res.status(400).json({ error: 'Les informations envoyées ne sont pas lisibles.' });
    if (error.type === 'entity.too.large') return res.status(413).json({ error: 'Le contenu envoyé est trop volumineux.' });
    console.error('[studio API]', error.name, error.code || 'UNEXPECTED');
    res.status(500).json({ error: 'L’enregistrement n’a pas abouti. Réessayez dans un instant.' });
  });
  return app;
}
