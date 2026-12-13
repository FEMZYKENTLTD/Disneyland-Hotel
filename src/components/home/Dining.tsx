import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Star } from 'lucide-react';
import { Figure } from '../ui/Figure';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/Section';
import { venues } from '../../data/dining';

/**
 * Dining, presented as a service directory rather than a menu.
 * The listing gives venue names, categories, floors, price bands, ratings and
 * next opening times. Those are exactly what a guest needs to decide where to
 * eat on arrival — so that is what is shown.
 */
export function Dining() {
  return (
    <section className="bg-paper py-20 lg:py-28" aria-labelledby="dining-title">
      <div className="shell">
        <SectionHeader
          eyebrow="On the ground floor"
          title={
            <>
              Three kitchens,
              <span className="italic"> one lobby level.</span>
            </>
          }
          lede="All three of the hotel’s listed venues sit on Floor 1, so you can eat before you have found your room."
          action={
            <Link to="/dining" className="btn btn-outline">
              <span>Dining in detail</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {venues.map((v, i) => (
            <Reveal key={v.slug} delay={i * 0.07}>
              <article className="group card h-full">
                <div className="relative">
                  <Figure
                    name={v.image}
                    alt={v.alt}
                    className="aspect-[4/3] w-full"
                    imgClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-ink-950/70 px-2.5 py-1 text-[0.68rem] font-medium text-white backdrop-blur-md">
                    <Clock className="h-3 w-3 text-brass-300" aria-hidden="true" />
                    Opens {v.opensAt}
                  </div>
                </div>

                <div className="flex flex-col gap-3 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-brass-700">
                        {v.category}
                        {v.priceBand ? ` · ${v.priceBand}` : ''}
                      </p>
                      <h3 className="mt-1.5 font-display text-[1.32rem] leading-snug text-ink-950">
                        {v.name}
                      </h3>
                    </div>
                    {v.rating !== null && (
                      <span className="flex shrink-0 items-center gap-1 rounded-full bg-brass-50 px-2 py-1 text-[0.72rem] font-semibold text-brass-800">
                        <Star className="h-3 w-3 fill-brass-500 text-brass-500" aria-hidden="true" />
                        {v.rating}
                      </span>
                    )}
                  </div>

                  <p className="text-[0.855rem] leading-relaxed text-ink-600">{v.blurb}</p>

                  <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-ink-100 pt-4 text-[0.76rem]">
                    <div>
                      <dt className="text-ink-500">Location</dt>
                      <dd className="mt-0.5 font-medium text-ink-800">{v.floor}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-500">Reviews</dt>
                      <dd className="mt-0.5 font-medium text-ink-800">
                        {v.reviewCount !== null ? v.reviewCount.toLocaleString('en-US') : '—'}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-[0.78rem] text-ink-500">
            Opening times are the next listed opening at the time of verification. Closing times
            and seasonal schedules are not published on the listing — confirm with the hotel on{' '}
            <a
              href="tel:+17147786600"
              className="font-semibold text-ink-700 underline decoration-ink-300 underline-offset-2 hover:text-brass-700"
            >
              (714) 778-6600
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
