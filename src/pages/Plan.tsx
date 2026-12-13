import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  MapPin,
  Phone,
  Printer,
  RotateCcw,
  UtensilsCrossed,
  Users,
  Waves,
  Copy,
  ShieldCheck,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { business, fullAddress } from '../data/business';
import { rooms } from '../data/rooms';
import { venues } from '../data/dining';
import { useCopy, useLocalStorage } from '../lib/hooks';
import { useSeo } from '../lib/useSeo';

interface Brief {
  travellers: string;
  room: string;
  arrival: string;
  priorities: string[];
}

const TRAVELLERS = [
  { id: 'solo', label: 'Solo', detail: 'One guest', sleeps: 1 },
  { id: 'couple', label: 'Couple', detail: 'Two guests', sleeps: 2 },
  { id: 'family', label: 'Family', detail: 'Three to four', sleeps: 4 },
  { id: 'group', label: 'Group', detail: 'Five or more', sleeps: 6 },
] as const;

const ARRIVALS = [
  { id: 'early', label: 'Before 3 PM', detail: 'Arriving ahead of check-in' },
  { id: 'checkin', label: 'Around 3 PM', detail: 'At the published check-in time' },
  { id: 'evening', label: 'Evening', detail: 'After the parks close' },
] as const;

const PRIORITIES = [
  { id: 'pools', label: 'Pools & waterslides', icon: Waves },
  { id: 'dining', label: 'Dining on site', icon: UtensilsCrossed },
  { id: 'parks', label: 'Walking to the parks', icon: MapPin },
  { id: 'quiet', label: 'A quieter room', icon: BedDouble },
  { id: 'family', label: 'Room for the whole family', icon: Users },
  { id: 'arrival', label: 'An easy arrival', icon: Clock },
] as const;

const STEPS = ['Travellers', 'Room', 'Timing', 'Priorities'] as const;

const EMPTY: Brief = { travellers: '', room: '', arrival: '', priorities: [] };

