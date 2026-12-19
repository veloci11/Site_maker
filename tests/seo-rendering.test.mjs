import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import express from 'express';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { defaultPricing, faqs, getFaqAnswerItems } from '../shared/catalog.ts';
import { getRouteSeo, getStructuredData, publicPagePaths, siteOrigin, siteSocialImage } from '../shared/seo.ts';
import { createSeoHandlers, renderSeoDocument, safeJson } from '../server/seo.mjs';
import { renderPublicPage } from '../dist/ssr/entry-server.js';

const scriptData = (html, id) => {
  const match = html.match(new RegExp(`<script[^>]*id="${id}"[^>]*>([\\s\\S]*?)<\\/script>`));
  assert.ok(match, `missing ${id}`);
  return JSON.parse(match[1]);
};

test('every public route renders its actual content without JavaScript or streaming placeholders', async () => {
  for (const route of publicPagePaths) {
    const html = await renderPublicPage(route, defaultPricing);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, route);
    assert.doesNotMatch(html, /<script\b|id="[BS]:|\$RC\(|\$RV\(/, route);
    assert.match(html, /href="\/contact"/, route);
    assert.match(html, /href="\/mentions-legales"/, route);
    assert.doesNotMatch(html, /href="\/options(?:[?"#\/])/);
    if (route === '/') {
      assert.match(html, /<span>Référencement local et statistiques de visites<\/span>/);
      assert.equal((html.match(/class="[^"<>]*plan-features__check"/g) ?? []).length, 12);
      assert.doesNotMatch(html, /Et plus encore/);
      assert.match(html, /Accompagnement renforcé et reprise de contenus/);
    }
    if (route === '/faq') for (const faq of faqs) assert.ok(html.includes(faq.question), faq.question);
    const texturePreloads = html.match(/<link rel="preload"[^>]*grain-plasma[^>]*>/g) ?? [];
    if (route.startsWith('/forfaits/')) {
      assert.match(html, /Continuer|Décrire mon projet/, route);
      assert.match(html, /data-desktop-slices="0"/, route);
      const master = texturePreloads.find(link => link.includes('grain-plasma-master.webp'));
      assert.match(master ?? '', /fetchPriority="high"/, route);
      assert.equal(texturePreloads.length, 2, route);
      assert.ok(master.includes('media="(width &gt; 760px)"'), route);
      const mobile = texturePreloads.find(link => link.includes('grain-plasma-master-mobile.webp'));
      assert.match(mobile ?? '', /fetchPriority="high"/, route);
      assert.ok(mobile.includes('media="(width &lt;= 760px)"'), route);
    } else {
      assert.equal(texturePreloads.length, 0, route);
    }
    if (route === '/contact') {
      assert.match(html, /<fieldset[^>]*disabled=""/);
      assert.match(html, /<noscript><p>Activez JavaScript/);
      assert.match(html, /<form[^>]*method="post"/);
      assert.match(html, /href="\/mentions-legales#confidentialite"/);
      assert.match(html, /href="\/mentions-legales#conditions"/);
    }
  }
});

test('the homepage starts with all three logo volumes and an independent switch', async () => {
  const colors = file => readFileSync(new URL(file, import.meta.url), 'utf8').match(/stop-color="#[a-f0-9]{6}"/gi);
  const brand = colors('../src/assets/logo-pixelito-symbole.svg');
  assert.equal(brand.length, 5);
  assert.deepEqual(colors('../src/assets/pixelito-band.svg'), brand);

  const home = await renderPublicPage('/', defaultPricing);
  assert.match(home, /<div class="studio-mark">/);
  for (const part of ['orbit', 'symbol']) {
    assert.match(home, new RegExp(`class="studio-mark__${part}" aria-hidden="true"`));
  }
  assert.equal((home.match(/class="studio-mark__block studio-mark__block--/g) ?? []).length, 3);
  assert.doesNotMatch(home, /studio-mark__flat|studio-mark__strip|--relief:/);
  const switches = home.match(/<button [^>]+role="switch"[^>]+>/g) ?? [];
  assert.equal(switches.length, 1);
  assert.match(switches[0], /aria-label="Interrupteur Pixelito"/);
  assert.match(switches[0], /aria-checked="false"/);
  assert.match(switches[0], /disabled=""/);
  assert.match(home, /class="studio-mark__stage" data-waiting="" data-intro=""/);
  const images = home.match(/<img [^>]*class="studio-mark__[^>]+>/g) ?? [];
  assert.equal(images.length, 5);
  for (const image of images) {
    assert.match(image, /alt=""/);
    const [, url] = image.match(/src="(\/assets\/[^"]+\.webp)"/) ?? [];
    assert.ok(url && existsSync(new URL('../dist/client' + url, import.meta.url)), image);
  }
  const cards = home.match(/<a [^>]*class="pricing-card [^>]*>[\s\S]*?<\/a>/g) ?? [];
  assert.equal(cards.length, 3);
  for (const card of cards) assert.doesNotMatch(card, /<img [^>]*src="[^"]+\.webp"/);
});

test('only consecutive project steps are linked by decorative arrows', async () => {
  const home = await renderPublicPage('/', defaultPricing);
  const steps = home.match(/<li class="home-method__step">[\s\S]*?<\/li>/g) ?? [];
  assert.equal(steps.length, 3);
  for (const [index, step] of steps.entries()) {
    const art = step.match(/class="home-method__art" aria-hidden="true">([\s\S]*?)<\/div>/)?.[1];
    assert.ok(art);
    assert.equal((art.match(/class="home-method__connector"/g) ?? []).length, index < steps.length - 1 ? 1 : 0);
  }
});

test('gallery filters, badges and comparison buttons share a decorative plan surface', async () => {
  const gallery = await renderPublicPage('/exemples', defaultPricing);
  const comparison = await renderPublicPage('/forfaits', defaultPricing);
  const ink = '<span class="plan-ink" aria-hidden="true"></span>';
  assert.equal(gallery.split(ink).length - 1, 3 + (gallery.match(/class="public-example-tag /g) ?? []).length);
  assert.match(gallery, /<button [^>]*aria-pressed="true">Tous<\/button>/);
  for (const variant of ['vitrine', 'connecte', 'immersif']) {
    assert.ok(gallery.includes(`class="public-gallery-filter pricing-card--${variant}" aria-pressed="false">${ink}`));
    assert.ok(gallery.includes(`class="public-example-tag pricing-card--${variant}">${ink}`));
    assert.ok(existsSync(new URL('../src/assets/ink-' + variant + '.webp', import.meta.url)));
  }
  const buttons = comparison.match(/class="plan-cta comparison-cta [^<]+<span [^>]+>/g) ?? [];
  assert.equal(buttons.length, 6);
  assert.equal(comparison.split(ink).length - 1, buttons.length);
});

test('the decorative FAQ and contact scenes keep their space without adding controls', async () => {
  const home = await renderPublicPage('/', defaultPricing);
  const faq = await renderPublicPage('/faq', defaultPricing);
  const contact = await renderPublicPage('/contact', defaultPricing);
  function scene(html, name, count) {
    const body = html.match(new RegExp('<div class="studio-' + name + '" aria-hidden="true">([\\s\\S]*?)</div>'))?.[1];
    assert.ok(body, name);
    const images = body.match(/<img [^>]+>/g) ?? [];
    assert.equal(images.length, count, name);
    assert.doesNotMatch(body, /<a |<button |tabindex=/);
    return images.map(image => {
      assert.match(image, /alt=""/);
      assert.match(image, /width="(\d+)" height="\1"/);
      const [, url] = image.match(/src="(\/assets\/[^"]+\.webp)"/) ?? [];
      assert.ok(url && existsSync(new URL('../dist/client' + url, import.meta.url)), image);
      return { image, url };
    });
  }
  const questions = scene(home, 'conversation', 2);
  const heading = scene(faq, 'conversation', 2);
  for (const [index, { image, url }] of questions.entries()) {
    assert.match(image, /loading="lazy"/);
    assert.ok(!(home.match(/<link [^>]+rel="preload"[^>]+>/g) ?? []).some(link => link.includes(url)));
    assert.equal(url, heading[index].url);
    assert.match(heading[index].image, /loading="eager"/);
  }
  const envelope = scene(contact, 'mail', 3);
  assert.equal(new Set(envelope.map(layer => layer.url)).size, 3);
  for (const { url } of envelope) {
    assert.ok(!home.includes(url));
    assert.ok(!faq.includes(url));
  }
});

test('high-density studio objects have transparent padding and matching layer dimensions', async () => {
  const { default: sharp } = await import('sharp');
  const sizes = new Map();
  for (const name of ['cursor', 'compose', 'code', 'arrow', 'toggle', 'knob', 'lining', 'letter', 'envelope',
    'shield', 'privacy', 'question', 'reply', 'message', 'check', 'features', 'essentials', 'content', 'launch', 'visibility']) {
    const file = readFileSync(new URL('../src/assets/studio/' + name + '.webp', import.meta.url));
    const { data, info } = await sharp(file).extractChannel('alpha').raw().toBuffer({ resolveWithObject: true });
    const { width, height } = info;
    assert.equal(width, height, name);
    assert.ok(data.includes(255), name);
    for (let i = 0; i < width; i++) {
      assert.equal(data[i] + data[(height - 1) * width + i] + data[i * width] + data[(i + 1) * width - 1], 0, name);
    }
    sizes.set(name, width);
  }
  assert.equal(sizes.get('knob'), sizes.get('toggle'));
  assert.equal(sizes.get('letter'), sizes.get('lining'));
  assert.equal(sizes.get('letter'), sizes.get('envelope'));
});

test('the first project step loads its own cursor only when needed', async () => {
  const home = await renderPublicPage('/', defaultPricing);
  const [, cursor] = home.match(/class="studio-mark__cursor" src="([^"]+)"/) ?? [];
  const [, step, url] = home.match(/class="home-method__art" aria-hidden="true">(<img src="([^"]+)"[^>]*>)/) ?? [];
  assert.ok(cursor && url && existsSync(new URL('../dist/client' + url, import.meta.url)));
  assert.notEqual(url, cursor);
  assert.match(step, /loading="lazy"/);
  assert.ok(!(home.match(/<link [^>]+rel="preload"[^>]+>/g) ?? []).some(link => link.includes(url)));
});

test('the three configurators use the same public group and option order', async () => {
  const groupOrder = ['Services en ligne', 'Vos contenus', 'Visibilité et outils', 'Votre site', 'Mise en ligne et suivi'];
  const optionOrder = [
    'booking', 'online-store', 'online-payment', 'user-accounts',
    'extra-pages', 'content-import', 'blog', 'custom-3d', 'extra-scene-3d',
    'analytics', 'newsletter', 'additional-language',
    'hosting-monthly', 'maintenance-monthly', 'serenity-monthly',
  ];
  const unavailable = {
    vitrine: ['user-accounts'],
    connecte: ['analytics'],
    'immersif-3d': ['analytics', 'content-import'],
  };

  for (const [slug, excluded] of Object.entries(unavailable)) {
    const configurator = await renderPublicPage(`/forfaits/${slug}`, defaultPricing);
    const groups = [...configurator.matchAll(/class="configurator-group__number">\d+<\/span><span>([^<]+)/g)].map(([, title]) => title);
    const options = [...configurator.matchAll(/id="option-([a-z0-9-]+)"/g)].map(([, id]) => id);
    assert.deepEqual(groups, groupOrder, slug);
    const icons = configurator.match(/<img [^>]*class="configurator-group__icon"[^>]*>/g) ?? [];
    assert.equal(icons.length, groupOrder.length, slug);
    for (const icon of icons) {
      assert.match(icon, /alt=""/);
      assert.match(icon, /loading="lazy"/);
    }
    assert.doesNotMatch(configurator, /data-follow-estimate/, slug);
    assert.deepEqual(options, optionOrder.filter(id => !excluded.includes(id)), slug);
    assert.match(configurator, /Votre site sera traduit dans une autre langue de votre choix\./, slug);
    assert.doesNotMatch(configurator, /href="\/faq#maintenance"|Que comprend la maintenance/, slug);
    assert.equal((configurator.match(/class="[^"<>]*plan-features__check"/g) ?? []).length, 4, slug);
    assert.doesNotMatch(configurator, /Et plus encore|stroke="url\(#plan-features-/, slug);
    if (slug === 'connecte') assert.match(configurator, /<span>Référencement local et statistiques de visites<\/span><\/li>/);
    if (slug === 'immersif-3d') {
      assert.match(configurator, /<span>Accompagnement renforcé et reprise de contenus<\/span><\/li>/);
      assert.match(configurator, /<span>Demande sur mesure<\/span><\/li>/);
    }
  }
});

test('structured data identifies the brand and public services and matches the shared FAQ', () => {
  const home = getStructuredData(getRouteSeo('/'))['@graph'];
  const brand = home.find(item => item['@type'] === 'Brand');
  const website = home.find(item => item['@type'] === 'WebSite');
  assert.equal(brand.name, 'Pixelito');
  assert.equal(brand.logo, siteSocialImage);
  assert.equal(website.alternateName, new URL(siteOrigin).hostname);
  assert.equal(website.about['@id'], brand['@id']);
  for (const route of publicPagePaths.filter(route => route.startsWith('/forfaits/'))) {
    const metadata = getRouteSeo(route);
    const offerGraph = getStructuredData(metadata)['@graph'];
    const page = offerGraph.find(item => item['@type'] === 'WebPage');
    const service = offerGraph.find(item => item['@type'] === 'Service');
    assert.equal(service.url, metadata.canonical);
    assert.equal(service.description, metadata.description);
    assert.equal(service.brand['@id'], brand['@id']);
    assert.equal(page.mainEntity['@id'], service['@id']);
    assert.equal(service.mainEntityOfPage['@id'], page['@id']);
  }
  const graph = getStructuredData(getRouteSeo('/faq'))['@graph'];
  const faq = graph.find(item => item['@type'] === 'FAQPage');
  assert.deepEqual(faq.mainEntity.map(item => item.name), faqs.map(item => item.question));
  assert.deepEqual(faq.mainEntity.map(item => item.acceptedAnswer.text), faqs.map(item => [item.answer, ...(getFaqAnswerItems(item) ?? [])].join('\n')));
  assert.doesNotMatch(JSON.stringify(graph), /LocalBusiness|Organization|aggregateRating|reviewCount|contact@pixelito/);
  for (const route of ['/connexion', '/mentions-legales', '/espace']) assert.equal(getStructuredData(getRouteSeo(route)), null);
});

test('concurrent public renders keep each request’s prices isolated', async () => {
  const first = structuredClone(defaultPricing);
  const second = structuredClone(defaultPricing);
  first.base.vitrine = 111100;
  second.base.vitrine = 222200;
  const [a, b] = await Promise.all([renderPublicPage('/forfaits/vitrine', first), renderPublicPage('/forfaits/vitrine', second)]);
  assert.match(a, /1[\s\u00a0\u202f]?111/);
  assert.doesNotMatch(a, /2[\s\u00a0\u202f]?222/);
  assert.match(b, /2[\s\u00a0\u202f]?222/);
  assert.doesNotMatch(b, /1[\s\u00a0\u202f]?111/);
});

test('public JSON data cannot break out of its inert script or replace literal template tokens', () => {
  const pricing = { ...structuredClone(defaultPricing), version: '</script><script>alert(1)</script>$&' };
  assert.equal(JSON.parse(safeJson(pricing)).version, pricing.version);
  assert.doesNotMatch(safeJson(pricing), /<script|<\/script/);
  const html = renderSeoDocument('<html><head></head><body><div id="root"></div></body></html>', getRouteSeo('/'), { body: '<h1>$&</h1>', pricing });
  assert.match(html, /<h1>\$&<\/h1>/);
  assert.equal(scriptData(html, 'studio-public-data').pricing.version, pricing.version);
});

test('anonymous HTML cache coalesces requests, follows actual prices and retries failed renders', async () => {
  const directory = mkdtempSync(path.join(tmpdir(), 'pixelito-ssr-cache-'));
  writeFileSync(path.join(directory, 'index.html'), '<html><head></head><body><div id="root"></div></body></html>');
  let pricing = structuredClone(defaultPricing);
  let calls = 0;
  let failOnce = true;
  const handlers = createSeoHandlers({ clientDirectory: directory, getPricing: () => pricing,
    renderPage: async (href, catalogue) => {
      calls++;
      if (href === '/faq?fail=1' && failOnce) { failOnce = false; throw new Error('temporary render failure'); }
      return renderPublicPage(href, catalogue);
    },
  });
  const app = express();
  app.get('/{*path}', handlers.page);
  app.use((_error, _req, res, _next) => res.sendStatus(503));
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const responses = await Promise.all([fetch(base), fetch(base)]);
    const [first, second] = await Promise.all(responses.map(response => response.text()));
    assert.equal(first, second);
    assert.equal(calls, 1);
    pricing = { ...structuredClone(pricing), base: { ...pricing.base, vitrine: 133700 } };
    const changed = await (await fetch(base)).text();
    assert.equal(calls, 2);
    assert.deepEqual(scriptData(changed, 'studio-public-data').pricing, pricing);
    const privateHtml = await (await fetch(`${base}/?projet=private`)).text();
    assert.doesNotMatch(privateHtml, /data-ssr|studio-public-data/);
    assert.equal(calls, 2);
    assert.equal((await fetch(`${base}/faq?fail=1`)).status, 503);
    assert.equal((await fetch(`${base}/faq?fail=1`)).status, 200);
    assert.equal(calls, 4);
  } finally {
    await new Promise(resolve => server.close(resolve));
    rmSync(directory, { recursive: true, force: true });
  }
});

test('production HTML, API prices and metadata agree; private pages never receive public prerender data', async () => {
  const directory = mkdtempSync(path.join(tmpdir(), 'pixelito-ssr-'));
  process.env.DATA_DIR = directory;
  process.env.NODE_ENV = 'production';
  const { createApp } = await import('../server/app.mjs');
  const { getDb, closeDb } = await import('../server/db.mjs');
  const server = createApp().listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const socialImage = await fetch(`${base}${new URL(siteSocialImage).pathname}`);
    assert.equal(socialImage.status, 200);
    assert.match(socialImage.headers.get('content-type'), /image\/png/);
    for (const legacyRoute of ['/options', '/options/?forfait=connecte']) {
      const response = await fetch(`${base}${legacyRoute}`, { redirect: 'manual' });
      assert.equal(response.status, 301, legacyRoute);
      assert.equal(response.headers.get('location'), '/#forfaits', legacyRoute);
    }
    const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
    assert.ok(!sitemap.includes(`${siteOrigin}/options`));
    const home = await (await fetch(base)).text();
    const offerCards = home.split('id="forfaits"')[1]?.split('</section>')[0] ?? '';
    for (const slug of ['vitrine', 'connecte', 'immersif-3d'])
      assert.ok(offerCards.includes(`href="/forfaits/${slug}"`), slug);
    for (const route of publicPagePaths) {
      const response = await fetch(`${base}${route}`);
      const html = await response.text();
      assert.equal(response.status, 200, route);
      assert.match(html, /id="root" data-ssr="true"/, route);
      assert.equal((html.match(/<h1\b/g) ?? []).length, 1, route);
      assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1, route);
      assert.ok(html.includes(`${siteOrigin}${route}`), route);
      assert.ok(html.includes(siteSocialImage), route);
      const styles = [...html.matchAll(/rel="stylesheet"[^>]*href="([^"]+)"/g)].map(([, href]) => href);
      assert.ok(styles.length >= 2, `entry and route CSS are required without JavaScript: ${route}`);
      assert.equal(new Set(styles).size, styles.length, route);
      for (const href of styles) {
        const asset = await fetch(`${base}${href}`);
        assert.equal(asset.status, 200, href);
        assert.match(asset.headers.get('cache-control'), /max-age=31536000, immutable/, href);
      }
      assert.match(response.headers.get('content-security-policy'), /script-src 'self'/);
      const scripts = [...html.matchAll(/<script\b([^>]*)>/g)];
      assert.ok(scripts.every(([, attributes]) => /type="application\/(?:ld\+)?json"|src=/.test(attributes)), route);
      assert.equal(scriptData(html, 'studio-structured-data')['@context'], 'https://schema.org');
    }
    const pricing = structuredClone(defaultPricing);
    pricing.version = '</script><script>private-breakout</script>';
    pricing.currency = 'CHF';
    pricing.base.vitrine = 123400;
    pricing.base.connecte = null;
    pricing.options['maintenance-monthly'] = 4900;
    pricing.options['serenity-monthly'] = null;
    getDb().prepare("INSERT INTO studio_settings(key,value,updated_at) VALUES ('pricing',?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(JSON.stringify(pricing), new Date().toISOString());
    const html = await (await fetch(`${base}/`)).text();
    const catalogue = await (await fetch(`${base}/api/catalogue`)).json();
    assert.deepEqual(scriptData(html, 'studio-public-data').pricing, catalogue.pricing);
    assert.match(html, /name="description" content="Votre site internet personnalisé à petit prix, à partir de 1[\s\u00a0\u202f]?234[\s\u00a0\u202f]?CHF/);
    assert.doesNotMatch(html, /<script>private-breakout<\/script>/);
    const faqHtml = await (await fetch(`${base}/faq`)).text();
    const faqData = scriptData(faqHtml, 'studio-structured-data')['@graph'].find(item => item['@type'] === 'FAQPage');
    for (const text of [html, faqHtml]) {
      assert.match(text, /Maintenance \(49\s+CHF \/ mois\)/);
      assert.match(text, /Sérénité \(Sur devis\)/);
    }
    for (const item of faqs.filter(item => item.monthlyPlans)) {
      const answer = faqData.mainEntity.find(entry => entry.name === item.question)?.acceptedAnswer.text;
      assert.match(answer, /Maintenance \(49\s+CHF \/ mois\)/);
      assert.match(answer, /Sérénité \(Sur devis\)/);
    }
    pricing.base.vitrine = null;
    getDb().prepare("UPDATE studio_settings SET value=? WHERE key='pricing'").run(JSON.stringify(pricing));
    const unpriced = await (await fetch(`${base}/`)).text();
    assert.match(unpriced, /name="description" content="Votre site internet personnalisé sur devis\./);
    assert.equal(scriptData(unpriced, 'studio-public-data').pricing.base.vitrine, null);
    const legal = await fetch(`${base}/mentions-legales`);
    assert.equal(legal.status, 200);
    assert.equal(legal.headers.get('x-robots-tag'), 'noindex, nofollow');
    const legalHtml = await legal.text();
    assert.match(legalHtml, /data-ssr="true"/);
    assert.match(legalHtml, />Mentions légales et confidentialité<\/h1>/);
    assert.match(legalHtml, /href="https:\/\/pixelito\.dev">pixelito\.dev<\/a>/);
    assert.match(legalHtml, /href="\/contact"[^>]*>Formulaire de contact<\/a>/);
    assert.match(legalHtml, /GIL Mathis et FERREIRA Raphaël traitent les demandes de Pixelito/);
    assert.doesNotMatch(legalHtml, /Espace client|espace connecté|au studio|peuvent entraîner des frais distincts/);
    assert.match(legalHtml, /href="https:\/\/www\.service-public\.gouv\.fr\/particuliers\/vosdroits\/F10485">Droit de rétractation des particuliers<\/a>/);
    assert.doesNotMatch(legalHtml, /délai est en principe de 14 jours|un montant proportionnel à la part du service fournie|le droit de rétractation s’applique dans les conditions prévues par la loi/);
    assert.doesNotMatch(legalHtml, /rel="canonical"|studio-structured-data|legal-outline|Sommaire des informations légales/);
    for (const section of ['edition', 'confidentialite', 'cookies', 'conditions']) {
      assert.ok(legalHtml.includes(`id="${section}"`), section);
    }
    for (const route of ['/connexion', '/admin', '/espace']) {
      const response = await fetch(`${base}${route}`);
      const privateHtml = await response.text();
      assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow', route);
      assert.doesNotMatch(privateHtml, /data-ssr|studio-public-data|studio-structured-data|private-project/, route);
    }
    for (const route of ['/espace', '/espace/compte', '/espace/commande', '/commande/private-project', '/inscription'])
      assert.equal((await fetch(`${base}${route}`)).status, 404, route);
    const retiredEditor = await fetch(`${base}/forfaits/vitrine?projet=private-project`, { redirect: 'manual' });
    assert.equal(retiredEditor.status, 301);
    assert.equal(retiredEditor.headers.get('location'), '/forfaits/vitrine');
    assert.equal((await fetch(`${base}/seo-missing-page`)).status, 404);
    const aliases = await fetch(`${base}/index.html`, { redirect: 'manual' });
    assert.equal(aliases.status, 301);
    assert.equal(aliases.headers.get('location'), '/');
  } finally {
    await new Promise(resolve => server.close(resolve));
    closeDb();
    rmSync(directory, { recursive: true, force: true });
  }
});
