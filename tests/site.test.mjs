// Tests du site Bridge (exclus du déploiement par .vercelignore).
// Lancer : npm test   (Playwright doit être installé : npm i)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.join(REPO, '_site'); // construit par « npm test » (eleventy)
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.json': 'application/json' };
const CSP = JSON.parse(fs.readFileSync(path.join(REPO, 'vercel.json'), 'utf8')).headers[0].headers.find((h) => h.key === 'Content-Security-Policy').value.replace(' upgrade-insecure-requests', '');
const PRICES = ['1 500 €', '2 500 €', '190 €', '1 900 €', '290 €'];
const CTA = 'Réserver mon audit offert';
let server, browser, base;

before(async () => {
  server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    let f = path.join(ROOT, p);
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
    const type = TYPES[path.extname(f)] || 'application/octet-stream';
    const headers = { 'content-type': type };
    if (type.startsWith('text/html')) headers['content-security-policy'] = CSP;
    res.writeHead(200, headers); fs.createReadStream(f).pipe(res);
  });
  await new Promise((r) => server.listen(0, r));
  base = `http://localhost:${server.address().port}`;
  // CHROMIUM_PATH : navigateur déjà installé (par exemple /opt/pw-browsers/chromium) si la version de Playwright diffère
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
});
after(async () => { await browser?.close(); server?.close(); });

async function open(url, viewport) {
  const page = await browser.newPage({ viewport });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(base + url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  return { page, errors };
}

// Inventaire du rendu : texte visible, tailles, couleurs.
const inventory = () => {
  const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && !e.closest('.sr-only'); };
  const out = { sizes: new Set(), weights: new Set(), small: [], grey: [], gradText: 0 };
  for (const e of document.querySelectorAll('body *')) {
    if (!vis(e)) continue;
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const s = getComputedStyle(e);
    out.sizes.add(s.fontSize); out.weights.add(s.fontWeight);
    if (parseFloat(s.fontSize) < 13) out.small.push(`${s.fontSize} ${e.textContent.trim().slice(0, 30)}`);
    const c = s.color.match(/[\d.]+/g).map(Number);
    const black = c[0] < 20 && c[1] < 20 && c[2] < 25, white = c[0] > 250 && c[1] > 250 && c[2] > 250;
    if (!(black || white) || (c.length > 3 && c[3] < 1)) out.grey.push(`${s.color} ${e.textContent.trim().slice(0, 30)}`);
    if (s.backgroundClip === 'text') out.gradText++;
  }
  return { sizes: [...out.sizes], weights: [...out.weights], small: out.small, grey: out.grey, gradText: out.gradText };
};

test('accueil : structure, un seul libellé d’action, peu de boutons', async () => {
  const { page, errors } = await open('/', { width: 1440, height: 900 });
  assert.equal(await page.locator('h1').count(), 1);
  assert.match(await page.locator('h1').innerText(), /installé par Anas/);
  const ctas = await page.locator('.btn-p').allInnerTexts();
  const labels = new Set(ctas.map((t) => t.trim()).filter((t) => t !== 'Envoyer le message'));
  assert.deepEqual([...labels], [CTA]);
  // la petite bulle de Milo (inviter, masquer) n'est pas comptée : elle disparaît d'elle-même
  const buttons = await page.locator('button:visible, .btn:visible').evaluateAll((l) => l.filter((b) => !b.closest('.milo-nudge')).length);
  assert.ok(buttons <= 6, `${buttons} boutons visibles`);
  assert.ok(await page.locator('[role="tab"]').count() <= 4);
  assert.ok(await page.locator('.win').count() <= 2, 'au plus 2 fenêtres simulées');
  for (const w of await page.locator('.win').all()) assert.match(await w.innerText(), /Exemple/);
  assert.ok(!/En direct/i.test(await page.locator('main').innerText()), 'rien n’est marqué « En direct »');
  assert.deepEqual(errors, []);
  await page.close();
});

test('accueil : longueur et poids', async () => {
  for (const [vp, max] of [[{ width: 1440, height: 900 }, 8], [{ width: 390, height: 844 }, 12]]) {
    const { page } = await open('/', vp);
    const screens = await page.evaluate(() => document.documentElement.scrollHeight / innerHeight);
    assert.ok(screens <= max, `${screens.toFixed(1)} écrans à ${vp.width} px (max ${max})`);
    assert.ok(await page.evaluate(() => document.getElementsByTagName('*').length) < 1200);
    await page.close();
  }
  assert.ok(fs.statSync(path.join(REPO, 'assets/css/bridge.css')).size <= 50 * 1024, 'CSS ≤ 50 Ko');
  const js = ['assets/js/home.js', 'assets/js/milo.js'].reduce((n, f) => n + fs.statSync(path.join(REPO, f)).size, 0);
  assert.ok(js <= 50 * 1024, `JS ${js} octets`);
  assert.equal((fs.readFileSync(path.join(REPO, 'assets/css/bridge.css'), 'utf8').match(/!important/g) || []).length, 0);
});

test('accueil : système de design respecté', async () => {
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const { page } = await open('/', vp);
    const inv = await page.evaluate(inventory);
    assert.ok(inv.sizes.length <= 8, `${inv.sizes.length} tailles : ${inv.sizes.join(' ')}`);
    assert.ok(inv.weights.length <= 3, inv.weights.join(','));
    assert.deepEqual(inv.small, [], 'texte sous 13 px');
    assert.deepEqual(inv.grey, [], 'texte gris');
    assert.equal(inv.gradText, 0, 'titre en dégradé');
    await page.close();
  }
});

