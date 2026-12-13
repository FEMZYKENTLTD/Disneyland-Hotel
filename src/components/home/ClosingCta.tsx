import { Link } from 'react-router-dom';
import { ArrowRight, Phone, ArrowUpRight } from 'lucide-react';
import { business, directionsUrl } from '../../data/business';
import { Reveal } from '../ui/Reveal';

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-brass-100 py-18 lg:py-24" aria-labelledby="closing-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(255,255,255,0.7)_0%,transparent_60%)]"
      />
      <div className="shell relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow-centre">Next step</p>
            <h2
              id="closing-title"
              className="mt-5 text-display text-balance text-ink-950"
            >
              Read everything. Then call
              <span className="italic"> the hotel.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[52ch] text-lede text-pretty text-ink-700">
              This site cannot reserve a room — and it will not pretend to. When you are ready,
              the hotel’s own reservations team is one tap away.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a href={business.phone.href} className="btn btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {business.phone.display}</span>
              </a>
              <a
                href={business.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <span>Book on the official site</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.78rem] text-ink-600">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet"
              >
                Get directions
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link to="/plan" className="link-quiet">
                Build an arrival brief
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link to="/faq" className="link-quiet">
                Read the questions guests ask
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