export default function Plan() {
  useSeo({
    title: 'Plan Your Stay — Arrival Brief Builder',
    description:
      'Answer four questions and get a printable arrival brief for Disneyland Hotel, Anaheim: check-in time, the nearest pool and waterslide, the earliest breakfast, walking distances and the hotel telephone number. No account, no data leaves your browser.',
    path: '/plan',
  });

  const [brief, setBrief] = useLocalStorage<Brief>('dlh-arrival-brief', EMPTY);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const { copied, copy } = useCopy();

  const complete =
    brief.travellers !== '' && brief.room !== '' && brief.arrival !== '' && brief.priorities.length > 0;

  const selectedRoom = rooms.find((r) => r.slug === brief.room);
  const selectedTravellers = TRAVELLERS.find((t) => t.id === brief.travellers);
  const selectedArrival = ARRIVALS.find((a) => a.id === brief.arrival);
  const nearestVenue = venues[0]!;

  const recommendedRooms = useMemo(() => {
    if (!selectedTravellers) return rooms;
    if (selectedTravellers.sleeps >= 4) {
      return rooms.filter((r) => r.sleeps.includes('4') || r.sleeps.includes('Larger'));
    }
    return rooms;
  }, [selectedTravellers]);

  const togglePriority = (id: string) => {
    setBrief((b) => ({
      ...b,
      priorities: b.priorities.includes(id)
        ? b.priorities.filter((p) => p !== id)
        : [...b.priorities, id],
    }));
  };

  const reset = () => {
    setBrief(EMPTY);
    setStep(0);
    setDone(false);
  };

  const briefText = useMemo(() => {
    if (!complete) return '';
    const lines = [
      'ARRIVAL BRIEF — DISNEYLAND HOTEL',
      `Prepared ${new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}`,
      '',
      `Travelling: ${selectedTravellers?.label ?? ''} (${selectedTravellers?.detail ?? ''})`,
      `Room: ${selectedRoom?.name ?? ''} — ${selectedRoom?.beds ?? ''}`,
      `Arrival: ${selectedArrival?.label ?? ''} (${selectedArrival?.detail ?? ''})`,
      `Priorities: ${brief.priorities
        .map((p) => PRIORITIES.find((x) => x.id === p)?.label)
        .filter(Boolean)
        .join(', ')}`,
      '',
      `Address: ${fullAddress}`,
      `Telephone: ${business.phone.display}`,
      `Check-in: ${business.checkIn.time} · Check-out: ${business.checkOut.time}`,
      `Earliest breakfast: ${nearestVenue.name}, ${nearestVenue.opensAt}, ${nearestVenue.floor}`,
      '',
      'This brief is a planning aid. It is not a reservation.',
    ];
    return lines.join('\n');
  }, [complete, selectedTravellers, selectedRoom, selectedArrival, brief.priorities, nearestVenue]);

  return (
    <>
      <PageHero
        eyebrow="Your arrival brief"
        title={
          <>
            Four questions.
            <span className="italic"> One page to bring.</span>
          </>
        }
        lede="This site cannot take a booking — the hotel does. What it can do is assemble everything the listing confirms into a single printable brief, so the first hour after arrival is already planned."
        imageName="entrance-sign"
        imageAlt="The Disneyland Hotel entrance sign, a blue spire with the hotel crest and Tinker Bell."
        meta={[
          { label: 'Questions', value: '4' },
          { label: 'Account needed', value: 'None' },
          { label: 'Data sent', value: 'Nothing' },
          { label: 'Output', value: 'Printable' },
        ]}
        trail="Plan"
      />

      <section className="bg-paper pb-20 lg:pb-28" aria-labelledby="builder-title">
        <div className="shell">
          <h2 id="builder-title" className="sr-only">
            Arrival brief builder
          </h2>

          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* ---------------- Builder ---------------- */}
            <Reveal className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-ink-200/70 bg-white shadow-[0_24px_60px_-40px_rgba(7,26,43,0.4)]">
                {/* Step rail */}
                <div className="flex items-center gap-1 border-b border-ink-100 bg-paper-warm/60 px-4 py-3 sm:px-6">
                  {STEPS.map((label, i) => (
                    <div key={label} className="flex flex-1 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setStep(i)}
                        aria-current={step === i ? 'step' : undefined}
                        className={`flex items-center gap-2 rounded-full px-2 py-1 text-[0.72rem] font-semibold transition-colors ${
                          i === step
                            ? 'text-ink-950'
                            : i < step
                              ? 'text-brass-700 hover:text-brass-800'
                              : 'text-ink-400 hover:text-ink-600'
                        }`}
                      >
                        <span
                          className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[0.62rem] ${
                            i < step
                              ? 'bg-brass-500 text-ink-950'
                              : i === step
                                ? 'bg-ink-900 text-paper'
                                : 'border border-ink-300 text-ink-500'
                          }`}
                        >
                          {i < step ? <Check className="h-3 w-3" aria-hidden="true" /> : i + 1}
                        </span>
                        <span className="hidden sm:inline">{label}</span>
                      </button>
                      {i < STEPS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className={`h-px flex-1 ${i < step ? 'bg-brass-400' : 'bg-ink-200'}`}
                        />
                      )}
                    </div>
                  ))}
                </div>

                <div className="p-6 sm:p-8">
                  {/* Step 1 */}
                  {step === 0 && (
                    <div>
                      <StepHead
                        n="01"
                        title="Who is travelling?"
                        body="This shapes how much room you need and which floor-plate suits you."
                      />
                      <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                        {TRAVELLERS.map((t) => (
                          <ChoiceButton
                            key={t.id}
                            active={brief.travellers === t.id}
                            onClick={() => setBrief((b) => ({ ...b, travellers: t.id }))}
                            label={t.label}
                            detail={t.detail}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 2 */}
                  {step === 1 && (
                    <div>
                      <StepHead
                        n="02"
                        title="Which room is closest to your trip?"
                        body="Every room type below is published by the hotel. You can change this once you have spoken to reception."
                      />
                      <div className="mt-6 space-y-2.5">
                        {recommendedRooms.map((r) => (
                          <button
                            key={r.slug}
                            type="button"
                            onClick={() => setBrief((b) => ({ ...b, room: r.slug }))}
                            aria-pressed={brief.room === r.slug}
                            className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-300 ${
                              brief.room === r.slug
                                ? 'border-brass-400 bg-brass-50'
                                : 'border-ink-200 hover:border-ink-300 hover:bg-ink-50/60'
                            }`}
                          >
                            <span>
                              <span className="block text-[0.94rem] font-semibold text-ink-950">
                                {r.name}
                              </span>
                              <span className="mt-0.5 block text-[0.76rem] text-ink-500">
                                {r.beds} · sleeps {r.sleeps} · {r.tower}
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                                brief.room === r.slug
                                  ? 'border-brass-500 bg-brass-500 text-ink-950'
                                  : 'border-ink-300'
                              }`}
                            >
                              {brief.room === r.slug && <Check className="h-3 w-3" />}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3 */}
                  {step === 2 && (
                    <div>
                      <StepHead
                        n="03"
                        title="When do you arrive?"
                        body={`Check-in is published as ${business.checkIn.time}, and check-out as ${business.checkOut.time}.`}
                      />
                      <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
                        {ARRIVALS.map((a) => (
                          <ChoiceButton
                            key={a.id}
                            active={brief.arrival === a.id}
                            onClick={() => setBrief((b) => ({ ...b, arrival: a.id }))}
                            label={a.label}
                            detail={a.detail}
                          />
                        ))}
                      </div>
                      <div className="mt-6 rounded-xl border border-brass-200 bg-brass-50/70 p-4">
                        <p className="text-[0.82rem] leading-relaxed text-ink-700">
                          <strong className="font-semibold">Arriving before 3 PM?</strong> Early
                          check-in is not something the listing publishes. Call reception on{' '}
                          <a href={business.phone.href} className="font-semibold underline decoration-brass-400 underline-offset-2">
                            {business.phone.display}
                          </a>{' '}
                          to ask, rather than arriving and hoping.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Step 4 */}
                  {step === 3 && (
                    <div>
                      <StepHead
                        n="04"
                        title="What matters most on this trip?"
                        body="Choose as many as apply — these become the first line of your brief."
                      />
                      <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                        {PRIORITIES.map((p) => {
                          const active = brief.priorities.includes(p.id);
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => togglePriority(p.id)}
                              aria-pressed={active}
                              className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-300 ${
                                active
                                  ? 'border-brass-400 bg-brass-50'
                                  : 'border-ink-200 hover:border-ink-300 hover:bg-ink-50/60'
                              }`}
                            >
                              <span
                                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${
                                  active ? 'bg-brass-500 text-ink-950' : 'bg-ink-100 text-ink-600'
                                }`}
                              >
                                <p.icon className="h-4 w-4" aria-hidden="true" />
                              </span>
                              <span className="text-[0.88rem] font-medium text-ink-900">
                                {p.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Nav */}
                  <div className="mt-8 flex items-center justify-between gap-3 border-t border-ink-100 pt-6">
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                      disabled={step === 0}
                      className="inline-flex items-center gap-1.5 text-[0.84rem] font-semibold text-ink-600 transition-colors hover:text-ink-950 disabled:opacity-40"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      Back
                    </button>

                    {step < STEPS.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                        className="btn btn-primary"
                      >
                        <span>Continue</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDone(true)}
                        disabled={!complete}
                        className="btn btn-brass disabled:opacity-40"
                      >
                        <span>Build my brief</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  {step === STEPS.length - 1 && !complete && (
                    <p className="mt-3 text-right text-[0.74rem] text-ink-500" role="status">
                      Complete the earlier steps and pick at least one priority.
                    </p>
                  )}
                </div>
              </div>

              <p className="mt-4 flex items-start gap-2 text-[0.76rem] leading-relaxed text-ink-500">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-600" aria-hidden="true" />
                Your answers stay in this browser’s local storage. There is no server, no account
                and no transmission of any kind.
              </p>
            </Reveal>

            {/* ---------------- Brief preview ---------------- */}
            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <div className="sticky top-24">
                  {done && complete ? (
                    <BriefCard
                      brief={brief}
                      room={selectedRoom?.name ?? ''}
                      beds={selectedRoom?.beds ?? ''}
                      travellers={selectedTravellers?.label ?? ''}
                      arrival={selectedArrival?.label ?? ''}
                      onPrint={() => window.print()}
                      onCopy={() => copy(briefText)}
                      copied={copied}
                      onReset={reset}
                      briefText={briefText}
                    />
                  ) : (
                    <div className="rounded-2xl border border-dashed border-ink-300 bg-white/60 p-6 sm:p-8">
                      <div className="flex items-center gap-2.5">
                        <ClipboardList className="h-4 w-4 text-brass-700" aria-hidden="true" />
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-ink-600">
                          Brief preview
                        </p>
                      </div>
                      <ul className="mt-6 space-y-3.5">
                        {[
                          ['Travelling', selectedTravellers?.label],
                          ['Room', selectedRoom?.name],
                          ['Arrival', selectedArrival?.label],
                          [
                            'Priorities',
                            brief.priorities.length
                              ? `${brief.priorities.length} selected`
                              : undefined,
                          ],
                        ].map(([label, value]) => (
                          <li
                            key={label}
                            className="flex items-baseline justify-between gap-4 border-b border-ink-100 pb-3 last:border-0"
                          >
                            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-ink-500">
                              {label}
                            </span>
                            <span
                              className={`text-right text-[0.88rem] ${
                                value ? 'font-medium text-ink-900' : 'text-ink-300'
                              }`}
                            >
                              {value ?? 'Not set'}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-6 text-[0.8rem] leading-relaxed text-ink-500">
                        Fill in the four steps and your brief appears here, ready to print or copy.
                      </p>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Verified facts every guest needs */}
      <section className="bg-ink-950 py-18 text-paper lg:py-24">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-brass-400">Always true</p>
            <h2 className="mt-5 max-w-[24ch] text-display text-balance">
              The facts that do not
              <span className="italic text-brass-300"> change.</span>
            </h2>
          </Reveal>

          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: MapPin, k: 'Address', v: fullAddress },
              { icon: Phone, k: 'Telephone', v: business.phone.display, href: business.phone.href },
              { icon: Clock, k: 'Check-in / out', v: `${business.checkIn.time} · ${business.checkOut.time}` },
              { icon: UtensilsCrossed, k: 'Earliest breakfast', v: `${nearestVenue.opensAt} · ${nearestVenue.name}` },
              { icon: Waves, k: 'Waterslides', v: 'Two Monorail waterslides' },
              { icon: BedDouble, k: 'Towers', v: 'Adventure · Fantasy · Frontier' },
            ].map((f) => (
              <div key={f.k} className="bg-ink-950 p-6">
                <dt className="flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.15em] text-ink-400">
                  <f.icon className="h-3 w-3 text-brass-400" aria-hidden="true" />
                  {f.k}
                </dt>
                <dd className="mt-2 text-[0.95rem] leading-snug text-paper">
                  {f.href ? (
                    <a href={f.href} className="transition-colors hover:text-brass-300">
                      {f.v}
                    </a>
                  ) : (
                    f.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

function StepHead({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div>
      <p className="numeral font-display text-[0.8rem] text-brass-700">{n}</p>
      <h3 className="mt-2 font-display text-[1.5rem] leading-snug text-ink-950">{title}</h3>
      <p className="mt-2 max-w-[46ch] text-[0.875rem] leading-relaxed text-ink-600">{body}</p>
    </div>
  );
}

function ChoiceButton({
  active,
  onClick,
  label,
  detail,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  detail: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-xl border p-4 text-left transition-all duration-300 ${
        active
          ? 'border-brass-400 bg-brass-50 shadow-[0_2px_0_0_var(--color-brass-400)]'
          : 'border-ink-200 hover:border-ink-300 hover:bg-ink-50/60'
      }`}
    >
      <span className="block text-[0.94rem] font-semibold text-ink-950">{label}</span>
      <span className="mt-0.5 block text-[0.76rem] text-ink-500">{detail}</span>
    </button>
  );
}

