import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Reveal } from './ui/Reveal';
import { blurFor, media, sizeFor, srcSetFor } from '../lib/media';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  imageName: string;
  imageAlt: string;
  meta?: { label: string; value: string }[];
  /** Optional trail label; "Home" is always prepended. */
  trail?: string;
}

/**
 * Interior page opener.
 *
 * A split composition: type on the warm paper ground, photograph in a tall
 * arched frame. Repeating the arch here ties every interior page to the castle
 * gate motif without repeating the full-bleed hero.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  imageName,
  imageAlt,
  meta,
  trail,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-paper pt-8 pb-14 lg:pt-10 lg:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-brass-100/70 blur-3xl"
      />
      <div className="shell relative">
        <nav aria-label="Breadcrumb" className="mb-8 lg:mb-10">
          <ol className="flex items-center gap-1.5 text-[0.74rem] text-ink-500">
            <li>
              <Link to="/" className="transition-colors hover:text-brass-700">
                Home
              </Link>
            </li>
            <ChevronRight className="h-3 w-3 text-ink-300" aria-hidden="true" />
            <li aria-current="page" className="font-medium text-ink-800">
              {trail ?? eyebrow}
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="mt-5 text-display text-balance text-ink-950">{title}</h1>
              <p className="mt-6 max-w-[52ch] text-lede text-pretty text-ink-600">{lede}</p>
            </Reveal>

            {meta && meta.length > 0 && (
              <Reveal delay={0.08}>
                <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ink-200 pt-7 sm:grid-cols-4">
                  {meta.map((m) => (
                    <div key={m.label}>
                      <dt className="text-[0.64rem] font-semibold uppercase tracking-[0.15em] text-ink-500">
                        {m.label}
                      </dt>
                      <dd className="mt-1.5 text-[0.94rem] font-medium leading-snug text-ink-900">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative">
              <div className="arch relative aspect-[4/5] w-full overflow-hidden border border-ink-200/60 bg-ink-800 shadow-[0_30px_70px_-40px_rgba(7,26,43,0.5)] sm:aspect-[16/11] lg:aspect-[4/5]">
                <img
                  src={blurFor(imageName)}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-110 object-cover blur-lg"
                />
                <img
                  src={media(imageName)}
                  srcSet={srcSetFor(imageName)}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  alt={imageAlt}
                  width={sizeFor(imageName).width}
                  height={sizeFor(imageName).height}
                  className="relative h-full w-full object-cover"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 -z-10 h-full w-full rounded-[999px_999px_18px_18px] border border-brass-300/60"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
