import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, MapPin } from 'lucide-react';
import { useSeo } from '../lib/useSeo';
import { business, directionsUrl, fullAddress } from '../data/business';
import { media } from '../lib/media';

export default function NotFound() {
  useSeo({
    title: 'Page not found',
    description: 'That page does not exist. Return to the Disneyland Hotel guest guide.',
    path: '/404',
    noindex: true,
  });

  return (
    <section className="relative flex min-h-[70svh] items-center overflow-hidden bg-ink-950 py-20 text-paper">
      <img
        src={media('night-pool')}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        loading="eager"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,26,43,0.85)_0%,rgba(7,26,43,0.65)_40%,rgba(7,26,43,0.95)_100%)]"
      />
      <div className="shell relative">
        <p className="numeral font-display text-[4.5rem] leading-none text-brass-500/80 sm:text-[6rem]">
          404
        </p>
        <h1 className="mt-4 max-w-[22ch] text-display text-balance text-paper">
          This corridor
          <span className="italic text-brass-300"> leads nowhere.</span>
        </h1>
        <p className="mt-5 max-w-[46ch] text-lede text-pretty text-ink-300">
          The page you asked for does not exist. The lobby is this way instead.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link to="/" className="btn btn-brass">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to the guide</span>
          </Link>
          <Link to="/rooms" className="btn border border-white/30 bg-white/8 text-paper hover:bg-white hover:text-ink-950">
            <span>Browse rooms</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/12 pt-6 text-[0.82rem] text-ink-400">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-brass-300"
          >
            <MapPin className="h-3.5 w-3.5 text-brass-400" aria-hidden="true" />
            {fullAddress}
          </a>
          <a href={business.phone.href} className="transition-colors hover:text-brass-300">
            {business.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
