import { MapPin, ArrowUpRight, Phone, Footprints } from 'lucide-react';
import { MapPanel } from '../MapPanel';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/Section';
import { business, directionsUrl, fullAddress, mapEmbedUrl } from '../../data/business';

/**
 * Location, solved.
 *
 * The single most common question about a resort hotel is "how far is the
 * gate?" — so the answer is put beside a live map and the phone number,
 * without a booking engine in the way.
 */
export function Location() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-20 text-paper lg:py-28">
      <div className="shell">
        <SectionHeader
          eyebrow="Where it sits"
          title={
            <>
              Inside the resort,
              <span className="italic text-brass-300"> a walk from the gate.</span>
            </>
          }
          lede={business.listingSummary}
          tone="dark"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <MapPanel mapSrc={mapEmbedUrl} title="Map of Disneyland Hotel, 1150 Magic Way, Anaheim" />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
              <div>
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brass-500/15 text-brass-300">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-400">
                      Address
                    </p>
                    <p className="mt-1 text-[1.02rem] leading-snug text-paper">{fullAddress}</p>
                    <p className="mt-1 text-[0.76rem] text-ink-400">
                      Plus code {business.plusCode}
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
                  {[
                    { icon: Footprints, k: 'Disneyland Park', v: 'Within a 15-minute walk' },
                    { icon: Footprints, k: 'Downtown Disney', v: 'Steps from the lobby' },
                    { icon: Phone, k: 'Reception', v: business.phone.display, href: business.phone.href },
                  ].map((row) => (
                    <div key={row.k} className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-2.5 text-[0.85rem] text-ink-300">
                        <row.icon className="h-3.5 w-3.5 text-brass-400" aria-hidden="true" />
                        {row.k}
                      </span>
                      {row.href ? (
                        <a
                          href={row.href}
                          className="text-[0.85rem] font-semibold text-paper transition-colors hover:text-brass-300"
                        >
                          {row.v}
                        </a>
                      ) : (
                        <span className="text-[0.85rem] font-medium text-paper">{row.v}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-brass mt-8 w-full"
              >
                <span>Open driving directions</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
