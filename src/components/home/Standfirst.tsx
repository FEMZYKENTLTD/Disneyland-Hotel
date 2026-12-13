import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { business, amenities } from '../../data/business';
import { Reveal } from '../ui/Reveal';
import { Icon } from '../ui/Icon';

/**
 * The editorial standfirst: the listing's own summary sentence, set large,
 * next to the amenity register. No new claims — this section is literally the
 * business's published description, given the space it deserves.
 */
export function Standfirst() {
  return (
    <section className="relative bg-paper py-20 lg:py-28" aria-labelledby="standfirst-title">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">The property, in its own words</p>
              <h2
                id="standfirst-title"
                className="mt-6 text-title text-balance text-ink-950 lg:max-w-[24ch]"
              >
                “{business.listingSummary}”
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-7 measure text-pretty text-ink-600">
                That sentence is lifted verbatim from the hotel’s public business listing. It
                tells you most of what you need: the setting is the resort itself, the rooms are
                modern and themed, and the walk to the park gate is short enough to skip the
                tram. Below, the rest of what the listing publishes — and nothing it doesn’t.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link to="/notes" className="link-quiet">
                  See how every detail was verified
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="text-[0.78rem] text-ink-500">
                  Listing accessed 13 December 2026
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink-200 pt-9 sm:grid-cols-4">
                {[
                  { k: 'Towers', v: '3', note: 'Adventure · Fantasy · Frontier' },
                  { k: 'Guest rating', v: '4.6', note: 'from 11,996 reviews' },
                  { k: 'On-site venues', v: '3', note: 'Per the listing directory' },
                  { k: 'Waterslides', v: '2', note: 'Monorail-themed' },
                ].map((s) => (
                  <div key={s.k}>
                    <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-500">
                      {s.k}
                    </dt>
                    <dd className="numeral mt-2 font-display text-[2.5rem] leading-none text-ink-950">
                      {s.v}
                      <span className="mt-2 block font-sans text-[0.7rem] font-normal leading-snug tracking-normal text-ink-500">
                        {s.note}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Amenity register — verbatim from the listing's panel. */}
          <div className="lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="card-quiet p-6 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[1.4rem] text-ink-950">What’s on offer</h3>
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-brass-700">
                    {amenities.length} listed
                  </span>
                </div>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-600">
                  Every item below appears on the hotel’s Google Maps amenity panel.
                </p>
                <ul className="mt-6 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
                  {amenities.map((a, i) => (
                    <li
                      key={a.id}
                      className="flex items-center gap-2.5 border-b border-brass-200/50 pb-2.5 text-[0.84rem] text-ink-800 last:border-0 sm:[&:nth-last-child(2)]:border-0"
                      style={{ transitionDelay: `${i * 20}ms` }}
                    >
                      <Icon id={a.id} className="h-3.5 w-3.5 shrink-0 text-brass-600" />
                      {a.label}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[0.72rem] leading-relaxed text-ink-500">
                  Paid parking is listed without a published tariff. Wi-Fi and breakfast are
                  listed as amenities; terms are not stated on the listing.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
