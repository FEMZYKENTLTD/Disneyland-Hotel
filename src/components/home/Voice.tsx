import { Star, Quote } from 'lucide-react';
import { business } from '../../data/business';
import { Reveal } from '../ui/Reveal';
import { Figure } from '../ui/Figure';

/**
 * The rating, told honestly.
 *
 * Google's aggregate is 4.6 across nearly twelve thousand reviews; Tripadvisor's
 * is 4.2. Both are published. Showing the gap — rather than only the better
 * number — is the only defensible way to present a rating.
 */
export function Voice() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-paper lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_60%_at_10%_0%,rgba(166,111,53,0.18)_0%,transparent_55%)]"
      />
      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-brass-400">Guest sentiment</p>
            <h2 className="mt-5 text-display text-balance">
              Rated highly.
              <span className="italic text-brass-300"> Not universally.</span>
            </h2>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-400">
                  Google reviews
                </p>
                <p className="numeral mt-3 font-display text-[3.2rem] leading-none text-paper">
                  {business.rating.score}
                  <span className="ml-1 font-display text-[1.1rem] text-ink-400">/ 5</span>
                </p>
                <div className="mt-3 flex items-center gap-1" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < 5 ? 'fill-brass-400 text-brass-400' : 'text-white/25'
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-3 text-[0.8rem] text-ink-400">
                  {business.rating.count.toLocaleString('en-US')} reviews published on the listing
                </p>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-400">
                  {business.secondaryRating.source}
                </p>
                <p className="numeral mt-3 font-display text-[3.2rem] leading-none text-paper/90">
                  {business.secondaryRating.score}
                  <span className="ml-1 font-display text-[1.1rem] text-ink-400">/ 5</span>
                </p>
                <div className="mt-3 flex items-center gap-1" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < 4 ? 'fill-brass-400/70 text-brass-400/70' : 'text-white/25'
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-3 text-[0.8rem] text-ink-400">
                  {business.secondaryRating.count.toLocaleString('en-US')} reviews, surfaced via
                  Google Hotels
                </p>
              </div>
            </div>

            <div className="mt-7 flex gap-4 rounded-2xl border-l-2 border-brass-500/70 bg-white/[0.03] p-5">
              <Quote className="h-5 w-5 shrink-0 text-brass-400" aria-hidden="true" />
              <p className="text-[0.88rem] leading-relaxed text-ink-300">
                Google aggregates reviews from multiple sources, which is why these two figures
                differ. Both are reproduced exactly as published — no rounding in the site’s
                favour, and no cherry-picking of the higher score.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative">
              <Figure
                name="tower-signature"
                alt="The Disneyland Hotel entrance sign: a blue spire topped with the hotel crest and a figure of Tinker Bell, framed by a star."
                className="arch aspect-[3/4] w-full border border-white/10"
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
              <div className="absolute -bottom-4 -left-4 hidden rounded-xl bg-paper px-4 py-3 text-ink-950 shadow-xl sm:block">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-brass-700">
                  Verified address
                </p>
                <p className="mt-1 text-[0.8rem] font-medium">1150 Magic Way, Anaheim</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
