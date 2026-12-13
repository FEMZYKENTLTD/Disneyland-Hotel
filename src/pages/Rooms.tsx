import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Check,
  ChevronDown,
  Phone,
  Users,
  Building2,
} from 'lucide-react';
import { Figure } from '../components/ui/Figure';
import { Reveal } from '../components/ui/Reveal';
import { Rating } from '../components/ui/Rating';
import { PageHero } from '../components/PageHero';
import { rooms, roomFacts } from '../data/rooms';
import { business, directionsUrl } from '../data/business';
import { useSeo } from '../lib/useSeo';

const TOWER_FILTERS = ['All rooms', 'Adventure · Fantasy · Frontier', 'Discovery Tower'] as const;

export default function Rooms() {
  useSeo({
    title: 'Rooms, Towers & Villas',
    description:
      'Six verified room and villa types at Disneyland Hotel, Anaheim — king and two-queen tower rooms, club level with High Key Club access, and the Duo, Deluxe and one-to-three-bedroom villas in Discovery Tower. Check-in 3:00 PM, check-out 11:00 AM.',
    path: '/rooms',
  });

  const [tower, setTower] = useState<(typeof TOWER_FILTERS)[number]>('All rooms');
  const [openSlug, setOpenSlug] = useState<string | null>(rooms[0]!.slug);

  const visible = useMemo(
    () => (tower === 'All rooms' ? rooms : rooms.filter((r) => r.tower === tower)),
    [tower],
  );

  return (
    <>
      <PageHero
        eyebrow="Stay"
        title={
          <>
            Six ways to sleep
            <span className="italic"> above the resort.</span>
          </>
        }
        lede="Two tower configurations published on the business listing, a club-level room with lounge access, and three villa floor-plans in Discovery Tower. Rates vary by date and are not quoted here."
        imageName="room-castle-wall"
        imageAlt="A carved Disneyland castle mural glowing above two queen beds in a tower room."
        meta={[
          { label: 'Towers', value: '3 + Discovery' },
          { label: 'Room types', value: '6' },
          { label: 'Check-in', value: '3:00 PM' },
          { label: 'Check-out', value: '11:00 AM' },
        ]}
      />

      {/* Practical strip */}
      <section className="border-b border-ink-200/70 bg-paper">
        <div className="shell">
          <dl className="grid grid-cols-2 divide-ink-200/70 sm:grid-cols-4 sm:divide-x">
            {roomFacts.map((f) => (
              <div key={f.label} className="px-1 py-6 sm:px-6 sm:first:pl-0">
                <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-500">
                  {f.label}
                </dt>
                <dd className="mt-1.5 text-[0.96rem] font-medium leading-snug text-ink-900">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-paper pt-14 lg:pt-20">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-ink-200/70 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Compare</p>
                <h2 className="mt-3 font-display text-[1.85rem] leading-tight text-ink-950">
                  {visible.length} room {visible.length === 1 ? 'type' : 'types'}
                  {tower !== 'All rooms' && (
                    <span className="text-ink-500"> · {tower}</span>
                  )}
                </h2>
              </div>
              <div
                role="tablist"
                aria-label="Filter rooms by tower"
                className="flex flex-wrap gap-2"
              >
                {TOWER_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={tower === f}
                    onClick={() => setTower(f)}
                    className={`rounded-full border px-3.5 py-2 text-[0.78rem] font-medium transition-all duration-300 ${
                      tower === f
                        ? 'border-ink-900 bg-ink-900 text-paper'
                        : 'border-ink-300 bg-transparent text-ink-700 hover:border-ink-500 hover:bg-ink-100/60'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Room list */}
      <section className="bg-paper py-12 lg:py-16">
        <div className="shell">
          <div className="space-y-5">
            {visible.map((room, i) => {
              const open = openSlug === room.slug;
              return (
                <Reveal key={room.slug} delay={i * 0.04}>
                  <article
                    id={room.slug === 'club-level-room' ? 'club' : undefined}
                    className={`group overflow-hidden rounded-2xl border bg-white transition-all duration-500 ${
                      open
                        ? 'border-brass-300 shadow-[0_18px_50px_-30px_rgba(7,26,43,0.45)]'
                        : 'border-ink-200/70 hover:border-ink-300'
                    }`}
                  >
                    <div className="grid md:grid-cols-[minmax(0,22rem)_1fr]">
                      <Figure
                        name={room.image}
                        alt={room.alt}
                        className="aspect-[16/11] w-full md:aspect-auto md:h-full md:min-h-[15rem]"
                        imgClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        sizes="(min-width: 768px) 22rem, 100vw"
                      />

                      <div className="flex flex-col p-6 sm:p-7">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-brass-100 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.13em] text-brass-800">
                            {room.kicker}
                          </span>
                          <span className="flex items-center gap-1.5 text-[0.72rem] text-ink-500">
                            <Building2 className="h-3 w-3" aria-hidden="true" />
                            {room.tower}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-[1.55rem] leading-tight text-ink-950">
                          {room.name}
                        </h3>

                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.82rem] text-ink-600">
                          <span className="flex items-center gap-1.5">
                            <BedDouble className="h-3.5 w-3.5 text-brass-600" aria-hidden="true" />
                            {room.beds}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5 text-brass-600" aria-hidden="true" />
                            {room.sleeps}
                          </span>
                        </div>

                        <p className="mt-3.5 text-[0.9rem] leading-relaxed text-ink-600">
                          {room.blurb}
                        </p>

                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            open ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <ul className="grid gap-2 sm:grid-cols-2">
                              {room.highlights.map((h) => (
                                <li
                                  key={h}
                                  className="flex items-start gap-2 text-[0.845rem] text-ink-700"
                                >
                                  <Check
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-600"
                                    aria-hidden="true"
                                  />
                                  {h}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                          <button
                            type="button"
                            onClick={() => setOpenSlug(open ? null : room.slug)}
                            aria-expanded={open}
                            className="inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-ink-700 transition-colors hover:text-brass-700"
                          >
                            {open ? 'Hide details' : 'What’s in the room'}
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-400 ${
                                open ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          <a
                            href={business.phone.href}
                            className="btn btn-sm btn-primary"
                            aria-label={`Enquire about the ${room.name} by telephone`}
                          >
                            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Enquire by phone</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Villas anchor */}
      <section id="villas" className="scroll-mt-24 bg-ink-950 py-20 text-paper lg:py-28">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow text-brass-400">Discovery Tower</p>
              <h2 className="mt-5 text-display text-balance">
                The villas,
                <span className="italic text-brass-300"> with a kitchen.</span>
              </h2>
              <p className="mt-5 measure text-pretty text-ink-300">
                The Villas at Disneyland Hotel share every pool, dining and recreation space with
                the main hotel, and add the comforts of home. Three floor-plates published on the
                official property page:
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  ['Duo Studio', 'Mini-refrigerator · ideal for a party of two'],
                  ['Deluxe Studio', 'Kitchenette · comfortably sleeps up to four'],
                  ['One- to Three-Bedroom Villa', 'Full kitchen, private bedrooms, washer and dryer'],
                ].map(([name, detail]) => (
                  <li key={name} className="flex gap-4 border-b border-white/10 pb-4">
                    <span className="numeral mt-0.5 font-display text-[0.9rem] text-brass-400">
                      —
                    </span>
                    <div>
                      <p className="font-display text-[1.15rem] leading-snug text-paper">{name}</p>
                      <p className="mt-0.5 text-[0.84rem] text-ink-400">{detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[0.76rem] leading-relaxed text-ink-500">
                Villas are part of the Disney Vacation Club collection. Availability and booking
                terms are not published on the business listing — confirm directly with the hotel.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <Figure
                  name="room-studio-desk"
                  alt="A studio interior with a marble-topped desk, illuminated mirror and timber joinery."
                  className="aspect-[3/4] w-full rounded-2xl"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
                <div className="grid gap-4 pt-10">
                  <Figure
                    name="high-key-club"
                    alt="The High Key Club lounge, with terrazzo tables and a music-themed mural."
                    className="aspect-square w-full rounded-2xl"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                  />
                  <div className="rounded-2xl bg-brass-500 p-5 text-ink-950">
                    <p className="numeral font-display text-[2rem] leading-none">4.2</p>
                    <p className="mt-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-brass-900/70">
                      Tripadvisor
                    </p>
                    <p className="mt-1 text-[0.74rem] leading-snug text-ink-900/70">
                      {business.secondaryRating.count.toLocaleString('en-US')} reviews, via Google
                      Hotels
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <EnquiryCta />
    </>
  );
}

function EnquiryCta() {
  const id = useId();
  return (
    <section className="bg-brass-50 py-16 lg:py-20">
      <div className="shell">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-title text-balance text-ink-950">
              Rates change by date.
              <span className="italic"> Ask the hotel directly.</span>
            </h2>
            <p className="mt-4 measure text-ink-600">
              Google surfaces live third-party rates for this hotel, which is why no nightly price
              appears on this site — any figure would be stale by the time you read it. Call
              reception, or open the official booking page.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Rating score={business.rating.score} count={business.rating.count} />
            </div>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className={`flex flex-col gap-3`} id={id}>
              <a href={business.phone.href} className="btn btn-primary w-full sm:w-auto">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{business.phone.display}</span>
              </a>
              <a
                href={business.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline w-full sm:w-auto"
              >
                <span>Official room rates</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link to="/plan" className="link-quiet mt-1 self-center sm:self-start">
                Build an arrival brief
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet ml-0 self-center sm:self-start"
              >
                Directions to 1150 Magic Way
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
