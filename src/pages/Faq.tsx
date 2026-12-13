import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Phone, ArrowUpRight, Search } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { business, fullAddress, directionsUrl } from '../data/business';
import { venues } from '../data/dining';
import { useSeo } from '../lib/useSeo';

interface QA {
  q: string;
  a: string;
  group: 'Staying' | 'Getting there' | 'Eating' | 'Booking' | 'This site';
  link?: { label: string; to: string };
  external?: { label: string; href: string };
}

const faqs: QA[] = [
  {
    q: 'Where exactly is Disneyland Hotel?',
    a: `The hotel is at ${fullAddress}, inside the Disneyland Resort. Its listing places it in Disneyland Park, with the plus code ${business.plusCode}.`,
    group: 'Getting there',
    external: { label: 'Open in Google Maps', href: directionsUrl },
  },
  {
    q: 'How far is the walk to Disneyland Park?',
    a: 'The business listing states the hotel is within a 15-minute walk of both Disneyland Park and Downtown Disney. Downtown Disney is directly adjacent; the park gate is reached through it.',
    group: 'Getting there',
  },
  {
    q: 'What are the check-in and check-out times?',
    a: `Check-in is published as ${business.checkIn.time} and check-out as ${business.checkOut.time}. Early check-in and late check-out are not mentioned on the listing, so call reception to ask rather than assuming.`,
    group: 'Staying',
    external: { label: 'Call the hotel', href: business.phone.href },
  },
  {
    q: 'What is the telephone number?',
    a: `The hotel's published number is ${business.phone.display}. It is a tappable link on the business listing, which is where this figure comes from.`,
    group: 'Staying',
    external: { label: business.phone.display, href: business.phone.href },
  },
  {
    q: 'What room types are available?',
    a: 'The listing publishes two bed configurations — one king bed and two queen beds — across the Adventure, Fantasy and Frontier towers. The official property page adds club-level rooms with High Key Club access, and the Villas at Disneyland Hotel in Discovery Tower: a Duo Studio, a Deluxe Studio, and one- to three-bedroom villas.',
    group: 'Staying',
    link: { label: 'Compare all six room types', to: '/rooms' },
  },
  {
    q: 'Is there a club lounge?',
    a: 'Yes. High Key Club is the reimagined club-level lounge, celebrating the music and sounds of Disneyland Park from 1955 onward. On select nights, guests can watch the park fireworks from the lounge with a synchronised broadcast of the soundtrack.',
    group: 'Staying',
    link: { label: 'See the club-level room', to: '/rooms#club' },
  },
  {
    q: 'How many pools and waterslides are there?',
    a: 'Two Monorail-themed waterslides with a water play area, plus the E-Ticket and D-Ticket pools, the Mickey and Minnie whirlpool spas, and the palace-shaped pool at the Villas with its Steamboat Willie splash pad. Private cabanas are available for an additional fee.',
    group: 'Staying',
    link: { label: 'Pools and recreation in detail', to: '/recreation' },
  },
  {
    q: 'Is parking free?',
    a: 'No. Parking is listed as paid on the business listing. The listing does not publish a tariff, and this site does not guess one — ask the hotel for current rates.',
    group: 'Getting there',
  },
  {
    q: 'Which restaurants are inside the hotel?',
    a: `${venues.map((v) => v.name).join(', ')} — all located on Floor 1.`,
    group: 'Eating',
    link: { label: 'Full dining guide', to: '/dining' },
  },
  {
    q: 'What time does breakfast start?',
    a: `Goofy's Kitchen and Tangaroa Terrace Tropical Bar & Grill both show a next opening time of ${venues[0]!.opensAt}, and Trader Sam's Enchanted Tiki Bar shows ${venues[2]!.opensAt}. Closing times are not published on the listing.`,
    group: 'Eating',
  },
  {
    q: 'Can I book a room through this website?',
    a: 'No — and deliberately so. This is an independent reference site with no backend, no database and no payment processing. It will never accept a reservation or issue a confirmation. To book, call the hotel or use its official site.',
    group: 'Booking',
    external: { label: 'Official hotel website', href: business.website },
  },
  {
    q: 'How do I get current room rates?',
    a: 'Rates change by date and by third-party seller, which is why no nightly figure is printed on this site. Google surfaces live rates for the hotel; the most reliable source is the hotel itself, on the telephone or its official booking page.',
    group: 'Booking',
    link: { label: 'Build an arrival brief instead', to: '/plan' },
  },
  {
    q: 'What is the guest rating?',
    a: `Google shows ${business.rating.score} from ${business.rating.count.toLocaleString('en-US')} reviews. Tripadvisor, surfaced through Google Hotels, shows ${business.secondaryRating.score} from ${business.secondaryRating.count.toLocaleString('en-US')}. Both figures are reproduced as published.`,
    group: 'This site',
    link: { label: 'See how the numbers compare', to: '/notes' },
  },
  {
    q: 'How was the information on this site verified?',
    a: 'Every business fact came from the hotel’s public Google Maps listing or from the official property pages that listing links to, read on 13 December 2026. Anything the listing does not state is explicitly marked as unpublished rather than filled in.',
    group: 'This site',
    link: { label: 'Read the full verification ledger', to: '/notes' },
  },
  {
    q: 'Is this an official Disney website?',
    a: 'No. It is an independent guide designed and built by KERIFEM DIGITAL VENTURES as a proposed commercial solution. It is not affiliated with, endorsed by, or commissioned by the hotel or its parent company.',
    group: 'This site',
  },
];

