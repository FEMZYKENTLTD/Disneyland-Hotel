/**
 * Visual QA harness.
 *
 * Captures the running dev/preview server at several viewports so layout,
 * typography and imagery can be checked by eye. Not part of the shipped site.
 *
 *   LD_LIBRARY_PATH=/tmp/libnss/lib node scripts/qa.mjs [url] [outDir]
 */
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.argv[2] || 'http://127.0.0.1:5180';
const OUT = process.argv[3] || 'qa';
fs.mkdirSync(OUT, { recursive: true });

const ROUTES = [
  ['home', '/'],
  ['rooms', '/rooms'],
  ['dining', '/dining'],
  ['recreation', '/recreation'],
  ['plan', '/plan'],
  ['getting-here', '/getting-here'],
  ['gallery', '/gallery'],
  ['faq', '/faq'],
  ['notes', '/notes'],
  ['404', '/does-not-exist'],
];

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1 },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const only = process.env.QA_ONLY;
const routes = only ? ROUTES.filter(([n]) => only.split(',').includes(n)) : ROUTES;
const vps = process.env.QA_VP ? process.env.QA_VP.split(',') : Object.keys(VIEWPORTS);

const browser = await puppeteer.launch({
  executablePath: '/tmp/chromium',
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--font-render-hinting=none',
    '--force-color-profile=srgb',
    '--hide-scrollbars',
  ],
  headless: true,
});

const report = [];

for (const vp of vps) {
  const viewport = VIEWPORTS[vp];
  const page = await browser.newPage();
  await page.setViewport(viewport);

  const consoleErrors = [];
  const failedRequests = [];
  page.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(m.text());
  });
  page.on('pageerror', (e) => consoleErrors.push('PAGEERROR: ' + e.message));
  page.on('requestfailed', (r) => failedRequests.push(r.url()));

  for (const [name, route] of routes) {
    consoleErrors.length = 0;
    failedRequests.length = 0;
    const url = BASE + route;
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
    // Trigger every whileInView reveal by walking the page.
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.8);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 55));
      }
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((r) => setTimeout(r, 450));
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 650));

    const metrics = await page.evaluate(() => {
      const de = document.documentElement;
      const overflow = de.scrollWidth - de.clientWidth;
      // An image is only a defect when the alt attribute is absent entirely.
      // alt="" on an aria-hidden blur placeholder is intentional and correct.
      const imgsAll = [...document.querySelectorAll('img')];
      const badAlt = imgsAll.filter((i) => i.getAttribute('alt') === null).length;
      const decorative = imgsAll.filter((i) => i.getAttribute('alt') === '').length;
      const h1s = [...document.querySelectorAll('h1')].map((h) => h.textContent?.trim());
      const brokenImgs = imgsAll.filter((i) => i.complete && i.naturalWidth === 0).length;
      const links = [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));
      const h2 = [...document.querySelectorAll('h2')].length;
      const bodyText = document.body.innerText;
      return {
        height: de.scrollHeight,
        overflow,
        badAlt,
        h1s,
        imgCount: imgsAll.length,
        decorative,
        brokenImgs,
        hrefs: links,
        h2,
        words: bodyText.trim().split(/\s+/).length,
        hasEmptyHash: links.some((h) => h === '#' || h === ''),
      };
    });

    await page.screenshot({
      path: path.join(OUT, `${vp}-${name}.png`),
      fullPage: true,
    });

    report.push({
      viewport: vp,
      route,
      ...metrics,
      hrefs: undefined,
      consoleErrors: [...consoleErrors],
      failedRequests: [...failedRequests],
      hrefCount: metrics.hrefs.length,
      distinctHrefs: [...new Set(metrics.hrefs)],
    });
    process.stdout.write(`  ${vp} ${route}\n`);
  }
  await page.close();
}

await browser.close();
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));

// Console summary
console.log('\n===== SUMMARY =====');
for (const r of report) {
  const flags = [];
  if (r.overflow > 1) flags.push(`OVERFLOW ${r.overflow}px`);
  if (r.badAlt) flags.push(`NO-ALT ${r.badAlt}`);
  if (r.brokenImgs) flags.push(`BROKEN-IMG ${r.brokenImgs}`);
  if (r.consoleErrors.length) flags.push(`CONSOLE ${r.consoleErrors.length}`);
  if (r.failedRequests.length) flags.push(`REQFAIL ${r.failedRequests.length}`);
  if (r.h1s.length !== 1) flags.push(`H1-COUNT ${r.h1s.length}`);
  if (r.hasEmptyHash) flags.push('EMPTY-HASH');
  console.log(
    `${r.viewport.padEnd(8)} ${r.route.padEnd(18)} h=${String(r.height).padEnd(6)} words=${String(r.words).padEnd(4)} imgs=${String(r.imgCount).padEnd(3)}(decor ${String(r.decorative).padEnd(2)}) ${flags.length ? '⚠ ' + flags.join(' | ') : '✓'}`,
  );
}
if (process.env.QA_VERBOSE) console.log(JSON.stringify(report, null, 2));
