import {
  ArrowUpRight,
  Car,
  Copy,
  Check,
  Footprints,
  MapPin,
  ParkingCircle,
  Phone,
  Ticket,
  ShoppingBag,
  Castle,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { MapPanel } from '../components/MapPanel';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/Section';
import {
  business,
  directionsUrl,
  fullAddress,
  mapEmbedUrl,
  amenities,
} from '../data/business';
import { useCopy } from '../lib/hooks';
import { useSeo } from '../lib/useSeo';

const walks = [
  {
    icon: Castle,
    name: 'Disneyland Park',
    detail: 'Within a 15-minute walk',
    note: 'Stated on the hotel’s own business listing.',
  },
  {
    icon: ShoppingBag,
    name: 'Downtown Disney District',
    detail: 'Steps from the hotel',
    note: 'The hotel sits immediately beside the district.',
  },
  {
    icon: Ticket,
    name: 'Disney California Adventure Park',
    detail: 'A short stroll away',
    note: 'Reached through the Downtown Disney approach.',
  },
];

export default function GettingHere() {
  useSeo({
    title: 'Getting Here — Address, Parking & Directions',
    description:
      'Disneyland Hotel is at 1150 Magic Way, Anaheim, CA 92802 — within a 15-minute walk of Disneyland Park and immediately beside Downtown Disney. Telephone (714) 778-6600. Map, directions and parking notes.',
    path: '/getting-here',
  });

  const { copied, copy } = useCopy();
  const parking = amenities.find((a) => a.id === 'parking');

  return (
    <>
      <PageHero
        eyebrow="Getting Here"
        title={
          <>
            Inside the resort,
            <span className="italic"> a walk from the gate.</span>
          </>
        }
        lede="The hotel sits within the Disneyland Resort itself, on Magic Way — which is why the walk to the park gate is short enough that the tram is optional."
        imageName="downtown-disney"
        imageAlt="The Downtown Disney District walkway with its Art Deco buildings, restaurants and palms."
        meta={[
          { label: 'Street', value: '1150 Magic Way' },
          { label: 'City', value: 'Anaheim, CA 92802' },
          { label: 'Plus code', value: 'R35F+GG' },
          { label: 'To the park', value: '15-min walk' },
        ]}
        trail="Getting Here"
      />

      {/* Address + map */}
      <section className="bg-paper pb-20 lg:pb-28" aria-labelledby="map-title">
        <div className="shell">
          <h2 id="map-title" className="sr-only">
            Location and map
          </h2>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-7">
              <MapPanel
                mapSrc={mapEmbedUrl}
                title="Interactive map of Disneyland Hotel, 1150 Magic Way, Anaheim, California"
                full
              />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="flex h-full flex-col rounded-2xl border border-ink-200/70 bg-white p-6 sm:p-8">
                <p className="eyebrow">The pin</p>

                <address className="mt-4 not-italic">
                  <p className="font-display text-[1.5rem] leading-snug text-ink-950">
                    {business.name}
                  </p>
                  <p className="mt-1.5 text-[1rem] leading-relaxed text-ink-700">{fullAddress}</p>
                  <p className="mt-1 text-[0.78rem] text-ink-500">Plus code {business.plusCode}</p>
                </address>

                <div className="mt-5 flex flex-wrap gap-2">
                  <button type="button" onClick={() => copy(fullAddress)} className="btn btn-sm btn-outline">
                    {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{copied ? 'Copied' : 'Copy address'}</span>
                  </button>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    <span>Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-ink-100 pt-6">
                  <div>
                    <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.13em] text-ink-500">
                      Check-in
                    </dt>
                    <dd className="numeral mt-1 font-display text-[1.35rem] leading-none text-ink-950">
                      {business.checkIn.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.13em] text-ink-500">
                      Check-out
                    </dt>
                    <dd className="numeral mt-1 font-display text-[1.35rem] leading-none text-ink-950">
                      {business.checkOut.time}
                    </dd>
                  </div>
                </dl>

                <a
                  href={business.phone.href}
                  className="mt-7 flex items-center justify-between gap-3 rounded-xl bg-ink-950 px-4 py-3.5 text-paper transition-colors hover:bg-ink-900"
                >
                  <span className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-brass-400" aria-hidden="true" />
                    <span className="text-[0.94rem] font-semibold">{business.phone.display}</span>
                  </span>
                  <span className="text-[0.68rem] uppercase tracking-[0.12em] text-ink-400">
                    Call
                  </span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* On foot */}
      <section className="bg-ink-950 py-18 text-paper lg:py-24" aria-labelledby="walks-title">
        <div className="shell">
          <SectionHeader
            eyebrow="On foot"
            title={
              <>
                What is within
                <span className="italic text-brass-300"> walking distance.</span>
              </>
            }
            lede="Because the hotel is inside the resort boundary, the distances that usually require a shuttle do not apply."
            tone="dark"
          />

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {walks.map((w, i) => (
              <Reveal key={w.name} delay={i * 0.05}>
                <article className="group flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition-colors duration-400 hover:border-brass-500/50 hover:bg-white/[0.07]">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brass-500/15 text-brass-300">
                    <w.icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.3rem] leading-snug text-paper">
                    {w.name}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[0.82rem] font-semibold text-brass-300">
                    <Footprints className="h-3.5 w-3.5" aria-hidden="true" />
                    {w.detail}
                  </p>
                  <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-400">{w.note}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Arrival practicalities */}
      <section className="bg-paper py-18 lg:py-24" aria-labelledby="arrival-title">
        <div className="shell">
          <SectionHeader
            eyebrow="Arrival practicalities"
            title={
              <>
                Parking, timing
                <span className="italic"> and the phone call.</span>
              </>
            }
          />

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            <Reveal>
              <div className="card h-full p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-50 text-ink-700">
                  <ParkingCircle className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.28rem] text-ink-950">Parking</h3>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-600">
                  {parking?.label ?? 'Paid parking'} appears on the hotel’s amenity list. The
                  listing does not publish a tariff or a garage address, so none is quoted here.
                </p>
                <p className="mt-3 text-[0.76rem] text-ink-500">
                  Ask reception for current rates when you call.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="card h-full p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-50 text-ink-700">
                  <Car className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.28rem] text-ink-950">Driving in</h3>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-600">
                  Enter the resort and follow signs for Magic Way. Turn-by-turn routing is best
                  handled by a live maps application, which is why the button below opens Google
                  Maps rather than reproducing a route.
                </p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet mt-4 text-[0.84rem]"
                >
                  Open driving directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card h-full p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-50 text-ink-700">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.28rem] text-ink-950">Before you travel</h3>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-600">
                  Early check-in, accessible room requirements and parking rates are all things the
                  listing does not answer. A single call resolves them:
                </p>
                <a href={business.phone.href} className="link-quiet mt-4 text-[0.84rem]">
                  {business.phone.display}
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