const GROUPS = ['All', 'Booking', 'Staying', 'Eating', 'Getting there', 'This site'] as const;

export default function Faq() {
  useSeo({
    title: 'Questions Guests Ask',
    description:
      'Straight answers about Disneyland Hotel, Anaheim: check-in times, the walk to Disneyland Park, parking, breakfast opening times, room types, the club lounge and why this site cannot take bookings.',
    path: '/faq',
  });

  const [group, setGroup] = useState<(typeof GROUPS)[number]>('All');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((f) => {
      const groupOk = group === 'All' || f.group === group;
      if (!groupOk) return false;
      if (!q) return true;
      return f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
    });
  }, [group, query]);

  return (
    <>
      <PageHero
        eyebrow="Questions"
        title={
          <>
            What guests
            <span className="italic"> actually ask.</span>
          </>
        }
        lede="Fifteen questions, answered only as far as the published record allows. Where the answer is not published, the answer says so."
        imageName="adventure-tower"
        imageAlt="A blue Adventure Tower sign bearing an elephant, at the base of the hotel tower."
        meta={[
          { label: 'Questions', value: `${faqs.length}` },
          { label: 'Topics', value: '5' },
          { label: 'Call the hotel', value: business.phone.display },
          { label: 'Re-verified', value: '13 Dec 2026' },
        ]}
        trail="Questions"
      />

      <section className="bg-paper pb-20 lg:pb-28" aria-labelledby="faq-title">
        <div className="shell">
          <h2 id="faq-title" className="sr-only">
            Frequently asked questions
          </h2>

          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Filter rail */}
            <div className="lg:col-span-4">
              <Reveal>
                <div className="lg:sticky lg:top-24">
                  <label htmlFor="faq-search" className="field-label">
                    Search the questions
                  </label>
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"
                      aria-hidden="true"
                    />
                    <input
                      id="faq-search"
                      type="search"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setOpen(0);
                      }}
                      placeholder="e.g. parking, breakfast, check-in"
                      className="field pl-9"
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {GROUPS.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => {
                          setGroup(g);
                          setOpen(0);
                        }}
                        aria-pressed={group === g}
                        className={`rounded-full border px-3 py-1.5 text-[0.75rem] font-medium transition-all duration-300 ${
                          group === g
                            ? 'border-ink-900 bg-ink-900 text-paper'
                            : 'border-ink-300 text-ink-700 hover:border-ink-500 hover:bg-ink-100/60'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 rounded-2xl border border-brass-200 bg-brass-50 p-5">
                    <p className="text-[0.66rem] font-semibold uppercase tracking-[0.15em] text-brass-700">
                      Still unsure?
                    </p>
                    <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-700">
                      This site can only tell you what is published. The hotel can tell you
                      everything else.
                    </p>
                    <a href={business.phone.href} className="btn btn-sm btn-primary mt-4 w-full">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{business.phone.display}</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Accordion */}
            <div className="lg:col-span-8">
              <p className="mb-4 text-[0.76rem] text-ink-500" role="status" aria-live="polite">
                Showing {filtered.length} of {faqs.length} questions
              </p>

              {filtered.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-ink-300 p-10 text-center">
                  <p className="font-display text-[1.3rem] text-ink-800">No match for “{query}”</p>
                  <p className="mt-2 text-[0.86rem] text-ink-500">
                    Try a broader term, or call the hotel directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setGroup('All');
                    }}
                    className="btn btn-sm btn-outline mt-5"
                  >
                    <span>Clear filters</span>
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-ink-200 border-y border-ink-200">
                  {filtered.map((f, i) => {
                    const isOpen = open === i;
                    return (
                      <li key={f.q}>
                        <h3>
                          <button
                            type="button"
                            onClick={() => setOpen(isOpen ? null : i)}
                            aria-expanded={isOpen}
                            aria-controls={`faq-panel-${i}`}
                            className="flex w-full items-start justify-between gap-5 py-5 text-left transition-colors hover:text-brass-700"
                          >
                            <span className="font-display text-[1.14rem] leading-snug text-ink-950 sm:text-[1.24rem]">
                              {f.q}
                            </span>
                            <span
                              className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-all duration-400 ${
                                isOpen
                                  ? 'rotate-180 border-brass-500 bg-brass-500 text-ink-950'
                                  : 'border-ink-300 text-ink-600'
                              }`}
                              aria-hidden="true"
                            >
                              <ChevronDown className="h-3.5 w-3.5" />
                            </span>
                          </button>
                        </h3>
                        <div
                          id={`faq-panel-${i}`}
                          className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="pb-6 pr-10">
                              <p className="max-w-[62ch] text-[0.92rem] leading-relaxed text-ink-600">
                                {f.a}
                              </p>
                              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                                {f.link && (
                                  <Link to={f.link.to} className="link-quiet text-[0.84rem]">
                                    {f.link.label}
                                  </Link>
                                )}
                                {f.external && (
                                  <a
                                    href={f.external.href}
                                    target={f.external.href.startsWith('http') ? '_blank' : undefined}
                                    rel={
                                      f.external.href.startsWith('http')
                                        ? 'noopener noreferrer'
                                        : undefined
                                    }
                                    className="link-quiet text-[0.84rem]"
                                  >
                                    {f.external.label}
                                    {f.external.href.startsWith('http') && (
                                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                    )}
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
