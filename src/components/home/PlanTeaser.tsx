import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList, Check } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

const steps = [
  {
    k: '01',
    title: 'Answer four questions',
    body: 'Who is travelling, which room, which night, and what you want ready on arrival.',
  },
  {
    k: '02',
    title: 'Get an arrival brief',
    body: 'A single page with your check-in time, the nearest pool, the earliest breakfast and the phone number.',
  },
  {
    k: '03',
    title: 'Print it or save it',
    body: 'Print a clean copy or keep it in this browser. Nothing is uploaded — there is no backend.',
  },
];

/**
 * The conversion pathway that the brief actually allows.
 *
 * The site cannot take a reservation, so it does the next most useful thing:
 * it assembles a printable arrival brief from verified facts and hands the
 * visitor a working phone link. No fake form submission, no invented
 * confirmation number.
 */
export function PlanTeaser() {
  return (
    <section className="bg-paper py-20 lg:py-28" aria-labelledby="plan-teaser-title">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Your arrival brief</p>
            <h2 id="plan-teaser-title" className="mt-5 text-display text-balance text-ink-950">
              Bring the essentials
              <span className="italic"> into one page.</span>
            </h2>
            <p className="mt-5 measure text-pretty text-ink-600">
              This site does not take bookings — the hotel does. What it can do is remove the
              guesswork beforehand: what you are walking into, when you can check in, where the
              nearest waterslide is, and who to call if the plan moves.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/plan" className="btn btn-primary">
                <span>Build my arrival brief</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="flex items-center gap-1.5 text-[0.78rem] text-ink-500">
                <Check className="h-3.5 w-3.5 text-brass-600" aria-hidden="true" />
                No account · no data leaves your browser
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <ol className="space-y-3">
              {steps.map((s) => (
                <li
                  key={s.k}
                  className="group flex gap-5 rounded-2xl border border-ink-200/70 bg-white p-5 transition-colors duration-300 hover:border-brass-300 hover:bg-brass-50/40 sm:p-6"
                >
                  <span className="numeral shrink-0 font-display text-[1.5rem] leading-none text-brass-600">
                    {s.k}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.18rem] leading-snug text-ink-950">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-[0.87rem] leading-relaxed text-ink-600">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 flex items-start gap-2 text-[0.75rem] leading-relaxed text-ink-500">
              <ClipboardList className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              To actually reserve a room, call the hotel on (714) 778-6600 or use the official
              site. This brief is a planning aid, not a booking.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
