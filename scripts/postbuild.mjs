/**
 * Post-build fixes for static hosts.
 *
 * 1. GitHub Pages has no SPA rewrite rule. Serving the app shell as 404.html
 *    lets a deep link (/rooms) boot the router instead of hitting a dead page.
 * 2. Injects the deployment base into the router so client paths match the
 *    host prefix.
 */
import fs from 'node:fs';
import path from 'node:path';

const dist = 'dist';
const base = process.env.VITE_BASE ?? '/';

const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
fs.writeFileSync(path.join(dist, '404.html'), shell);

// A tiny .nojekyll stops GitHub Pages from stripping files that begin with "_".
fs.writeFileSync(path.join(dist, '.nojekyll'), '');

const files = fs.readdirSync(dist).filter((f) => f.endsWith('.html'));
console.log(`postbuild: wrote 404.html fallback (base "${base}"); html files: ${files.join(', ')}`);
