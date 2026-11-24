import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createHash, randomBytes } from 'node:crypto';
import path from 'node:path';
import { createApp } from '../server/app.mjs';
import { createAdminUser } from '../server/auth.mjs';
import { closeDb, getDb } from '../server/db.mjs';
import { validInquiry } from './helpers/inquiry-fixture.mjs';

// Exercise the actual middleware/router composition, real session cookies and a
// private disposable database. No identity injection, external mail or payments.
const old = { DATA_DIR: process.env.DATA_DIR, APP_ORIGIN: process.env.APP_ORIGIN };
const password = 'integration-test-password-2026';
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jBcAAAAAASUVORK5CYII=', 'base64');
let directory, server, base;

before(async () => {
  directory = mkdtempSync(path.join(tmpdir(), 'studio-integrated-'));
  // The default development directory is `.data`. An ancestor beginning with a
  // dot must not make Express silently reject authenticated private downloads.
  process.env.DATA_DIR = path.join(directory, '.private-data');
  server = createApp().listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
  process.env.APP_ORIGIN = base;
});
after(async () => {
  if (server) await new Promise(resolve => server.close(resolve));
  closeDb();
  for (const [key, value] of Object.entries(old)) if (value === undefined) delete process.env[key]; else process.env[key] = value;
  if (directory) rmSync(directory, { recursive: true, force: true });
});

async function request(route, { cookie, method = 'GET', body, origin = base, headers = {} } = {}) {
  const response = await fetch(base + route, {
    method,
    headers: { Origin: origin, ...(cookie ? { Cookie: cookie } : {}), ...(body instanceof FormData ? {} : { 'Content-Type': 'application/json' }), ...headers },
    ...(body === undefined ? {} : { body: body instanceof FormData ? body : JSON.stringify(body) }),
  });
  const bytes = Buffer.from(await response.arrayBuffer());
  const json = response.headers.get('content-type')?.includes('application/json') ? JSON.parse(bytes) : null;
  return { status: response.status, body: json, bytes, headers: response.headers, cookie: response.headers.get('set-cookie')?.split(';')[0] };
}
test('public catalogue, quote and inquiry stay accessible before protected routers; origin checks apply', async () => {
  const catalogue = await request('/api/catalogue');
  assert.equal(catalogue.status, 200); assert.equal(catalogue.body.paymentAvailable, false);
  assert.deepEqual(catalogue.body.pricing.base, { vitrine: 89000, connecte: 149000, immersif: 249000, 'sur-mesure': null });
  assert.equal(catalogue.headers.get('cache-control'), 'no-store');
  const configuration = { offerId: 'vitrine', language: 'fr', managedContent: false, scene3d: false };
  const quote = await request('/api/quote', { method: 'POST', body: { configuration } });
  assert.equal(quote.status, 200); assert.equal(quote.body.quote.checkoutReady, false); assert.equal(quote.body.quote.totalCents, 89000);
  assert.equal(quote.body.quote.lines.find(line => line.key === 'mobile').included, true);
  assert.equal(quote.body.quote.lines.find(line => line.key === 'deployment').amountCents, 0);
  const inquiry = validInquiry('contact', { email: 'inquiry@example.test', brief: { message: 'Un projet de site pour vérifier le formulaire.' } });
  const rejected = await request('/api/inquiries', { method: 'POST', origin: 'https://foreign.example', body: inquiry });
  assert.equal(rejected.status, 403); assert.equal(rejected.body.code, 'INVALID_ORIGIN');
  const accepted = await request('/api/inquiries', { method: 'POST', body: inquiry });
  assert.equal(accepted.status, 201); assert.ok(accepted.body.id); assert.equal('sent' in accepted.body, false);
  assert.equal((await request('/api/projects')).status, 404);
  assert.equal((await request('/api/admin/inquiries')).status, 401);
});

