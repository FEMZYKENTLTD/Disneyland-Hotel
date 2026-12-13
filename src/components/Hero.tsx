import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Star } from 'lucide-react';
import { business, directionsUrl, fullAddress } from '../data/business';
import { media } from '../lib/media';

/**
 * Opening statement.
 *
 * The hero is the resort at dusk — the towers, the Monorail slide and the lit
 * pool in a single frame — because the decision a guest makes here is spatial:
 * "is this where I want to wake up?" The photograph answers that before the
 * copy does.
 *
 * The parallax is scroll-driven rather than animated: a passive scroll listener
 * writes two custom properties, and the offsets are applied in CSS. That keeps
 * the effect on the compositor and costs no animation library.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    if (mq.matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const span = rect.height || 1;
      const p = Math.min(1, Math.max(0, -rect.top / span));
      setProgress(p);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const p = reduced ? 0 : progress;

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate -mt-16 flex min-h-[min(92svh,54rem)] flex-col justify-end overflow-hidden bg-ink-950 pb-10 pt-32 lg:-mt-[4.6rem] lg:min-h-[min(96svh,58rem)] lg:pb-14"
    >
      {/* Photograph */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          transform: `translate3d(0, ${p * 12}%, 0) scale(${1 + p * 0.08})`,
          willChange: p > 0 ? 'transform' : undefined,
        }}
      >
        <img
          src={media('resort-evening')}
          alt="Disneyland Hotel at dusk: two powder-blue towers above a lit turquoise pool, the Monorail waterslide and palm trees."
          className="h-full w-full object-cover object-[50%_58%]"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
      </div>

      {/* Cinematic scrim: keeps text legible over any region of the photograph. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,26,43,0.72)_0%,rgba(7,26,43,0.18)_32%,rgba(7,26,43,0.30)_58%,rgba(7,26,43,0.88)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_15%_90%,rgba(7,26,43,0.62)_0%,transparent_60%)]"
      />

      <div
        className="shell relative"
        style={{
          transform: `translate3d(0, ${p * -14}%, 0)`,
          opacity: 1 - Math.min(1, p / 0.72) * (reduced ? 0 : 1),
        }}
      >
        <div className="max-w-[54rem]">
          <div className="enter enter-1 flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md sm:px-3 sm:text-[0.7rem] sm:tracking-[0.14em]">
              <Star className="h-3 w-3 fill-brass-400 text-brass-400" aria-hidden="true" />
              {business.listingLabel}
            </span>
            <span className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-white/65 sm:text-[0.74rem] sm:tracking-[0.16em]">
              Anaheim · California
            </span>
          </div>

          <h1 id="hero-title" className="enter enter-2 mt-7 text-hero text-paper">
            Wake up
            <br />
            <span className="italic text-brass-300">inside the story.</span>
          </h1>

          <p className="enter enter-3 mt-7 max-w-[42ch] text-lede text-white/78">
            Three themed towers, two Monorail waterslides and a fifteen-minute walk to the
            castle. Everything the listing confirms about staying at the Disneyland Hotel,
            gathered in one place.
          </p>

          <div className="enter enter-4 mt-9 flex flex-wrap items-center gap-3">
            <Link to="/rooms" className="btn btn-brass">
              <span>Explore the rooms</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/plan"
              className="btn border border-white/30 bg-white/8 text-paper backdrop-blur-md hover:bg-white hover:text-ink-950"
            >
              <span>Plan your stay</span>
            </Link>
          </div>
        </div>

        {/* Grounded fact strip — the three things a guest checks first. */}
        <dl className="enter enter-5 mt-12 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/16 bg-white/10 backdrop-blur-md sm:grid-cols-3 lg:mt-14">
          <div className="bg-ink-950/35 px-5 py-4">
            <dt className="flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-white/55">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              Address
            </dt>
            <dd className="mt-1.5 text-[0.86rem] leading-snug text-paper">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-brass-300"
              >
                {fullAddress}
              </a>
            </dd>
          </div>
          <div className="bg-ink-950/35 px-5 py-4">
            <dt className="flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-white/55">
              <Phone className="h-3 w-3" aria-hidden="true" />
              Telephone
            </dt>
            <dd className="mt-1.5 text-[0.86rem] leading-snug text-paper">
              <a href={business.phone.href} className="transition-colors hover:text-brass-300">
                {business.phone.display}
              </a>
            </dd>
          </div>
          <div className="bg-ink-950/35 px-5 py-4">
            <dt className="flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-white/55">
              <Star className="h-3 w-3" aria-hidden="true" />
              Guest rating
            </dt>
            <dd className="mt-1.5 flex items-baseline gap-2 text-[0.86rem] leading-snug text-paper">
              <span className="numeral text-lg">{business.rating.score}</span>
              <span className="text-white/60">
                / {business.rating.scale} · {business.rating.count.toLocaleString('en-US')} reviews
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
