import { useState } from 'react';
import { MapPin, ArrowUpRight, Loader2 } from 'lucide-react';
import { directionsUrl, fullAddress, business } from '../data/business';

interface MapPanelProps {
  mapSrc: string;
  title: string;
  /** Rendered full-bleed when true. */
  full?: boolean;
}

/**
 * Google Maps embed with a deliberate click-to-load gate.
 *
 * The iframe is a third-party request. Loading it only when the visitor asks
 * means the page ships without third-party cookies, keeps the initial payload
 * tiny, and still gives a real, interactive map for anyone who wants one.
 */
export function MapPanel({ mapSrc, title, full = false }: MapPanelProps) {
  const [active, setActive] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-ink-200/60 bg-ink-100 ${
        full ? 'aspect-[16/10] w-full sm:aspect-[16/8]' : 'aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[26rem]'
      }`}
    >
      {active ? (
        <iframe
          src={mapSrc}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[linear-gradient(135deg,#e6eef2_0%,#f3f7f9_55%,#e9f0f4_100%)] p-6 text-center">
          {/* Faint street-grid motif — cartography, not decoration. */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full text-ink-300/45"
            preserveAspectRatio="none"
            viewBox="0 0 400 300"
          >
            <g stroke="currentColor" strokeWidth="1" fill="none">
              <path d="M0 70h400M0 150h400M0 232h400M70 0v300M180 0v300M292 0v300" opacity="0.55" />
              <path d="M0 24h400M0 268h400M28 0v300M352 0v300" opacity="0.28" />
            </g>
            <circle cx="180" cy="150" r="46" fill="currentColor" opacity="0.18" />
          </svg>

          <span className="relative grid h-12 w-12 place-items-center rounded-full bg-ink-900 text-paper shadow-lg">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="relative">
            <p className="font-display text-[1.2rem] text-ink-950">{business.name}</p>
            <p className="mt-1 text-[0.8rem] text-ink-600">{fullAddress}</p>
          </div>
          <div className="relative flex flex-wrap items-center justify-center gap-2.5">
            <button type="button" onClick={() => setActive(true)} className="btn btn-primary btn-sm">
              <span>Load interactive map</span>
              <Loader2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <span>Directions</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <p className="relative max-w-[30ch] text-[0.68rem] leading-relaxed text-ink-500">
            The map loads from Google only when you ask for it — no third-party scripts run
            before then.
          </p>
        </div>
      )}
    </div>
  );
}