test('administrators can review and download archived project data while retired sessions and writes are rejected', async () => {
  await createAdminUser({ name: 'Opérateur test', email: 'operator@example.test', password });
  const login = await request('/api/auth/login', { method: 'POST', body: { email: 'operator@example.test', password } });
  assert.equal(login.status, 200);
  assert.equal(login.body.user.role, 'admin');
  assert.match(login.headers.get('set-cookie'), /HttpOnly/);
  const admin = login.cookie;
  assert.equal((await request('/api/auth/register', { method: 'POST', body: { name: 'Visiteur', email: 'visitor@example.test', password } })).status, 404);

  const db = getDb();
  const timestamp = new Date().toISOString();
  const customer = 'retired-customer';
  const project = 'retired-project';
  const file = 'retired-file';
  const storedName = 'archived.png';
  db.prepare('INSERT INTO users(id,name,email,password_hash,created_at) VALUES(?,?,?,?,?)')
    .run(customer, 'Ancien client', 'archive@example.test', 'unused', timestamp);
  db.prepare('INSERT INTO projects(id,user_id,name,offer,created_at,updated_at) VALUES(?,?,?,?,?,?)')
    .run(project, customer, 'Archive test', 'vitrine', timestamp, timestamp);
  db.prepare('INSERT INTO files(id,project_id,user_id,storage_name,original_name,mime,size,created_at) VALUES(?,?,?,?,?,?,?,?)')
    .run(file, project, customer, storedName, storedName, 'image/png', png.length, timestamp);
  db.prepare('INSERT INTO messages(id,project_id,author_id,body,created_at) VALUES(?,?,?,?,?)')
    .run('archived-message', project, customer, 'Message archivé', timestamp);
  db.prepare('INSERT INTO previews(id,project_id,title,file_id,created_at,updated_at) VALUES(?,?,?,?,?,?)')
    .run('archived-preview', project, 'Accueil', file, timestamp, timestamp);
  const uploads = path.join(process.env.DATA_DIR, 'uploads');
  mkdirSync(uploads, { recursive: true });
  writeFileSync(path.join(uploads, storedName), png);
  const oldToken = randomBytes(32).toString('base64url');
  db.prepare('INSERT INTO sessions VALUES(?,?,?,?)')
    .run(createHash('sha256').update(oldToken).digest('hex'), customer, new Date(Date.now() + 60_000).toISOString(), timestamp);
  const oldCookie = `studio_session=${oldToken}`;

  const detail = await request(`/api/admin/projects/${project}`, { cookie: admin });
  assert.equal(detail.status, 200);
  assert.equal(detail.body.customer.name, 'Ancien client');
  const root = `/api/projects/${project}`;
  const paths = [`${root}/messages`, `${root}/previews`, detail.body.files[0].previewUrl, detail.body.files[0].downloadUrl];
  for (const route of [`/api/admin/projects/${project}`, ...paths]) {
    assert.equal((await request(route)).status, 401, route);
    assert.equal((await request(route, { cookie: oldCookie })).status, 401, route);
  }
  assert.equal((await request(paths[0], { cookie: admin })).body.messages[0].body, 'Message archivé');
  assert.equal((await request(paths[1], { cookie: admin })).body.previews[0].title, 'Accueil');
  for (const route of paths.slice(2)) {
    const result = await request(route, { cookie: admin });
    assert.equal(result.status, 200);
    assert.equal(result.headers.get('cache-control'), 'private, no-store');
    assert.deepEqual(result.bytes, png);
  }
  for (const [method, route] of [
    ['GET', root], ['POST', '/api/projects'], ['PUT', `${root}/contents/home`],
    ['POST', paths[0]], ['POST', paths[1]], ['POST', `${root}/checkout`],
    ['PUT', `${root}/order`], ['DELETE', `${root}/files/${file}`],
  ]) {
    assert.equal((await request(route, { cookie: admin, method })).status, 404, `${method} ${route}`);
  }
  assert.equal((await request('/api/admin/inquiries', { cookie: admin })).body.inquiries.length, 1);
  assert.equal((await request('/api/admin/pricing', { cookie: admin })).status, 200);
});
