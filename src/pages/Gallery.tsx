import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { media, srcSetFor, blurFor, sizeFor } from '../lib/media';
import { Reveal } from '../components/ui/Reveal';
import { useEscape, useScrollLock } from '../lib/hooks';
import { useSeo } from '../lib/useSeo';
import { photoCount } from '../data/business';

interface Shot {
  name: string;
  alt: string;
  caption: string;
  group: 'Towers' | 'Pools' | 'Rooms' | 'Dining' | 'Around the resort';
  wide?: boolean;
}

const shots: Shot[] = [
  {
    name: 'resort-evening',
    alt: 'The resort at dusk: two powder-blue towers above a lit turquoise pool, the Monorail waterslide and palms.',
    caption: 'The recreation deck at dusk, framed by Adventure and Fantasy towers.',
    group: 'Pools',
    wide: true,
  },
  {
    name: 'fantasy-tower',
    alt: 'The Fantasy Tower entrance sign with a blue Dumbo mural, palms and the blue curtain-wall tower behind.',
    caption: 'The Fantasy Tower approach, named for one of the park’s original lands.',
    group: 'Towers',
    wide: true,
  },
  {
    name: 'room-castle-wall',
    alt: 'A carved wooden castle mural glowing above two queen beds.',
    caption: 'The Sleeping Beauty Castle headboard, illuminated above two queen beds.',
    group: 'Rooms',
  },
  {
    name: 'monorail-slide',
    alt: 'A guest splashing into the pool beneath a yellow and white monorail-shaped waterslide.',
    caption: 'One of the two Monorail waterslides, straight into the pool.',
    group: 'Pools',
  },
  {
    name: 'trader-sams',
    alt: 'The interior of Trader Sam’s Enchanted Tiki Bar with a carved totem and backlit aquarium.',
    caption: 'Trader Sam’s Enchanted Tiki Bar, on the ground floor.',
    group: 'Dining',
    wide: true,
  },
  {
    name: 'night-pool',
    alt: 'The freeform pool glowing turquoise at night, ringed by lantern-lit palms.',
    caption: 'The pool after dark, with the lantern line lit along the deck.',
    group: 'Pools',
  },
  {
    name: 'room-studio-desk',
    alt: 'A studio interior with a marble-topped desk, illuminated mirror and teal banquette.',
    caption: 'A studio interior — marble desk, illuminated mirror, teal banquette.',
    group: 'Rooms',
  },
  {
    name: 'goofys-buffet',
    alt: 'The buffet counter at Goofy’s Kitchen, with stone mosaic walls and cereal dispensers.',
    caption: 'Goofy’s Kitchen, the busiest of the three listed restaurants.',
    group: 'Dining',
  },
  {
    name: 'tower-signature',
    alt: 'The Disneyland Hotel entrance sign, a blue spire with the hotel crest and Tinker Bell.',
    caption: 'The entrance spire on Magic Way.',
    group: 'Towers',
  },
  {
    name: 'high-key-club',
    alt: 'The High Key Club lounge with mid-century banquettes and a music mural.',
    caption: 'High Key Club — the club-level concierge lounge.',
    group: 'Rooms',
    wide: true,
  },
  {
    name: 'downtown-disney',
    alt: 'The Downtown Disney District walkway with Art Deco buildings and palms.',
    caption: 'Downtown Disney, steps from the lobby.',
    group: 'Around the resort',
    wide: true,
  },
  {
    name: 'pool-aerial',
    alt: 'An elevated view across the resort pools, deck chairs and gardens.',
    caption: 'Looking down across the pool deck and gardens.',
    group: 'Pools',
  },
  {
    name: 'tangaroa-terrace',
    alt: 'The gabled entrance to Tangaroa Terrace, with carved tiki masks on a yellow façade.',
    caption: 'Tangaroa Terrace Tropical Bar & Grill.',
    group: 'Dining',
  },
  {
    name: 'park-castle',
    alt: 'Sleeping Beauty Castle at dusk, lit pink and blue above the moat.',
    caption: 'Sleeping Beauty Castle — a 15-minute walk from the lobby.',
    group: 'Around the resort',
    wide: true,
  },
];

const GROUPS = ['All', 'Towers', 'Pools', 'Rooms', 'Dining', 'Around the resort'] as const;