test('mobile : aucun débordement de 320 à 430 px, cibles de 44 px', async () => {
  for (const width of [320, 360, 375, 390, 414, 430]) {
    const { page } = await open('/', { width, height: 800 });
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.equal(over, 0, `débordement de ${over} px à ${width} px`);
    const tiny = await page.evaluate(() => [...document.querySelectorAll('a, button, select, input, textarea, summary')]
      .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 44 && !e.closest('p, .foot-g, .sr-only, .skip'); })
      .map((e) => `${e.tagName} ${e.textContent.trim().slice(0, 20)} ${Math.round(e.getBoundingClientRect().height)}`));
    assert.deepEqual(tiny, [], `cibles trop petites à ${width} px`);
    await page.close();
  }
});

test('mobile : Milo absent du premier écran', async () => {
  const { page } = await open('/', { width: 390, height: 844 });
  await page.waitForTimeout(1200);
  assert.equal(await page.locator('.milo').evaluate((e) => getComputedStyle(e).visibility), 'hidden');
  await page.close();
});

test('la phrase à compléter pilote la démo', async () => {
  const { page } = await open('/', { width: 1440, height: 900 });
  await page.selectOption('#b-metier', 'artisan');
  assert.match(await page.locator('#win-co').innerText(), /Morel Rénovation \(exemple\)/);
  await page.selectOption('#b-tache', '2');
  await page.waitForTimeout(1800);
  assert.match(await page.locator('#steps').innerText(), /Facture prête/);
  await page.close();
});

test('formulaire : erreurs puis envoi réussi', async () => {
  const { page } = await open('/', { width: 1440, height: 900 });
  await page.click('#ct-form button[type="submit"]');
  assert.equal(await page.locator('#ct-name').getAttribute('aria-invalid'), 'true');
  assert.match(await page.locator('#ct-status').innerText(), /corriger/);
  await page.route('**/api/contact', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
  await page.fill('#ct-name', 'Léa'); await page.fill('#ct-mail', 'lea@exemple.fr'); await page.selectOption('#ct-need', { index: 1 });
  await page.click('#ct-form button[type="submit"]');
  await page.locator('#ct-status.is-ok').waitFor({ timeout: 5000 });
  assert.match(await page.locator('#ct-status').innerText(), /Message envoyé/);
  await page.close();
});

test('prix identiques partout', () => {
  const nbsp = (s) => s.replace(/&nbsp;| | /g, ' ');
  const home = nbsp(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'));
  const chat = nbsp(fs.readFileSync(path.join(REPO, 'api/chat.js'), 'utf8'));
  for (const p of PRICES) { assert.ok(home.includes(p), `accueil : ${p}`); assert.ok(chat.includes(p), `api/chat.js : ${p}`); }
  for (const v of ['"1500"', '"2500"', '"190"', '"1900"', '"290"']) assert.ok(home.includes(v), `données structurées : ${v}`);
});

const PAGES = ['/', '/metiers/auto-ecoles', '/metiers/agences-immobilieres', '/metiers/artisans-btp', '/metiers/cabinets',
  '/agent-commercial', '/tarifs', '/anas', '/confidentialite', '/mentions-legales', '/404', '/guide-style'];

test('toutes les pages : console propre, système respecté, aucun débordement', async () => {
  for (const url of PAGES) for (const vp of [{ width: 1440, height: 900 }, { width: 360, height: 740 }]) {
    const { page, errors } = await open(url, vp);
    assert.deepEqual(errors, [], `${url} ${vp.width}`);
    const inv = await page.evaluate(inventory);
    assert.deepEqual(inv.small, [], `${url} ${vp.width} : texte sous 13 px`);
    assert.deepEqual(inv.grey, [], `${url} ${vp.width} : texte gris`);
    assert.ok(inv.sizes.length <= 8, `${url} ${vp.width} : ${inv.sizes.join(' ')}`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, `${url} ${vp.width} : débordement`);
    await page.close();
  }
});

test('référencement : titres et descriptions uniques, données structurées valides, sitemap', async () => {
  const seenT = new Set(), seenD = new Set();
  for (const url of PAGES.filter((u) => !['/404', '/guide-style'].includes(u))) {
    const { page } = await open(url, { width: 1440, height: 900 });
    const meta = await page.evaluate(() => ({
      t: document.title, d: document.querySelector('meta[name=description]')?.content, c: document.querySelector('link[rel=canonical]')?.href,
      og: document.querySelector('meta[property="og:image"]')?.content, h1: document.querySelectorAll('h1').length,
      ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent)
    }));
    assert.ok(meta.t && !seenT.has(meta.t), `titre unique : ${url}`); seenT.add(meta.t);
    assert.ok(meta.d && !seenD.has(meta.d), `description unique : ${url}`); seenD.add(meta.d);
    assert.ok(meta.c && meta.c.startsWith('https://bridge-agency.eu/'), `canonique : ${url}`);
    assert.equal(meta.h1, 1, `un seul h1 : ${url}`);
    const og = new URL(meta.og).pathname; assert.ok(fs.existsSync(path.join(ROOT, og)), `image de partage ${og}`);
    for (const j of meta.ld) JSON.parse(j);
    await page.close();
  }
  const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const u of ['/metiers/cabinets<', '/tarifs<', '/confidentialite<']) assert.ok(sm.includes('https://bridge-agency.eu' + u + '/loc>'), `sitemap ${u}`);
  assert.ok(!sm.includes('guide-style') && !sm.includes('404'), 'sitemap sans pages non indexées');
});

test('calculateur : compare le gain au coût', async () => {
  const { page } = await open('/tarifs', { width: 1440, height: 900 });
  assert.match(await page.locator('#o-net').innerText(), /4\s445\s€/);
  await page.fill('#c-invest', '20000'); await page.locator('#c-invest').blur();
  assert.match(await page.locator('#o-net').innerText(), /^−/);
  await page.close();
});
