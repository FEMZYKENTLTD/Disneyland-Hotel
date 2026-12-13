# Disneyland Hotel — Independent Guest Guide

A complete, production-built static website for **Disneyland Hotel, 1150 Magic Way, Anaheim, CA 92802**.

Designed and built by **KERIFEM DIGITAL VENTURES** as a *proposed commercial solution*. It is **not** a confirmed commission, and it is **not** affiliated with, endorsed by, or produced in association with the hotel or its parent company.

---

## 1. What this is

An independent reference site for a prospective guest of the hotel. It answers the questions that actually determine whether someone books: *what is the building like, what are the rooms, what can we eat, where do we swim, how far is the gate, and who do I call?*

It is a **pure front end**. There is no backend, no database, no authentication, no payment processing and no third-party service requiring an account. Nothing on the site takes a reservation, and it never pretends to.

| | |
|---|---|
| **Business** | Disneyland Hotel |
| **Category** | Resort hotel · listing label “5-star hotel” |
| **Address** | 1150 Magic Way, Anaheim, CA 92802, United States |
| **Telephone** | (714) 778-6600 |
| **Check-in / out** | 3:00 PM / 11:00 AM |
| **Rating** | 4.6 from 11,996 Google reviews |
| **Verified on** | 13 December 2026 |

Full provenance, including every detail that could **not** be verified, is in [`/notes`](src/pages/Notes.tsx) on the site and in §8 of this document.

---

## 2. Stack

| Concern | Choice |
|---|---|
| Framework | React 19 + TypeScript 5.9 |
| Build | Vite 8 (Rolldown) |
| Styling | Tailwind CSS 4 (CSS-first `@theme` configuration) |
| Routing | React Router 7 (client-side, code-split per route) |
| Icons | Lucide React |
| Motion | CSS transitions + IntersectionObserver + one keyframe (no animation library) |
| Type | Fraunces (display) + Instrument Sans (text), self-hosted via `@fontsource-variable` |
| Images | Sharp-built WebP, three widths per subject, inlined blur placeholders |

**Zero runtime third-party requests.** Fonts, images, icons and styles are all bundled. The only external request the site can make is the Google Maps embed, and only after the visitor clicks “Load interactive map”.

---

## 3. Getting started

