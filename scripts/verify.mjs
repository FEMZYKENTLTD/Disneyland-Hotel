/**
 * Link + interaction verification against the built site.
 *
 * Serves `dist/` on an ephemeral port, then for every route:
 *   · confirms each internal link resolves to a real rendered page
 *   · checks external hosts are the expected, allowlisted destinations
 *   · fires the interactions (room filter, FAQ accordion, gallery lightbox,
 *     plan builder, mobile drawer) and asserts observable state changes
 *   · confirms telephone and map links are well-formed
 *
 *   LD_LIBRARY_PATH=/tmp/libnss/lib node scripts/verify.mjs
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const DIST = 'dist';
const PORT = 4399;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

const server = http.createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);
  let file = path.join(DIST, url);

  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    file = path.join(DIST, 'index.html'); // SPA fallback, matches netlify.toml
  }
  const ext = path.extname(file);
  res.writeHead(200, { 'Content-Type': MIME[ext] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

await new Promise((r) => server.listen(PORT, '127.0.0.1', r));

const ROUTES = ['/', '/rooms', '/dining', '/recreation', '/plan', '/getting-here', '/gallery', '/faq', '/notes'];
const ALLOWED_EXTERNAL = [
  'google.com',
  'maps.app.goo.gl',
  'disneyland.disney.go.com',
  'facebook.com',
];

const failures = [];
const notes = [];
const fail = (m) => { failures.push(m); };

const browser = await puppeteer.launch({
  executablePath: '/tmp/chromium',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'],
  headless: true,
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

const BASE = `http://127.0.0.1:${PORT}`;

// ---------- 1. Static asset sanity ----------
for (const f of ['robots.txt', 'sitemap.xml', 'site.webmanifest', 'favicon.svg', 'og-image.png', '404.html', '.nojekyll']) {
  if (!fs.existsSync(path.join(DIST, f))) fail(`missing built asset: ${f}`);
}
const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
if (!robots.includes('Sitemap:')) fail('robots.txt has no Sitemap directive');
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
for (const r of ROUTES) {
  if (!sitemapLocs.includes(r === '/' ? '/' : r)) fail(`sitemap missing route ${r}`);
}

// ---------- 2. Per-route link audit ----------
const seen = new Set();
for (const route of ROUTES) {
  await page.goto(BASE + route, { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 350));

  const audit = await page.evaluate(() =>
    [...document.querySelectorAll('a[href]')].map((a) => ({
      href: a.getAttribute('href'),
      text: (a.textContent || '').trim().slice(0, 60),
      target: a.getAttribute('target'),
      rel: a.getAttribute('rel'),
      visible: a.offsetParent !== null,
    })),
  );

  for (const l of audit) {
    const h = l.href;
    if (!h || h === '#' || h === 'javascript:void(0)') {
      fail(`${route}: empty/inert link "${l.text}"`);
      continue;
    }
    if (h.startsWith('tel:')) {
      if (!/^tel:\+17147786600$/.test(h)) fail(`${route}: unexpected tel link ${h}`);
      continue;
    }
    if (h.startsWith('mailto:')) {
      fail(`${route}: mailto link present despite no published email (${h})`);
      continue;
    }
    if (h.startsWith('http')) {
      const host = new URL(h).hostname;
      if (!ALLOWED_EXTERNAL.some((a) => host === a || host.endsWith('.' + a))) {
        fail(`${route}: unapproved external host ${host}`);
      }
      if (l.target === '_blank' && !(l.rel || '').includes('noopener')) {
        fail(`${route}: target=_blank without rel=noopener → ${h}`);
      }
      continue;
    }
    // Internal: confirm the path renders the app, not a blank shell.
    const pathOnly = h.split('#')[0];
    if (!pathOnly || pathOnly === '') continue;
    if (!seen.has(pathOnly)) {
      seen.add(pathOnly);
      const resp = await page.goto(new URL(pathOnly, BASE).href, { waitUntil: 'networkidle2' });
      const h1 = await page.evaluate(() => document.querySelector('h1')?.textContent?.trim() ?? '');
      if (resp.status() >= 400) fail(`internal link ${pathOnly} returned ${resp.status()}`);
      if (!h1) fail(`internal link ${pathOnly} rendered no h1`);
      await page.goto(BASE + route, { waitUntil: 'networkidle2' });
    }
  }
  notes.push(`${route.padEnd(16)} ${audit.length} links audited`);
}

// ---------- 3. Interaction tests ----------
async function go(route) {
  await page.goto(BASE + route, { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 300));
}

// 3a. Rooms filter
await go('/rooms');
const beforeFilter = await page.$$eval('article', (n) => n.length);
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button[role="tab"]')].find((x) =>
    x.textContent.includes('Discovery Tower'),
  );
  b?.click();
});
await new Promise((r) => setTimeout(r, 500));
const afterFilter = await page.$$eval('article', (n) => n.length);
if (afterFilter >= beforeFilter) fail(`rooms filter did not reduce results (${beforeFilter} → ${afterFilter})`);
else notes.push(`rooms filter      ${beforeFilter} → ${afterFilter} cards`);

// 3b. FAQ accordion
await go('/faq');
const faqInitial = await page.$eval('[id^="faq-panel-"]', (el) => getComputedStyle(el).gridTemplateRows);
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button[aria-expanded]')][1];
  b?.click();
});
await new Promise((r) => setTimeout(r, 500));
const faqAfter = await page.$eval('[id^="faq-panel-"]', (el) => getComputedStyle(el).gridTemplateRows);
if (faqInitial === faqAfter) fail('FAQ accordion did not change panel height');
else notes.push(`faq accordion     rows ${faqInitial} → ${faqAfter}`);

// 3c. FAQ search filters
await page.type('#faq-search', 'parking');
await new Promise((r) => setTimeout(r, 400));
const searchCount = await page.$$eval('[id^="faq-panel-"]', (n) => n.length);
if (searchCount === 0) fail('FAQ search returned no results for "parking"');
else notes.push(`faq search        "parking" → ${searchCount} results`);

// 3d. Gallery lightbox opens, advances, closes
await go('/gallery');
const galleryButtons = await page.$$eval('button[aria-label^="View larger"]', (n) => n.length);
if (galleryButtons === 0) fail('gallery has no openable tiles');
await page.click('button[aria-label^="View larger"]');
await new Promise((r) => setTimeout(r, 450));
const lightbox = () =>
  page.evaluate(() => !!document.querySelector('[role="dialog"][aria-label]:not([aria-label="Site menu"])'));
let dialog = (await lightbox()) ? true : null;
if (!dialog) fail('gallery lightbox did not open');
else {
  const captionSel = '[role="dialog"]:not([aria-label="Site menu"]) > div:last-child p:first-child';
  const firstCaption = await page.$eval(captionSel, (e) => e.textContent);
  await page.click('button[aria-label="Next image"]');
  await new Promise((r) => setTimeout(r, 400));
  const secondCaption = await page.$eval(captionSel, (e) => e.textContent);
  if (firstCaption === secondCaption) fail('gallery lightbox did not advance');
  await page.keyboard.press('Escape');
  await new Promise((r) => setTimeout(r, 350));
  dialog = (await lightbox()) ? true : null;
  if (dialog) fail('gallery lightbox did not close on Escape');
  else notes.push(`gallery lightbox  ${galleryButtons} tiles, advance + Escape ok`);
}

// 3e. Plan builder — full four-step flow produces a brief
await go('/plan');
await page.evaluate(() => localStorage.clear());
await go('/plan');
const pick = async (text) =>
  page.evaluate((t) => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim().startsWith(t));
    b?.click();
  }, text);

await pick('Family');
await pick('Continue');
await new Promise((r) => setTimeout(r, 250));
await pick('Two Queen Tower Room');
await pick('Continue');
await new Promise((r) => setTimeout(r, 250));
await pick('Around 3 PM');
await pick('Continue');
await new Promise((r) => setTimeout(r, 250));
await pick('Pools & waterslides');
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Build my brief'));
  b?.click();
});
await new Promise((r) => setTimeout(r, 600));
const briefHead = await page.evaluate(() =>
  [...document.querySelectorAll('p')].some((p) => p.textContent.includes('Arrival brief')),
);
const printBtn = await page.$('button ::-p-text(Print)');
const hasPrint = await page.evaluate(() =>
  [...document.querySelectorAll('button')].some((b) => b.textContent.includes('Print')),
);
if (!briefHead || !hasPrint) fail('plan builder did not produce a printable brief');
else notes.push('plan builder      4 steps → brief card with Print/Copy');

// 3f. Plan builder persists across reload (localStorage)
await page.reload({ waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 400));
const persisted = await page.evaluate(() => {
  const raw = localStorage.getItem('dlh-arrival-brief');
  return raw ? JSON.parse(raw) : null;
});
if (!persisted?.room) fail('plan answers were not persisted to localStorage');
else notes.push(`plan persistence  room="${persisted.room}" restored`);

// 3g. Map click-to-load renders an iframe
await go('/getting-here');
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) =>
    x.textContent.includes('Load interactive map'),
  );
  b?.click();
});
await new Promise((r) => setTimeout(r, 700));
const iframe = await page.$('iframe');
if (!iframe) fail('map click-to-load did not create an iframe');
else {
  const src = await page.$eval('iframe', (f) => f.getAttribute('src'));
  if (!src?.includes('google.com/maps')) fail(`map iframe src unexpected: ${src}`);
  else notes.push('map embed         click-to-load → google maps iframe');
}

// 3h. Mobile drawer opens and closes
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await go('/');
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find(
    (x) => x.getAttribute('aria-label') === 'Open menu',
  );
  b?.click();
});
await new Promise((r) => setTimeout(r, 550));
let drawerOpen = await page.evaluate(() => {
  const d = document.getElementById('mobile-menu');
  return d ? !d.className.includes('pointer-events-none') : false;
});
if (!drawerOpen) fail('mobile drawer did not open');
else {
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(
      (x) => x.getAttribute('aria-label') === 'Close menu',
    );
    b?.click();
  });
  await new Promise((r) => setTimeout(r, 550));
  drawerOpen = await page.evaluate(() => {
    const d = document.getElementById('mobile-menu');
    return d ? !d.className.includes('pointer-events-none') : false;
  });
  if (drawerOpen) fail('mobile drawer did not close');
  else notes.push('mobile drawer     open + close ok');
}

// 3i. 404 route renders the branded page
await page.setViewport({ width: 1440, height: 900 });
await go('/definitely-not-a-page');
const notFound = await page.evaluate(() => document.querySelector('h1')?.textContent ?? '');
if (!notFound.includes('corridor')) fail(`404 route rendered "${notFound}"`);
else notes.push('404 route         branded not-found page');

// 3j. Head metadata per route
await go('/rooms');
const meta = await page.evaluate(() => ({
  title: document.title,
  desc: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
  canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
  robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '',
}));
if (!meta.title.includes('Rooms')) fail(`route title not updated: ${meta.title}`);
if (!meta.canonical.endsWith('/rooms')) fail(`canonical not updated: ${meta.canonical}`);
if (!meta.desc || meta.desc.length < 60) fail('route description too short');
else notes.push(`head metadata     "${meta.title.slice(0, 46)}…"`);

await browser.close();
server.close();

// ---------- report ----------
console.log('\n──── LINK & INTERACTION AUDIT ────');
for (const n of notes) console.log('  ✓ ' + n);
console.log(`\n  ${seen.size} distinct internal paths resolved`);
if (failures.length) {
  console.log('\n──── FAILURES ────');
  for (const f of failures) console.log('  ✗ ' + f);
  process.exitCode = 1;
} else {
  console.log('\n  All checks passed.\n');
}