export default function Gallery() {
  useSeo({
    title: 'Gallery',
    description:
      'A photographic walk through Disneyland Hotel, Anaheim: the towers, the Monorail waterslides, rooms and suites, the three on-site restaurants, and the Downtown Disney approach.',
    path: '/gallery',
  });

  const [filter, setFilter] = useState<(typeof GROUPS)[number]>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const visible = filter === 'All' ? shots : shots.filter((s) => s.group === filter);
  const active = openIndex === null ? null : visible[openIndex] ?? null;

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % visible.length)),
    [visible.length],
  );
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i - 1 + visible.length) % visible.length)),
    [visible.length],
  );

  useScrollLock(active !== null);
  useEscape(active !== null, close);

  useEffect(() => {
    if (active && closeRef.current) closeRef.current.focus();
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, next, prev]);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            The property,
            <span className="italic"> frame by frame.</span>
          </>
        }
        lede={`A curated walk through the hotel itself — the towers, the water, the rooms and the three restaurants. The public listing holds ${photoCount.toLocaleString('en-US')} photographs from guests and the hotel; these are the views that answer the question you actually have.`}
        imageName="tower-signature"
        imageAlt="The Disneyland Hotel entrance spire with its crest and Tinker Bell figure."
        meta={[
          { label: 'Frames here', value: `${shots.length}` },
          { label: 'On the listing', value: photoCount.toLocaleString('en-US') },
          { label: 'Subjects', value: '5' },
          { label: 'Format', value: 'Full-screen' },
        ]}
        trail="Gallery"
      />

      <section className="bg-paper pb-20 lg:pb-28" aria-labelledby="gallery-title">
        <div className="shell">
          <h2 id="gallery-title" className="sr-only">
            Photographs of the hotel
          </h2>

          {/* Filter */}
          <Reveal>
            <div className="flex flex-wrap gap-2 pb-8">
              {GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setFilter(g);
                    setOpenIndex(null);
                  }}
                  aria-pressed={filter === g}
                  className={`rounded-full border px-3.5 py-2 text-[0.78rem] font-medium transition-all duration-300 ${
                    filter === g
                      ? 'border-ink-900 bg-ink-900 text-paper'
                      : 'border-ink-300 text-ink-700 hover:border-ink-500 hover:bg-ink-100/60'
                  }`}
                >
                  {g}
                  <span className="ml-1.5 text-[0.68rem] opacity-60">
                    {g === 'All' ? shots.length : shots.filter((s) => s.group === g).length}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          {/* Masonry-ish grid */}
          <div className="grid auto-rows-[14rem] grid-cols-2 gap-3 sm:auto-rows-[16rem] lg:grid-cols-4 lg:gap-4">
            {visible.map((s, i) => (
              <Reveal
                key={s.name}
                delay={Math.min(i * 0.03, 0.24)}
                className={s.wide ? 'col-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  className="group relative h-full w-full overflow-hidden rounded-xl bg-ink-800 text-left"
                  aria-label={`View larger: ${s.caption}`}
                >
                  <img
                    src={blurFor(s.name)}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-110 object-cover blur-lg"
                  />
                  <img
                    src={media(s.name)}
                    srcSet={srcSetFor(s.name)}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 46vw"
                    alt={s.alt}
                    width={sizeFor(s.name).width}
                    height={sizeFor(s.name).height}
                    loading="lazy"
                    decoding="async"
                    className="relative h-full w-full object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(7,26,43,0.78)_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-[0.76rem] font-medium leading-snug text-white">
                      {s.caption}
                    </span>
                  </span>
                  <span className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-ink-950/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-[0.72rem] leading-relaxed text-ink-500">
            Photographs are illustrative of the property and its named venues. Individual room
            assignments, views and finishes vary — confirm specifics with the hotel when you book.
          </p>
        </div>
      </section>

      {/* Lightbox */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          className="fixed inset-0 z-[110] flex flex-col bg-ink-950/96 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-400">
              {(openIndex ?? 0) + 1} / {visible.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close image viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-paper transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2 pb-2 sm:px-16">
            <img
              src={media(active.name)}
              alt={active.alt}
              className="max-h-[74svh] w-auto max-w-full rounded-lg object-contain"
            />
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-paper backdrop-blur-md transition-colors hover:bg-white/20 sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-paper backdrop-blur-md transition-colors hover:bg-white/20 sm:right-5"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="px-5 pb-6 text-center sm:px-16">
            <p className="mx-auto max-w-2xl text-[0.88rem] leading-relaxed text-ink-200">
              {active.caption}
            </p>
            <p className="mt-1.5 text-[0.7rem] uppercase tracking-[0.14em] text-ink-500">
              {active.group}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
