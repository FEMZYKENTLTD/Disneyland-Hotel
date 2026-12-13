import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Figure } from '../ui/Figure';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/Section';

/**
 * The three-tower story.
 *
 * Each tower is named after an original land of Disneyland Park, which is the
 * single most useful thing a prospective guest can know before choosing a room:
 * the tower you book shapes the view, the walk and the mood of the stay.
 */
export function Towers() {
  return (
    <section
      className="relative overflow-hidden bg-ink-950 py-20 text-paper lg:py-28"
      aria-labelledby="towers-title"
    >
      {/* Soft architectural light, not a gradient blob. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(100%_70%_at_78%_8%,rgba(33,84,116,0.55)_0%,transparent_62%),radial-gradient(80%_60%_at_0%_100%,rgba(166,111,53,0.16)_0%,transparent_60%)]"
      />

      <div className="shell relative">
        <SectionHeader
          eyebrow="Where you sleep"
          title={
            <>
              Three towers, each an
              <span className="italic text-brass-300"> homage to a land.</span>
            </>
          }
          lede="Adventure, Fantasy and Frontier recall the park’s original lands. The villas live in a fourth, Discovery Tower."
          tone="dark"
          action={
            <Link to="/rooms" className="btn btn-ghost-light">
              <span>Compare every room type</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-12">
          {/* Lead card — the signature tower */}
          <Reveal className="lg:col-span-7">
            <article className="group relative h-full overflow-hidden rounded-2xl">
              <Figure
                name="fantasy-tower"
                alt="The powder-blue curtain wall of Fantasy Tower beside the Fantasy Tower entrance sign, with palms in the foreground."
                className="h-full min-h-[22rem] w-full lg:min-h-[30rem]"
                imgClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,26,43,0.05)_35%,rgba(7,26,43,0.86)_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-brass-300">
                  Adventure · Fantasy · Frontier
                </p>
                <h3 className="mt-2 font-display text-[1.9rem] leading-tight text-paper sm:text-[2.3rem]">
                  A room that remembers 1955
                </h3>
                <p className="mt-3 max-w-[42ch] text-[0.9rem] leading-relaxed text-white/75">
                  Light-up Sleeping Beauty Castle headboards, timeless artwork and upscale
                  styling — the towers carry the park’s classic years into the room itself.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Two stacked detail cards */}
          <div className="grid gap-5 lg:col-span-5">
            <Reveal delay={0.08}>
              <article className="group relative overflow-hidden rounded-2xl bg-ink-900 ring-1 ring-white/10">
                <div className="grid sm:grid-cols-[1.05fr_1fr]">
                  <div className="p-6">
                    <p className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-brass-300">
                      Discovery Tower
                    </p>
                    <h3 className="mt-2 font-display text-[1.4rem] leading-snug text-paper">
                      Villas at Disneyland Hotel
                    </h3>
                    <p className="mt-3 text-[0.83rem] leading-relaxed text-ink-300">
                      Kitchenettes, kitchens, private bedrooms and in-room laundry — from a
                      two-guest Duo Studio up to a three-bedroom villa.
                    </p>
                    <Link
                      to="/rooms#villas"
                      className="mt-4 inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-brass-300 transition-colors hover:text-brass-200"
                    >
                      See the villa layouts
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <Figure
                    name="room-studio-desk"
                    alt="A modern villa interior with an illuminated mirror and a marble-topped desk."
                    className="h-40 sm:h-full"
                    sizes="(min-width: 1024px) 25vw, 100vw"
                  />
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.14}>
              <article className="group relative overflow-hidden rounded-2xl bg-brass-500 text-ink-950">
                <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-brass-900/70">
                      Club level
                    </p>
                    <h3 className="mt-2 font-display text-[1.4rem] leading-snug">High Key Club</h3>
                    <p className="mt-2 max-w-[34ch] text-[0.83rem] leading-relaxed text-ink-900/75">
                      A reimagined lounge celebrating the music of Disneyland Park — and on
                      select nights, fireworks with a synchronised broadcast.
                    </p>
                  </div>
                  <Link
                    to="/rooms#club"
                    className="btn btn-sm shrink-0 bg-ink-950 text-paper hover:bg-ink-900"
                  >
                    <span>Club level</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
