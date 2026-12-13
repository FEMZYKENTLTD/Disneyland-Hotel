import { CheckCircle2, AlertCircle, MinusCircle, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/ui/Reveal';
import {
  business,
  verificationLedger,
  VERIFIED_ON,
  SOURCE_MAPS,
  SOURCE_OFFICIAL,
  fullAddress,
} from '../data/business';
import { useSeo } from '../lib/useSeo';

const statusMeta = {
  verified: {
    icon: CheckCircle2,
    label: 'Verified',
    cls: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
  partial: {
    icon: AlertCircle,
    label: 'Partly published',
    cls: 'text-amber-800 bg-amber-50 border-amber-200',
  },
  absent: {
    icon: MinusCircle,
    label: 'Not published',
    cls: 'text-ink-600 bg-ink-50 border-ink-200',
  },
} as const;

export default function Notes() {
  useSeo({
    title: 'Verified Details & Source Notes',
    description:
      'Every business fact on this site, with its source and status. Where the Google Maps listing is silent — rates, email, closing times — it is marked as unpublished rather than invented.',
    path: '/notes',
  });

  const counts = {
    verified: verificationLedger.filter((r) => r.status === 'verified').length,
    partial: verificationLedger.filter((r) => r.status === 'partial').length,
    absent: verificationLedger.filter((r) => r.status === 'absent').length,
  };

  return (
    <>
      <PageHero
        eyebrow="Source notes"
        title={
          <>
            Every claim,
            <span className="italic"> accounted for.</span>
          </>
        }
        lede="A website about a real business has one obligation above all: do not invent things. This page lists each verified fact with where it came from — and each detail that could not be verified, so you can see the gaps rather than fall into them."
        imageName="tower-signature"
        imageAlt="The Disneyland Hotel entrance spire, seen against a clear sky."
        meta={[
          { label: 'Verified', value: `${counts.verified}` },
          { label: 'Partly', value: `${counts.partial}` },
          { label: 'Not published', value: `${counts.absent}` },
          { label: 'Read on', value: VERIFIED_ON },
        ]}
        trail="Verified details"
      />

      {/* Method */}
      <section className="bg-paper pb-16" aria-labelledby="method-title">
        <div className="shell">
          <Reveal>
            <div className="grid gap-6 rounded-2xl border border-ink-200/70 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="eyebrow">Method</p>
                <h2 id="method-title" className="mt-4 font-display text-[1.6rem] leading-snug text-ink-950">
                  Two sources. One date.
                </h2>
                <p className="mt-3 text-[0.84rem] leading-relaxed text-ink-600">
                  Everything was read on {VERIFIED_ON}. Nothing was recalled from memory, and
                  nothing was inferred from similar hotels.
                </p>
              </div>

              <div className="grid gap-3 lg:col-span-8 sm:grid-cols-2">
                <a
                  href={SOURCE_MAPS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-ink-200 bg-paper-warm/50 p-5 transition-colors hover:border-brass-300 hover:bg-brass-50/50"
                >
                  <div>
                    <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-brass-700">
                      Primary source
                    </p>
                    <p className="mt-2 font-display text-[1.1rem] leading-snug text-ink-950">
                      Google Maps business listing
                    </p>
                    <p className="mt-1.5 text-[0.78rem] leading-relaxed text-ink-600">
                      Name, category, address, phone, hours, rating, amenities, photo count and the
                      on-site venue directory.
                    </p>
                  </div>
                  <span className="mt-4 flex items-center gap-1.5 text-[0.76rem] font-semibold text-ink-700">
                    Open the listing
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href={SOURCE_OFFICIAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-ink-200 bg-paper-warm/50 p-5 transition-colors hover:border-brass-300 hover:bg-brass-50/50"
                >
                  <div>
                    <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-brass-700">
                      Linked from the listing
                    </p>
                    <p className="mt-2 font-display text-[1.1rem] leading-snug text-ink-950">
                      Official property page
                    </p>
                    <p className="mt-1.5 text-[0.78rem] leading-relaxed text-ink-600">
                      Tower names, the villa floor-plates and the High Key Club description — the
                      page the listing itself links to as the hotel’s website.
                    </p>
                  </div>
                  <span className="mt-4 flex items-center gap-1.5 text-[0.76rem] font-semibold text-ink-700">
                    Open the property page
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Ledger */}
      <section className="bg-paper-warm py-16 lg:py-20" aria-labelledby="ledger-title">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">The ledger</p>
            <h2 id="ledger-title" className="mt-4 text-title text-balance text-ink-950">
              Each field, and its status.
            </h2>
          </Reveal>

          <div className="mt-8 overflow-hidden rounded-2xl border border-ink-200/70 bg-white">
            <div className="hidden bg-ink-50/80 px-5 py-3 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink-500 sm:grid sm:grid-cols-[1.1fr_1.4fr_auto] sm:gap-6">
              <span>Field</span>
              <span>Value as published</span>
              <span>Status</span>
            </div>
            <ul className="divide-y divide-ink-100">
              {verificationLedger.map((row, i) => {
                const meta = statusMeta[row.status];
                return (
                  <Reveal as="li" key={row.label} delay={Math.min(i * 0.02, 0.16)}>
                    <div className="grid gap-2 px-5 py-4 sm:grid-cols-[1.1fr_1.4fr_auto] sm:items-start sm:gap-6">
                      <p className="text-[0.86rem] font-semibold text-ink-900">{row.label}</p>
                      <div>
                        <p className="text-[0.86rem] text-ink-700">{row.value}</p>
                        {row.note && (
                          <p className="mt-1 text-[0.74rem] leading-relaxed text-ink-500">
                            {row.note}
                          </p>
                        )}
                      </div>
                      <span
                        className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.66rem] font-semibold ${meta.cls}`}
                      >
                        <meta.icon className="h-3 w-3" aria-hidden="true" />
                        {meta.label}
                      </span>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Editorial policy */}
      <section className="bg-ink-950 py-18 text-paper lg:py-24" aria-labelledby="policy-title">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow text-brass-400">Editorial policy</p>
              <h2 id="policy-title" className="mt-4 text-display text-balance">
                Four rules
                <span className="italic text-brass-300"> we held to.</span>
              </h2>
              <p className="mt-5 measure text-pretty text-ink-300">
                A guide to a real business is only useful if it is trustworthy. These were the
                constraints, applied to every line of copy.
              </p>
            </Reveal>

            <div className="lg:col-span-7">
              <ol className="space-y-5">
                {[
                  {
                    n: '01',
                    t: 'No invented facts',
                    b: 'If the listing did not state it, the site says it is unpublished. No estimated walk times, no guessed parking rates, no imagined concierge services.',
                  },
                  {
                    n: '02',
                    t: 'No fabricated transactions',
                    b: 'There is no booking form, no payment step and no enquiry handler, because there is no backend. Pretending otherwise would waste a guest’s time and misrepresent the hotel.',
                  },
                  {
                    n: '03',
                    t: 'Both ratings, not the better one',
                    b: `Google shows ${business.rating.score}; Tripadvisor shows ${business.secondaryRating.score}. Publishing only the first would be selective. Both appear, with their counts.`,
                  },
                  {
                    n: '04',
                    t: 'Prices are dates, not facts',
                    b: 'Room rates change daily and vary by seller. Any number printed here would be wrong within a week, so the site routes you to the hotel instead of inventing a figure.',
                  },
                ].map((r) => (
                  <li key={r.n} className="flex gap-5 border-b border-white/10 pb-5 last:border-0">
                    <span className="numeral shrink-0 font-display text-[0.95rem] text-brass-400">
                      {r.n}
                    </span>
                    <div>
                      <p className="font-display text-[1.2rem] leading-snug text-paper">{r.t}</p>
                      <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink-400">{r.b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Disclosure */}
      <section className="bg-brass-50 py-14">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-5 rounded-2xl border border-brass-300 bg-white/70 p-6 sm:flex-row sm:items-start sm:gap-5 sm:p-8">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brass-500 text-ink-950">
                <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-[1.25rem] text-ink-950">
                  An independent proposal, not a commission.
                </h2>
                <p className="mt-2 max-w-[68ch] text-[0.87rem] leading-relaxed text-ink-700">
                  This website is a proposed commercial solution designed and built by{' '}
                  <strong className="font-semibold">KERIFEM DIGITAL VENTURES</strong>. It is not a
                  confirmed commission, and it is not affiliated with, endorsed by, or produced in
                  association with {business.name} or its parent company. Trade names and marks
                  referenced on these pages belong to their respective owners and are used here
                  only to identify the business described.
                </p>
                <p className="mt-3 text-[0.8rem] leading-relaxed text-ink-500">
                  Business facts last read {VERIFIED_ON} from the listing at {SOURCE_MAPS}. The
                  property address used throughout is {fullAddress}.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
