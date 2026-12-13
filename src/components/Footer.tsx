import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone, Clock, ShieldCheck } from 'lucide-react';
import { business, directionsUrl, SOURCE_MAPS } from '../data/business';
import { primaryNav } from './Header';

const hotelLinks = [
  { label: 'Rooms & Suites', to: '/rooms' },
  { label: 'Dining', to: '/dining' },
  { label: 'Pools & Recreation', to: '/recreation' },
  { label: 'Gallery', to: '/gallery' },
];

const planLinks = [
  { label: 'Plan your stay', to: '/plan' },
  { label: 'Getting here', to: '/getting-here' },
  { label: 'Questions', to: '/faq' },
  { label: 'Verified details', to: '/notes' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-200">
      {/* A single brass hairline at the top — the only ornament. */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-brass-600/60 to-transparent"
      />

      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr_1fr_1.15fr] lg:gap-10">
          {/* Identity */}
          <div>
            <p className="font-display text-[1.6rem] leading-tight text-paper">
              Disneyland Hotel
              <span className="mt-1 block text-[0.72rem] font-sans font-semibold uppercase tracking-[0.2em] text-brass-400">
                Anaheim, California
              </span>
            </p>
            <p className="mt-5 max-w-[34ch] text-[0.875rem] leading-relaxed text-ink-300">
              An independent guest guide assembled from the property’s public business
              listing and its official resort pages. Every detail on this site is sourced
              and dated.
            </p>
            <div className="mt-6 flex items-center gap-2 rounded-full border border-ink-700 px-3.5 py-2 text-[0.72rem] text-ink-300">
              <ShieldCheck className="h-3.5 w-3.5 text-brass-400" aria-hidden="true" />
              Verified 13 December 2026
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Explore">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-400">
              Explore
            </h2>
            <ul className="mt-5 space-y-2.5">
              {hotelLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[0.9rem] text-ink-200 transition-colors hover:text-brass-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              {primaryNav
                .filter((n) => ['/getting-here'].includes(n.to))
                .map((n) => (
                  <li key={n.to}>
                    <Link
                      to={n.to}
                      className="text-[0.9rem] text-ink-200 transition-colors hover:text-brass-300"
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          {/* Plan */}
          <nav aria-label="Plan and help">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-400">
              Practical
            </h2>
            <ul className="mt-5 space-y-2.5">
              {planLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[0.9rem] text-ink-200 transition-colors hover:text-brass-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink-400">
              The hotel
            </h2>
            <ul className="mt-5 space-y-4 text-[0.9rem]">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" aria-hidden="true" />
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group text-ink-200 transition-colors hover:text-brass-300"
                >
                  {business.address.line1}
                  <br />
                  {business.address.city}, {business.address.region} {business.address.postcode}
                  <span className="mt-1 flex items-center gap-1 text-[0.76rem] text-brass-400">
                    Open in Maps
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" aria-hidden="true" />
                <a
                  href={business.phone.href}
                  className="text-ink-200 transition-colors hover:text-brass-300"
                >
                  {business.phone.display}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" aria-hidden="true" />
                <span className="text-ink-300">
                  Check-in {business.checkIn.time}
                  <br />
                  Check-out {business.checkOut.time}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Provenance + disclosure */}
        <div className="mt-14 border-t border-ink-800 pt-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl space-y-3 text-[0.76rem] leading-relaxed text-ink-400">
              <p>
                <strong className="font-semibold text-ink-300">Not affiliated with the resort.</strong>{' '}
                This is an independent reference site. It is a proposed commercial solution
                designed and built by KERIFEM DIGITAL VENTURES and is not a confirmed commission
                of, or an official publication by, the hotel or its parent company. Names and
                marks referenced belong to their respective owners.
              </p>
              <p>
                No booking, payment, account or enquiry is processed here. Nothing on this site
                takes a reservation. To book, contact the hotel or visit its official site.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 text-[0.76rem] lg:items-end">
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <a
                  href={SOURCE_MAPS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-400 underline decoration-ink-700 underline-offset-4 transition-colors hover:text-brass-300"
                >
                  Business listing
                </a>
                <a
                  href={business.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-400 underline decoration-ink-700 underline-offset-4 transition-colors hover:text-brass-300"
                >
                  Official hotel site
                </a>
                <Link
                  to="/notes"
                  className="text-ink-400 underline decoration-ink-700 underline-offset-4 transition-colors hover:text-brass-300"
                >
                  Source notes
                </Link>
              </div>
              <p className="text-ink-500">
                © {new Date().getFullYear()} Site design & build — KERIFEM DIGITAL VENTURES
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
