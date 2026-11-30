// Génère les images de partage (1200 × 630) de chaque page. Exclu du déploiement.
// Lancer : node scripts/og.mjs   (CHROMIUM_PATH si besoin)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const metiers = JSON.parse(fs.readFileSync(path.join(REPO, 'site/_data/metiers.json'), 'utf8'));
const html = fs.readFileSync(path.join(REPO, 'site/_includes/sprite.njk'), 'utf8');
const logo = html.match(/<linearGradient id="brandGrad"[\s\S]*?<\/symbol>/)[0];
const font = (w) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(REPO, `assets/fonts/poppins-${w}.woff2`)).toString('base64')})`;

const cards = [
  { id: 'accueil', kicker: 'Agence d’automatisation IA', title: 'Un agent IA dans vos outils, installé par Anas.' },
  ...metiers.map((m) => ({ id: m.slug, kicker: m.label, title: `Un agent IA pour ${m.pour}, installé par Anas.` })),
  { id: 'agent-commercial', kicker: 'Agent commercial IA', title: 'L’agent qui suit chaque prospect jusqu’à la facture.' },
  { id: 'tarifs', kicker: 'Tarifs', title: 'Des prix connus avant de commencer.' },
  { id: 'anas', kicker: 'Anas', title: 'Je construis et je suis chaque projet Bridge.' }
];

const page = (c) => `<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>
@font-face{font-family:P;font-weight:400;src:${font(400)}}@font-face{font-family:P;font-weight:600;src:${font(600)}}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#fff;color:#0A0E12;font-family:P;display:grid;grid-template-rows:auto 1fr auto;padding:64px 72px}
.top{display:flex;justify-content:space-between;align-items:center}.k{font-weight:600;font-size:24px;letter-spacing:.06em;text-transform:uppercase}
svg{width:132px;height:90px}h1{align-self:center;font-weight:600;font-size:${c.title.length > 48 ? 64 : 76}px;line-height:1.06;letter-spacing:-.03em;max-width:980px;text-wrap:balance}
.bot{display:flex;justify-content:space-between;align-items:center;font-size:24px}.bar{width:180px;height:8px;border-radius:8px;background:linear-gradient(90deg,#04CBFC,#86FBA6)}
</style></head><body><div class="top"><svg viewBox="0 0 2808.31 1907.35"><defs>${logo}</defs><use href="#bridgeLogo"/></svg><span class="k">${c.kicker}</span></div>
<h1>${c.title}</h1><div class="bot"><span>bridge-agency.eu · audit offert</span><span class="bar"></span></div></body></html>`;

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cards) {
  await p.setContent(page(c), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(REPO, `assets/img/og/${c.id}.png`) });
  console.log('og', c.id);
}
await browser.close();
