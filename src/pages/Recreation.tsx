import { Waves, Flame, Umbrella, Accessibility, Dumbbell, Shirt } from 'lucide-react';
import { Figure } from '../components/ui/Figure';
import { Reveal } from '../components/ui/Reveal';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/ui/Section';
import { useSeo } from '../lib/useSeo';

const pools = [
  {
    name: 'Monorail Pool',
    icon: Waves,
    body: 'Two towering waterslides modelled on the classic park monorail, with a dedicated water play area beside them.',
    fact: '2 slides',
  },
  {
    name: 'E-Ticket Pool',
    icon: Waves,
    body: 'A quieter pool for a calmer swim, with plush chaise lounges nearby.',
    fact: 'Quieter swim',
  },
  {
    name: 'D-Ticket Pool',
    icon: Waves,
    body: 'The second of the two quieter pools, sharing the sun deck and lounge seating.',
    fact: 'Sun deck',
  },
  {
    name: 'Mickey Spa',
    icon: Flame,
    body: 'A whirlpool spa for a slower soak once the parks have closed.',
    fact: 'Whirlpool',
  },
  {
    name: 'Minnie Spa',
    icon: Flame,
    body: 'The companion whirlpool, set among the palms on the pool deck.',
    fact: 'Whirlpool',
  },
  {
    name: 'Cabanas',
    icon: Umbrella,
    body: 'Private poolside cabanas are available for an additional fee, close to the loungers and bar service.',
    fact: 'Additional fee',
  },
];

const hotelAmenities = [
  { icon: Dumbbell, label: 'Fitness center', note: 'Listed amenity' },
  { icon: Waves, label: 'Outdoor pool', note: 'Listed amenity' },
  { icon: Flame, label: 'Hot tub', note: 'Listed amenity' },
  { icon: Shirt, label: 'Laundry service', note: 'Listed amenity' },
  { icon: Accessibility, label: 'Accessible', note: 'Listed amenity' },
  { icon: Umbrella, label: 'Kid-friendly', note: 'Listed amenity' },
];

export default function Recreation() {
  useSeo({
    title: 'Pools, Waterslides & Recreation',
    description:
      'Two Monorail waterslides, the E-Ticket and D-Ticket pools, the Mickey and Minnie whirlpool spas, private cabanas and the palace-shaped pool at the Villas — verified recreation details for Disneyland Hotel, Anaheim.',
    path: '/recreation',
  });

  return (
    <>
      <PageHero
        eyebrow="Pools & Play"
        title={
          <>
            Two Monorail slides,
            <span className="italic"> three pools,</span> two spas.
          </>
        }
        lede="Recreation sits at the centre of the resort, ringed by the towers. The Villas add a palace-shaped pool with a Steamboat Willie splash pad, open to every hotel guest."
        imageName="monorail-slide"
        imageAlt="A guest splashing into the pool beneath a large yellow and white monorail waterslide."
        meta={[
          { label: 'Waterslides', value: '2 Monorail' },
          { label: 'Pools', value: '3 listed' },
          { label: 'Spas', value: 'Mickey & Minnie' },
          { label: 'Cabanas', value: 'Extra fee' },
        ]}
        trail="Pools & Play"
      />

      {/* Pool index */}
      <section className="bg-paper pb-20 lg:pb-28" aria-labelledby="pools-title">
        <div className="shell">
          <Reveal>
            <h2 id="pools-title" className="sr-only">
              Pools, spas and cabanas
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pools.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.04}>
                <article className="group flex h-full flex-col rounded-2xl border border-ink-200/70 bg-white p-6 transition-all duration-400 hover:-translate-y-1 hover:border-brass-300 hover:shadow-[0_20px_50px_-30px_rgba(7,26,43,0.4)]">
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-50 text-ink-700 transition-colors group-hover:bg-brass-100 group-hover:text-brass-700">
                      <p.icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="text-[0.66rem] font-semibold uppercase tracking-[0.13em] text-brass-700">
                      {p.fact}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.35rem] leading-snug text-ink-950">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-600">{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery band */}
      <section className="bg-ink-950 py-20 text-paper lg:py-28" aria-labelledby="recreation-gallery">
        <div className="shell">
          <SectionHeader
            eyebrow="The grounds"
            title={
              <>
                Where the towers
                <span className="italic text-brass-300"> meet the water.</span>
              </>
            }
            lede="Four views of the recreation deck, taken across the day and after dark."
            tone="dark"
          />

          <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
            <Reveal className="lg:col-span-7 lg:row-span-2">
              <Figure
                name="resort-evening"
                alt="The recreation deck at dusk, with the lit turquoise pool, the Monorail waterslide and two powder-blue towers."
                className="aspect-[16/11] w-full rounded-2xl lg:aspect-auto lg:h-full"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            </Reveal>
            <Reveal delay={0.06} className="lg:col-span-5">
              <Figure
                name="monorail-slide"
                alt="A guest sliding into the water beneath a yellow monorail-shaped waterslide."
                className="aspect-[16/10] w-full rounded-2xl"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="grid h-full grid-cols-2 gap-4">
                <Figure
                  name="night-pool"
                  alt="The freeform pool glowing turquoise at night, ringed by lantern-lit palms."
                  className="aspect-square w-full rounded-2xl"
                  sizes="(min-width: 1024px) 20vw, 50vw"
                />
                <Figure
                  name="pool-aerial"
                  alt="An elevated view across the resort pools, deck chairs and gardens."
                  className="aspect-square w-full rounded-2xl"
                  sizes="(min-width: 1024px) 20vw, 50vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-paper-warm py-18 lg:py-24" aria-labelledby="amenities-title">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Beyond the water</p>
              <h2 id="amenities-title" className="mt-5 text-display text-balance text-ink-950">
                The rest of
                <span className="italic"> the list.</span>
              </h2>
              <p className="mt-5 measure text-pretty text-ink-600">
                These six amenities appear on the hotel’s public listing alongside the pools.
                Where terms are published, they are noted; where they are not, nothing is assumed.
              </p>
              <p className="mt-5 text-[0.78rem] leading-relaxed text-ink-500">
                The listing states that parking is paid but does not publish a tariff. Wi-Fi and
                breakfast are listed as amenities without published terms.
              </p>
            </Reveal>

            <div className="lg:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {hotelAmenities.map((a, i) => (
                  <Reveal as="li" key={a.label} delay={i * 0.04}>
                    <div className="flex h-full items-start gap-3.5 rounded-xl border border-brass-200/70 bg-white/70 p-4">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brass-100 text-brass-700">
                        <a.icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[0.92rem] font-medium text-ink-900">{a.label}</p>
                        <p className="mt-0.5 text-[0.72rem] uppercase tracking-[0.1em] text-ink-500">
                          {a.note}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