```bash
# Node 20.19+ or 22.12+ required (Vite 8)
npm install
npm run dev          # http://localhost:5173
```

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server with HMR |
| `npm run build` | Type-check → production build → SPA 404 fallback |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run typecheck` | `tsc -b` only |
| `npm run lint` | ESLint 9 flat config |
| `npm run images` | Regenerate the responsive WebP library |
| `npm run build:gh` | Build for a GitHub Pages project sub-path |

---

## 4. Architecture

```
src/
├─ data/                ← the single source of truth (see §8)
│  ├─ business.ts       ← verified record, amenities, verification ledger
│  ├─ rooms.ts          ← six room / villa types
│  ├─ dining.ts         ← three on-site venues
│  └─ experiences.ts    ← pools, slides, proximity
├─ lib/
│  ├─ media.ts          ← hashed asset registry, srcSet + blur helpers
│  ├─ hooks.ts          ← scroll lock, escape, copy, localStorage, media query
│  └─ useSeo.ts         ← per-route document head
├─ components/
│  ├─ ui/               ← Figure, Reveal, Section, Rating, Icon
│  ├─ Header.tsx        ← sticky nav + inert mobile drawer
│  ├─ Hero.tsx          ← scroll-driven parallax, CSS entrance choreography
│  ├─ PageHero.tsx      ← arched interior opener
│  ├─ MapPanel.tsx      ← click-to-load Google Maps embed
│  └─ home/             ← nine composed homepage sections
├─ pages/               ← nine routes, each lazy-loaded
└─ styles.css           ← design tokens, component classes, print stylesheet
```

**Design system.** Colours, type scale, easing curves and shadows are declared once in `@theme` inside `src/styles.css` and consumed as Tailwind utilities (`bg-ink-950`, `text-brass-300`, `text-display`). There are no scattered hex values in components.

**Data / presentation split.** Nothing factual is typed inside a component. Pages read from `src/data/*`, so correcting a business fact is a one-line change in one file.

---

## 5. Routes

| Path | Page | Purpose |
|---|---|---|
| `/` | Home | Nine-section narrative: hero → standfirst → towers → recreation → dining → location → ratings → plan teaser → CTA |
| `/rooms` | Stay | Six room types with filter + expandable detail, villa layouts, enquiry CTA |
| `/dining` | Dining | Three venues; explicit “published vs not published” disclosure |
| `/recreation` | Pools & Play | Six recreation entries, four-image gallery band, amenity register |
| `/plan` | Plan | Four-step arrival-brief builder → printable / copyable brief |
| `/getting-here` | Getting Here | Map, address, walking distances, parking, telephone |
| `/gallery` | Gallery | 14-frame filtered grid with keyboard-navigable lightbox |
| `/faq` | Questions | 15 answers, searchable and filterable |
| `/notes` | Verified Details | Verification ledger, method, editorial policy, disclosure |
| `*` | 404 | Branded not-found page (noindex) |

---

## 6. Interaction inventory

Every interaction is real and frontend-only.

- **Mobile drawer** — opens/closes, scroll-locked, `inert` when closed, Escape to dismiss.
- **Rooms filter** — filters by tower; card details expand with a grid-rows transition.
- **Gallery lightbox** — opens, ←/→ / arrow keys, Escape to close, counter, captions.
- **FAQ** — accordion + live text search + topic filter, with empty state.
- **Plan builder** — four steps, validation, progress rail, generated brief, `localStorage` persistence, copy-to-clipboard, `window.print()`, reset.
- **Map** — click-to-load Google Maps iframe; no third-party script runs before the click.
- **Copy address** — clipboard with `execCommand` fallback.
- **Sticky header** — transparent over the home hero, solid on interior routes.

---

## 7. Quality control

All checks were run against the **production build** (`dist/`) served over HTTP.

### Build & static analysis

```
npm run build      ✓  tsc -b clean, vite build clean, 404.html + .nojekyll emitted
npm run typecheck  ✓  strict, noUncheckedIndexedAccess, noUnusedLocals
npm run lint       ✓  eslint 9, zero warnings, zero errors
```

### Link & interaction audit — `scripts/verify.mjs`

```
  ✓ /                56 links audited
  ✓ /rooms           47 links audited
  ✓ /dining          44 links audited
  ✓ /recreation      37 links audited
  ✓ /plan            38 links audited
  ✓ /getting-here    42 links audited
  ✓ /gallery         37 links audited
  ✓ /faq             49 links audited
  ✓ /notes           39 links audited
  ✓ rooms filter      6 → 3 cards
  ✓ faq accordion     rows 105.984px → 0px
  ✓ faq search        "parking" → 1 results
  ✓ gallery lightbox  14 tiles, advance + Escape ok
  ✓ plan builder      4 steps → brief card with Print/Copy
  ✓ plan persistence  room="two-queen-tower-room" restored
  ✓ map embed         click-to-load → google maps iframe
  ✓ mobile drawer     open + close ok
  ✓ 404 route         branded not-found page
  ✓ head metadata     per-route title + canonical + description

  9 distinct internal paths resolved
  All checks passed.
```

The audit additionally asserts: every external link is on an allowlist (`google.com`, `maps.app.goo.gl`, `disneyland.disney.go.com`); every `target="_blank"` carries `rel="noopener"`; there are **no `mailto:` links**, because the listing publishes no email address; and every internal `href` renders a page with a real `<h1>`.

### Accessibility & weight audit — `scripts/audit-a11y.mjs`

```
route          h1  imgs  alt=  lazy  ctrl  navs  kb
/              1   17    8     9     ok    5     ok
/rooms         1   18    9     9     ok    6     ok
/dining        1   8     4     4     ok    6     ok
/recreation    1   10    5     5     ok    6     ok
/plan          1   2     1     1     ok    6     ok
/getting-here  1   2     1     1     ok    6     ok
/gallery       1   30    15    15    ok    6     ok
/faq           1   2     1     1     ok    6     ok
/notes         1   2     1     1     ok    6     ok

  All accessibility checks passed.
```

The `alt=` column counts images carrying `alt=""` — these are the `aria-hidden`
blur placeholders behind each photograph, which is the correct treatment for a
purely decorative image. Every content image has descriptive alt text.

Checks: exactly one `<h1>` per page, no skipped heading levels, `main`/`header`/`footer` landmarks, every `<nav>` named, every interactive element has an accessible name, no positive `tabindex`, `lang="en"`, skip link present, and no image lacking an `alt` attribute (decorative images carry `alt=""`).

### Responsive testing

20 route × viewport combinations (1440×900 and 390×844 @2× DPR) captured with `scripts/qa.mjs`:

```
desktop  /               h=8512  words=1210  imgs=17 (decor 8)  ✓
desktop  /rooms          h=4895  words=816   imgs=18 (decor 9)  ✓
desktop  /dining         h=4251  words=532   imgs=8  (decor 4)  ✓
desktop  /recreation     h=3570  words=467   imgs=10 (decor 5)  ✓
desktop  /plan           h=2708  words=394   imgs=2  (decor 1)  ✓
desktop  /getting-here   h=3330  words=493   imgs=2  (decor 1)  ✓
desktop  /gallery        h=3052  words=428   imgs=30 (decor 15) ✓
desktop  /faq            h=2762  words=926   imgs=2  (decor 1)  ✓
desktop  /notes          h=4114  words=803   imgs=2  (decor 1)  ✓
desktop  /404            h=1324  words=237   imgs=1  (decor 1)  ✓
mobile   (same ten routes)                                        ✓
```

Each row asserts: zero horizontal overflow, zero broken images, zero console
errors, zero failed requests, exactly one `<h1>`, and no empty `href`.

### Payload

| Metric | Value |
|---|---|
| Initial JS (gzip) | ~103 KB |
| CSS (gzip) | ~14 KB |
| Fonts | 3 self-hosted WOFF2, latin subset only |
| Homepage transferred | ~1.3 MB (image-heavy, by design) |
| Average route | ~975 KB |
| Total image library | 4.75 MB across 54 files (route-split, lazy) |

---

## 8. Verified business details

Every business fact on the site traces to one of two sources, both read on **13 December 2026**:

1. **The Google Maps listing** — <https://maps.app.goo.gl/Ae3XGZy8LTtEMysj9>
2. **The official property page** linked from that listing — <https://disneyland.disney.go.com/hotels/disneyland-hotel/>

### Confirmed

| Field | Value | Source |
|---|---|---|
| Name | Disneyland Hotel | Listing title |
| Category | 5-star hotel · resort hotel | Listing taxonomy |
| Address | 1150 Magic Way, Anaheim, CA 92802 | Listing |
| Plus code | R35F+GG Anaheim, California | Listing |
| Located in | Disneyland Park | Listing |
| Coordinates | 33.8087505, −117.9262209 | Listing |
| Telephone | (714) 778-6600 | Listing (`tel:` link) |
| Website | disneyland.disney.go.com/hotels/disneyland-hotel | Listing |
| Check-in / out | 3:00 PM / 11:00 AM | Listing |
| Rating | 4.6 · 11,996 reviews | Listing |
| Tripadvisor | 4.2/5 · 3,813 reviews | Via Google Hotels |
| Tags | LGBTQ+ friendly | Listing |
| Amenities | 14 categories | Listing panel |
| On-site venues | Goofy's Kitchen; Trader Sam's Enchanted Tiki Bar; Tangaroa Terrace Tropical Bar & Grill | Listing directory |
| Towers | Adventure, Fantasy, Frontier | Official page |
| Villa tower | Discovery Tower | Official page |
| Pools | 2 Monorail waterslides; E-Ticket and D-Ticket pools; Mickey and Minnie spas; Villas pool with Steamboat Willie splash pad | Official page |
| Club lounge | High Key Club | Official page |
| Villa layouts | Duo Studio, Deluxe Studio, 1–3 Bedroom Villa | Official page |
| Walk to park | Within 15 minutes | Listing summary |

### Deliberately absent

These were **not** published on the listing, so they do **not** appear anywhere on the site:

- Nightly room rates (Google shows live third-party rates that change daily)
- Closing times for any venue
- Email address or postal correspondence address
- Parking tariffs
- Early check-in / late check-out policy
- Menus or item pricing
- Character-dining schedules

Each of these is called out explicitly in the UI — see the “Published on the listing / Not published” panels on `/dining` and the ledger on `/notes` — rather than quietly omitted.

---

## 9. Deployment

The build is a fully static `dist/` of ~7 MB (4.75 MB of which is the photo library). `base` is configurable so the same source deploys to a root host or a sub-path.

### GitHub Pages (primary)

Already wired in `.github/workflows/deploy-pages.yml`. The only manual step is
switching the source on once:

> **Repository → Settings → Pages → Build and deployment → Source: GitHub Actions**

From then on every push to `main` builds, type-checks, lints and publishes.

To build a Pages bundle locally:

```bash
npm run build:gh          # VITE_BASE=/Disneyland-Hotel/
```

`postbuild.mjs` copies `index.html` to `404.html` — so a deep link such as
`/Disneyland-Hotel/rooms` boots the router on Pages, which has no SPA rewrite
rule — and writes `.nojekyll` so nothing prefixed with `_` is stripped.

This sub-path build was verified end-to-end against a server that mimics GitHub
Pages' 404 behaviour:

```
200  /Disneyland-Hotel/          → "Wake up inside the story."   0 broken images
404  /Disneyland-Hotel/rooms     → "Six ways to sleep above…"    0 broken images
404  /Disneyland-Hotel/plan      → "Four questions. One page…"   0 broken images
404  /Disneyland-Hotel/notes     → "Every claim, accounted for." 0 broken images
```

### Netlify (secondary)

`netlify.toml` is committed: build command, publish directory, SPA redirect, immutable asset caching and security headers.

```bash
npm run build
# drag dist/ into Netlify, or connect the repo
```

### Vercel (optional)

`vercel.json` is committed: framework detection, SPA rewrite, cache and security headers.

```bash
npm run build
vercel deploy
```

### Any other host

Serve `dist/` as static files. Route unknown paths to `index.html` (SPA fallback).

---

## 10. Known limitations

1. **No booking.** By design and by brief. Bookings happen on the telephone or the official site; the UI says so at every decision point.
2. **Ratings and review counts are a snapshot** from 13 December 2026 and will drift. The `/notes` page dates them; a production deployment should schedule a quarterly re-verification.
3. **Opening times are partial.** The listing publishes the *next* opening time only. Closing times, seasonal schedules and reservation policies are flagged as unknown rather than guessed.
4. **Photography is illustrative.** Photographs represent the property and its named venues, but individual room assignments, views and finishes vary. The gallery says so.
5. **Map embed needs a click.** Deliberate: it keeps third-party cookies off the page until the visitor asks. It also means the map is not visible in the initial screenshot or in a no-JS view.
6. **Print styling targets the brief.** `@media print` is tuned to output only the generated arrival brief on `/plan`; other pages print as-is.
7. **Browser support.** Evergreen browsers (Chrome/Edge 111+, Safari 16.4+, Firefox 128+) — the stylesheet uses `color-mix()`, `:has()` and CSS nesting via Tailwind 4.

---

## 11. Handover checklist

- [x] Complete source, no TODOs or placeholder pages
- [x] Prop-complete typed data layer; business facts in one file
- [x] Type-check, lint and production build clean
- [x] Link audit, interaction tests, accessibility audit, responsive sweep
- [x] SEO: per-route title/description/canonical, Open Graph, Twitter card, JSON-LD `Hotel` + `WebSite`, `sitemap.xml`, `robots.txt`
- [x] Favicon set (SVG + 32px + 180px + 192px + 512px), `site.webmanifest`, 1200×630 social card
- [x] Deployment config for GitHub Pages, Netlify and Vercel
- [x] README with setup, architecture, QC results, provenance and limitations
- [x] Independent-business disclaimer on every page footer and in `/notes`
- [ ] Custom domain — **not purchased**, per the brief
- [x] GitHub Actions CI + Pages deploy workflows committed
- [ ] Live deployment URL — blocked: the token in this environment can push to the
      existing repo but cannot create repositories or enable Pages via the API
      (both return `403 Resource not accessible by integration`). Enable
      **Settings → Pages → Source: GitHub Actions** on the repo and the
      next push to `main` publishes automatically.

---

## 12. Licence & attribution

Site design and code © 2026 **KERIFEM DIGITAL VENTURES**.

“Disneyland Hotel”, “Disneyland”, “Downtown Disney”, “Goofy's Kitchen”, “Trader Sam's Enchanted Tiki Bar” and “Tangaroa Terrace” are trade names of their respective owners and are used here only to identify the business described. Photography is used illustratively. This project is an unsolicited proposal and is not an official publication.