function BriefCard({
  brief,
  room,
  beds,
  travellers,
  arrival,
  onPrint,
  onCopy,
  copied,
  onReset,
  briefText,
}: {
  brief: Brief;
  room: string;
  beds: string;
  travellers: string;
  arrival: string;
  onPrint: () => void;
  onCopy: () => void;
  copied: boolean;
  onReset: () => void;
  briefText: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-brass-300 bg-white shadow-[0_28px_70px_-40px_rgba(7,26,43,0.45)]">
      {/* Print-friendly head */}
      <div className="bg-ink-950 px-6 py-5 text-paper">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.19em] text-brass-400">
          Arrival brief
        </p>
        <p className="mt-1.5 font-display text-[1.4rem] leading-tight">Disneyland Hotel</p>
        <p className="mt-0.5 text-[0.72rem] text-ink-400">{fullAddress}</p>
      </div>

      <div className="divide-y divide-ink-100">
        <div className="grid grid-cols-2 divide-x divide-ink-100">
          <BriefCell icon={Users} label="Travelling" value={travellers} />
          <BriefCell icon={Clock} label="Arrival" value={arrival} />
        </div>
        <BriefCell icon={BedDouble} label="Room" value={`${room} — ${beds}`} />
        <div className="px-5 py-4">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
            Priorities
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {brief.priorities.map((p) => {
              const item = PRIORITIES.find((x) => x.id === p);
              return item ? (
                <span
                  key={p}
                  className="rounded-full bg-brass-100 px-2.5 py-1 text-[0.72rem] font-medium text-brass-800"
                >
                  {item.label}
                </span>
              ) : null;
            })}
          </div>
        </div>
        <div className="px-5 py-4">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
            On the day
          </p>
          <ul className="mt-2.5 space-y-2 text-[0.83rem] text-ink-700">
            <li className="flex gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-600" aria-hidden="true" />
              Check in from {business.checkIn.time} · check out by {business.checkOut.time}
            </li>
            <li className="flex gap-2">
              <UtensilsCrossed className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-600" aria-hidden="true" />
              Earliest breakfast: {venues[0]!.name}, {venues[0]!.opensAt}, Floor 1
            </li>
            <li className="flex gap-2">
              <Waves className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-600" aria-hidden="true" />
              Two Monorail waterslides on the recreation deck
            </li>
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-600" aria-hidden="true" />
              Disneyland Park is a 15-minute walk
            </li>
          </ul>
        </div>
        <div className="px-5 py-4">
          <a
            href={business.phone.href}
            className="flex items-center justify-between gap-3 rounded-lg bg-ink-950 px-4 py-3 text-paper transition-colors hover:bg-ink-900"
          >
            <span>
              <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-400">
                Reception
              </span>
              <span className="numeral mt-0.5 block font-display text-[1.2rem] leading-none">
                {business.phone.display}
              </span>
            </span>
            <Phone className="h-4 w-4 text-brass-400" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-ink-100 bg-paper-warm/50 px-4 py-3 print:hidden">
        <button type="button" onClick={onPrint} className="btn btn-sm btn-primary">
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Print</span>
        </button>
        <button type="button" onClick={onCopy} className="btn btn-sm btn-outline">
          {copied ? (
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copied ? 'Copied' : 'Copy text'}</span>
        </button>
        <button
          type="button"
          onClick={onReset}
          className="ml-auto inline-flex items-center gap-1.5 text-[0.76rem] font-medium text-ink-500 transition-colors hover:text-ink-800"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Start over
        </button>
      </div>

      {/* Screen-reader announcement of the generated brief. */}
      <p className="sr-only" aria-live="polite">
        {briefText ? 'Arrival brief generated and ready to print.' : ''}
      </p>
    </div>
  );
}

function BriefCell({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Users;
  label: string;
  value: string;
}) {
  return (
    <div className="px-5 py-4">
      <p className="flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
        <Icon className="h-2.5 w-2.5" aria-hidden="true" />
        {label}
      </p>
      <p className="mt-1.5 text-[0.88rem] font-medium leading-snug text-ink-900">{value}</p>
    </div>
  );
}
