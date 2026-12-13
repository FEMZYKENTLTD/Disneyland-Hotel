/**
 * Section-by-section capture: scrolls in viewport-height steps and grabs each
 * frame, so reveals have genuinely entered the viewport before capture.
 *
 *   LD_LIBRARY_PATH=/tmp/libnss/lib node scripts/qa-shots.mjs / 1440 qa/shots
 */
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const ROUTE = process.argv[2] || '/';
const WIDTH = Number(process.argv[3] || 1440);
const OUT = process.argv[4] || 'qa/shots';
const HEIGHT = Number(process.env.QA_H || (WIDTH < 600 ? 844 : 900));
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: '/tmp/chromium',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--hide-scrollbars'],
  headless: true,
});
const page = await browser.newPage();
await page.setViewport({
  width: WIDTH,
  height: HEIGHT,
  deviceScaleFactor: WIDTH < 600 ? 2 : 1,
  isMobile: WIDTH < 600,
  hasTouch: WIDTH < 600,
});
await page.goto('http://127.0.0.1:5180' + ROUTE, { waitUntil: 'networkidle2', timeout: 60000 });
await new Promise((r) => setTimeout(r, 900));

const total = await page.evaluate(() => document.documentElement.scrollHeight);
const frames = Math.ceil(total / HEIGHT);
let i = 0;
for (let y = 0; y < total; y += HEIGHT, i++) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await new Promise((r) => setTimeout(r, 700));
  const slug = `${WIDTH}-${String(i).padStart(2, '0')}-y${y}.png`;
  await page.screenshot({ path: path.join(OUT, slug) });
  console.log(slug);
}
await browser.close();
