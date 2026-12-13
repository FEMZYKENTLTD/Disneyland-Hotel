import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Figure } from '../ui/Figure';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/Section';
import { experiences } from '../../data/experiences';

export function Recreation() {
  const lead = experiences[0]!;
  const rest = experiences.slice(1);

  return (
    <section className="bg-paper-warm py-20 lg:py-28" aria-labelledby="recreation-title">
      <div className="shell">
        <SectionHeader
          eyebrow="Pools & play"
          title={
            <>
              Two waterslides, three pools
              <span className="italic"> and a spa for each mouse.</span>
            </>
          }
          lede="Recreation sits at the centre of the resort, ringed by the towers — which means the pool is never more than a few minutes from your door."
          action={
            <Link to="/recreation" className="btn btn-outline">
              <span>All recreation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          {/* Wide lead */}
          <Reveal className="lg:col-span-8">
            <article className="group relative h-full overflow-hidden rounded-2xl">
              <Figure
                name={lead.image}
                alt={lead.alt}
                className="aspect-[16/11] w-full lg:aspect-[16/9]"
                imgClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                sizes="(min-width: 1024px) 66vw, 100vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_38%,rgba(7,26,43,0.82)_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-brass-300">
                  {lead.kicker}
                </p>
                <h3 className="mt-1.5 font-display text-[1.65rem] leading-tight text-paper sm:text-[2rem]">
                  {lead.name}
                </h3>
                <p className="mt-2 max-w-[44ch] text-[0.88rem] leading-relaxed text-white/76">
                  {lead.body}
                </p>
              </div>
            </article>
          </Reveal>

          {/* Tall companion */}
          <Reveal delay={0.06} className="lg:col-span-4 lg:row-span-2">
            <article className="group relative h-full overflow-hidden rounded-2xl">
              <Figure
                name="pool-overview"
                alt="Poolside cabanas and lounge chairs beneath palms at the Disneyland Hotel, with the towers behind."
                className="h-full min-h-[20rem] w-full"
                imgClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                sizes="(min-width: 1024px) 33vw, 100vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(7,26,43,0.85)_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-brass-300">
                  Recreation
                </p>
                <h3 className="mt-1.5 font-display text-[1.5rem] leading-tight text-paper">
                  Cabanas & the Villas pool
                </h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-white/75">
                  Private cabanas are available poolside for an additional fee, beside the
                  palace-shaped pool and its Steamboat Willie splash pad.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Two small facts */}
          {rest.slice(0, 2).map((x, i) => (
            <Reveal key={x.id} delay={0.1 + i * 0.06} className="lg:col-span-4">
              <article className="card h-full p-6">
                <p className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-brass-700">
                  {x.kicker}
                </p>
                <h3 className="mt-2 font-display text-[1.28rem] leading-snug text-ink-950">
                  {x.name}
                </h3>
                <p className="mt-2 text-[0.855rem] leading-relaxed text-ink-600">{x.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
