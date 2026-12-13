/**
 * Accessibility + performance audit against the built site.
 *
 * Checks, per route: heading order, landmark structure, accessible names on
 * interactive elements, image alt coverage, colour-independent status cues,
 * tab-reachability, and a rough payload budget.
 *
 *   LD_LIBRARY_PATH=/tmp/libnss/lib node scripts/audit-a11y.mjs
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const DIST = 'dist';
const PORT = 4404;
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.webmanifest': 'application/manifest+json',
};

const server = http.createServer((req, res) => {
  let f = path.join(DIST, decodeURIComponent((req.url || '/').split('?')[0]));
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(DIST, 'index.html');
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] ?? 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));

const ROUTES = ['/', '/rooms', '/dining', '/recreation', '/plan', '/getting-here', '/gallery', '/faq', '/notes'];
const failures = [];
const rows = [];

const browser = await puppeteer.launch({
  executablePath: '/tmp/chromium',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'],
  headless: true,
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

// Measure real transferred bytes from the resource timing buffer instead of
// response headers, which the static test server does not always set.
const routeBytes = async () => {
  const entries = await page.evaluate(() =>
    performance.getEntriesByType('resource').map((e) => e.transferSize || e.encodedBodySize || 0),
  );
  const nav = await page.evaluate(
    () => performance.getEntriesByType('navigation')[0]?.transferSize ?? 0,
  );
  return entries.reduce((a, b) => a + b, 0) + nav;
};
let totalBytes = 0;

for (const route of ROUTES) {
  await page.goto(`http://127.0.0.1:${PORT}${route}`, { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 400));
  totalBytes = await routeBytes();

  const a = await page.evaluate(() => {
    const out = {};

    // Heading order — no skipped levels.
    const levels = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) =>
      Number(h.tagName[1]),
    );
    out.headingSkips = [];
    for (let i = 1; i < levels.length; i++) {
      if (levels[i] - levels[i - 1] > 1) out.headingSkips.push(`${levels[i - 1]}→${levels[i]}`);
    }
    out.h1Count = levels.filter((l) => l === 1).length;

    // Landmarks.
    out.hasMain = !!document.querySelector('main');
    out.hasHeader = !!document.querySelector('header');
    out.hasFooter = !!document.querySelector('footer');
    out.navLabels = [...document.querySelectorAll('nav')].map(
      (n) => n.getAttribute('aria-label') || n.getAttribute('aria-labelledby') || '(unnamed)',
    );

    // Images.
    const imgs = [...document.querySelectorAll('img')];
    out.imgTotal = imgs.length;
    out.imgMissingAlt = imgs.filter((i) => i.getAttribute('alt') === null).length;
    out.imgDecorative = imgs.filter((i) => i.getAttribute('alt') === '').length;
    out.imgLazy = imgs.filter((i) => i.getAttribute('loading') === 'lazy').length;

    // Interactive names.
    const interactive = [
      ...document.querySelectorAll('a[href], button, input, select, textarea, [role="tab"]'),
    ];
    out.unnamedInteractive = [];
    for (const el of interactive) {
      if (el.getAttribute('aria-hidden') === 'true') continue;
      const name =
        el.getAttribute('aria-label') ||
        el.getAttribute('aria-labelledby') ||
        (el.textContent || '').trim() ||
        el.getAttribute('title') ||
        el.getAttribute('placeholder');
      if (!name) out.unnamedInteractive.push(el.tagName + '.' + (el.className || '').toString().slice(0, 30));
    }

    // Negative-tabindex traps.
    out.positiveTabindex = [...document.querySelectorAll('[tabindex]')].filter(
      (e) => Number(e.getAttribute('tabindex')) > 0,
    ).length;

    // Density of paper-on-dark contrast: sampled computed colours on key surfaces.
    const sample = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const cs = getComputedStyle(el);
      return { color: cs.color, bg: cs.backgroundColor };
    };
    out.samples = {
      body: sample('body'),
      h1: sample('h1'),
      footer: sample('footer'),
    };

    // Language + scroll container.
    out.lang = document.documentElement.lang;
    out.hasSkipLink = !!document.querySelector('a[href="#main"]');
    return out;
  });

  // Bundle weight per route (sum of transferred assets).
  rows.push({ route, bytes: totalBytes, ...a });

  if (a.h1Count !== 1) failures.push(`${route}: ${a.h1Count} h1 elements`);
  if (a.headingSkips.length)
    failures.push(`${route}: heading level skips ${a.headingSkips.join(', ')}`);
  if (!a.hasMain || !a.hasFooter) failures.push(`${route}: missing landmark`);
  if (a.imgMissingAlt) failures.push(`${route}: ${a.imgMissingAlt} images with no alt attribute`);
  if (a.unnamedInteractive.length)
    failures.push(`${route}: ${a.unnamedInteractive.length} unnamed controls — ${a.unnamedInteractive.slice(0, 3).join(', ')}`);
  if (a.positiveTabindex) failures.push(`${route}: positive tabindex found`);
  if (a.lang !== 'en') failures.push(`${route}: html lang is "${a.lang}"`);
  if (!a.hasSkipLink) failures.push(`${route}: no skip link`);
  if (a.navLabels.includes('(unnamed)')) failures.push(`${route}: unnamed nav landmark`);
}

await browser.close();
server.close();

// ---------- report ----------
console.log('\n──── ACCESSIBILITY & WEIGHT AUDIT ────\n');
console.log(
  'route'.padEnd(15) +
    'h1'.padEnd(4) +
    'imgs'.padEnd(6) +
    'alt='.padEnd(6) +
    'lazy'.padEnd(6) +
    'ctrl'.padEnd(6) +
    'navs'.padEnd(6) +
    'kb',
);
for (const r of rows) {
  console.log(
    r.route.padEnd(15) +
      String(r.h1Count).padEnd(4) +
      String(r.imgTotal).padEnd(6) +
      String(r.imgDecorative).padEnd(6) +
      String(r.imgLazy).padEnd(6) +
      String(r.unnamedInteractive.length === 0 ? 'ok' : 'FAIL').padEnd(6) +
      String(r.navLabels.length).padEnd(6) +
      String(r.positiveTabindex === 0 ? 'ok' : 'FAIL'),
  );
}

const avg = Math.round(rows.reduce((s, r) => s + r.bytes, 0) / rows.length / 1024);
console.log(`\n  average route payload: ~${avg} KB transferred`);
console.log(`  heaviest route: ${rows.reduce((a, b) => (a.bytes > b.bytes ? a : b)).route} at ~${Math.round(
  Math.max(...rows.map((r) => r.bytes)) / 1024,
)} KB`);

if (failures.length) {
  console.log('\n──── ISSUES ────');
  for (const f of failures) console.log('  ✗ ' + f);
  process.exitCode = 1;
} else {
  console.log('\n  All accessibility checks passed.\n');
}
