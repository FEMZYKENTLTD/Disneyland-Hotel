import { ArrowUpRight, Clock, Phone, Star, Users } from 'lucide-react';
import { Figure } from '../components/ui/Figure';
import { Reveal } from '../components/ui/Reveal';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/ui/Section';
import { venues, diningDisclosure } from '../data/dining';
import { business } from '../data/business';
import { useSeo } from '../lib/useSeo';

export default function Dining() {
  useSeo({
    title: 'Dining — Three Restaurants, One Ground Floor',
    description:
      "Goofy's Kitchen, Trader Sam's Enchanted Tiki Bar and Tangaroa Terrace Tropical Bar & Grill, all on Floor 1 of Disneyland Hotel, Anaheim. Verified categories, price bands, ratings and opening times from the business listing.",
    path: '/dining',
  });

  return (
    <>
      <PageHero
        eyebrow="Dining"
        title={
          <>
            Three kitchens,
            <span className="italic"> all on Floor 1.</span>
          </>
        }
        lede="Every venue the hotel lists sits on the ground floor, which makes the lobby level the first place to eat when you arrive — before you have found your room."
        imageName="trader-sams"
        imageAlt="The interior of Trader Sam’s Enchanted Tiki Bar, with a carved totem column, backlit aquarium window and bamboo stools."
        meta={[
          { label: 'Venues', value: '3 listed' },
          { label: 'Earliest opening', value: '7:00 AM' },
          { label: 'Best rated', value: '4.4 / 5' },
          { label: 'Level', value: 'Floor 1' },
        ]}
        trail="Dining"
      />

      {/* Venue directory */}
      <section className="bg-paper pb-20 lg:pb-28" aria-labelledby="venues-title">
        <div className="shell">
          <h2 id="venues-title" className="sr-only">
            The hotel’s listed restaurants and bars
          </h2>

          <div className="space-y-6">
            {venues.map((v, i) => (
              <Reveal key={v.slug} delay={i * 0.05}>
                <article className="group overflow-hidden rounded-2xl border border-ink-200/70 bg-white">
                  <div
                    className={`grid md:grid-cols-2 ${
                      i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
                    }`}
                  >
                    <Figure
                      name={v.image}
                      alt={v.alt}
                      className="aspect-[16/11] w-full md:aspect-auto md:h-full md:min-h-[20rem]"
                      imgClassName="transition-transform duration-[1.5s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      sizes="(min-width: 768px) 50vw, 100vw"
                    />
                    <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full bg-ink-900 px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-paper">
                          {v.category}
                        </span>
                        {v.priceBand && (
                          <span className="text-[0.8rem] font-semibold text-brass-700">
                            {v.priceBand}
                          </span>
                        )}
                        <span className="text-[0.72rem] text-ink-500">{v.floor}</span>
                      </div>

                      <h3 className="mt-4 font-display text-[1.85rem] leading-tight text-ink-950 sm:text-[2.1rem]">
                        {v.name}
                      </h3>
                      <p className="mt-3 max-w-[42ch] text-[0.94rem] leading-relaxed text-ink-600">
                        {v.blurb}
                      </p>

                      <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-ink-100 pt-5 sm:grid-cols-3">
                        <div>
                          <dt className="flex items-center gap-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.13em] text-ink-500">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            Opens
                          </dt>
                          <dd className="numeral mt-1 font-display text-[1.3rem] leading-none text-ink-950">
                            {v.opensAt}
                          </dd>
                        </div>
                        <div>
                          <dt className="flex items-center gap-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.13em] text-ink-500">
                            <Star className="h-3 w-3" aria-hidden="true" />
                            Rating
                          </dt>
                          <dd className="numeral mt-1 font-display text-[1.3rem] leading-none text-ink-950">
                            {v.rating ?? '—'}
                          </dd>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <dt className="flex items-center gap-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.13em] text-ink-500">
                            <Users className="h-3 w-3" aria-hidden="true" />
                            Reviews
                          </dt>
                          <dd className="numeral mt-1 font-display text-[1.3rem] leading-none text-ink-950">
                            {v.reviewCount?.toLocaleString('en-US') ?? '—'}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            `${v.name} Disneyland Hotel Anaheim`,
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-quiet text-[0.84rem]"
                        >
                          Find it on Maps
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <a href={business.phone.href} className="link-quiet text-[0.84rem]">
                          Ask about reservations
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What the listing does and doesn't say */}
      <section className="bg-paper-warm py-18 lg:py-24">
        <div className="shell">
          <SectionHeader
            eyebrow="Reading the listing honestly"
            title={
              <>
                What is published —
                <span className="italic"> and what is not.</span>
              </>
            }
            lede="Opening times, categories and price bands are on the business listing. Closing times, full menus and reservation rules are not. Rather than invent them, here is the gap stated plainly."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="card h-full p-6 sm:p-8">
                <p className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-950">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                  Published on the listing
                </p>
                <ul className="mt-5 space-y-3 text-[0.9rem] text-ink-700">
                  {[
                    'Venue names and categories',
                    'Floor location — all three on Floor 1',
                    'Price bands ($$ and $$$ where shown)',
                    'Google ratings and review counts',
                    'Next opening time for each venue',
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5 border-b border-ink-100 pb-3 last:border-0">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-400" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="card-quiet h-full p-6 sm:p-8">
                <p className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-950">
                  <span className="h-2 w-2 rounded-full bg-brass-600" aria-hidden="true" />
                  Not published — so not stated
                </p>
                <ul className="mt-5 space-y-3 text-[0.9rem] text-ink-700">
                  {[
                    'Closing times',
                    'Day-by-day or seasonal operating schedules',
                    'Full menus and item pricing',
                    'Table-service reservation policy',
                    'Character-dining times and ticketing',
                  ].map((t) => (
                    <li key={t} className="flex gap-2.5 border-b border-brass-200/60 pb-3 last:border-0">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass-600" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-ink-200/70 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[60ch] text-[0.85rem] leading-relaxed text-ink-600">
                {diningDisclosure}
              </p>
              <a href={business.phone.href} className="btn btn-primary shrink-0">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call the hotel</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
