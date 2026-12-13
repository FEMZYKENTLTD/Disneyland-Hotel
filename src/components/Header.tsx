import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, Phone, X, MapPin, ChevronDown } from 'lucide-react';
import { business } from '../data/business';
import { useEscape, useScrollLock, useScrollY } from '../lib/hooks';

export interface NavItem {
  label: string;
  to: string;
  summary: string;
}

export const primaryNav: NavItem[] = [
  { label: 'Stay', to: '/rooms', summary: 'Six room and villa types' },
  { label: 'Dining', to: '/dining', summary: 'Three on-site venues' },
  { label: 'Pools & Play', to: '/recreation', summary: 'Slides, spas and cabanas' },
  { label: 'Plan', to: '/plan', summary: 'Build your arrival brief' },
  { label: 'Getting Here', to: '/getting-here', summary: 'Map, parking and phone' },
  { label: 'Gallery', to: '/gallery', summary: 'The property in pictures' },
];

/** Brand mark: an arch drawn as three stacked strokes — the castle gate, abstracted. */
function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="relative grid h-9 w-9 shrink-0 place-items-center rounded-t-full rounded-b-[5px] border border-current/35"
      >
        <span className="absolute bottom-2 h-5 w-[2px] rounded-full bg-current/80" />
        <span className="absolute bottom-2 left-2 h-3 w-[2px] rounded-full bg-current/55" />
        <span className="absolute bottom-2 right-2 h-3 w-[2px] rounded-full bg-current/55" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.06rem] font-medium tracking-[-0.015em]">
          Disneyland Hotel
        </span>
        {!compact && (
          <span className="mt-1 text-[0.56rem] font-semibold uppercase tracking-[0.22em] opacity-60">
            Anaheim · Guest Guide
          </span>
        )}
      </span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const y = useScrollY();
  const { pathname } = useLocation();

  // Only the homepage opens on a full-bleed dark photograph. Every interior
  // page has a warm paper hero, so the bar must be solid from the first frame
  // there — otherwise white navigation sits invisibly on cream.
  const hasDarkHero = pathname === '/';

  useScrollLock(open);
  useEscape(open, () => setOpen(false));

  // Solidify the bar once the hero has begun to leave the viewport.
  useEffect(() => {
    setScrolled(!hasDarkHero || y > 24);
  }, [y, hasDarkHero]);

  // Reset to the transparent state when returning to the homepage at the top.
  useEffect(() => {
    setScrolled(!hasDarkHero || window.scrollY > 24);
  }, [pathname, hasDarkHero]);

  // Close the drawer on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const onDark = !scrolled;

  return (
    <>
      <a
        href="#main"
        className="sr-only-focusable fixed top-3 left-3 z-[120] rounded-full bg-ink-950 px-5 py-3 text-sm font-semibold text-paper shadow-lg"
      >
        Skip to content
      </a>

      {/* Utility strip — the only persistent contact affordance. */}
      <div className="relative z-[61] hidden bg-ink-950 text-ink-200 lg:block">
        <div className="shell flex h-9 items-center justify-between text-[0.72rem] tracking-[0.03em]">
          <p className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-brass-400" aria-hidden="true" />
            <span>{business.address.line1}, {business.address.city}, {business.address.region} {business.address.postcode}</span>
          </p>
          <div className="flex items-center gap-5">
            <span className="text-ink-400">Check-in {business.checkIn.time} · Check-out {business.checkOut.time}</span>
            <a href={business.phone.href} className="flex items-center gap-2 text-brass-300 transition-colors hover:text-brass-200">
              <Phone className="h-3 w-3" aria-hidden="true" />
              {business.phone.display}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-[60] transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled
            ? 'border-b border-ink-200/70 bg-paper/92 shadow-[0_1px_0_rgba(7,26,43,0.04),0_10px_30px_-24px_rgba(7,26,43,0.5)] backdrop-blur-xl'
            : 'border-b border-white/12 bg-transparent'
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-6 lg:h-[4.6rem]">
          <Link
            to="/"
            aria-label="Disneyland Hotel guest guide — home"
            className={`transition-colors duration-300 ${onDark ? 'text-paper' : 'text-ink-900'}`}
          >
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {primaryNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-2 text-[0.845rem] font-medium transition-colors duration-300 ${
                    onDark
                      ? isActive
                        ? 'text-paper'
                        : 'text-paper/72 hover:text-paper'
                      : isActive
                        ? 'text-ink-900'
                        : 'text-ink-600 hover:text-ink-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3.5 -bottom-0.5 h-[1.5px] origin-left rounded-full bg-brass-500 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={business.phone.href}
              className={`hidden items-center gap-2 rounded-full px-3.5 py-2 text-[0.82rem] font-semibold transition-colors sm:inline-flex lg:hidden xl:inline-flex ${
                onDark ? 'text-paper/85 hover:text-paper' : 'text-ink-700 hover:text-ink-950'
              }`}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">{business.phone.display}</span>
              <span className="xl:hidden">Call</span>
            </a>
            <Link
              to="/plan"
              className={`btn btn-sm hidden sm:inline-flex ${
                onDark ? 'btn-ghost-light' : 'btn-primary'
              }`}
            >
              <span>Plan your stay</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                onDark
                  ? 'border-white/30 text-paper hover:bg-white/10'
                  : 'border-ink-300 text-ink-900 hover:bg-ink-100'
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      // A closed drawer must be fully inert: hidden from the accessibility tree,
      // out of the tab order, and unclickable. Keeping it merely transparent
      // would leave invisible links focusable behind the page.
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-[100] lg:hidden ${open ? '' : 'pointer-events-none'}`}
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-ink-950/55 backdrop-blur-sm transition-opacity duration-500 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        className={`absolute inset-y-0 right-0 flex w-full max-w-[26rem] flex-col bg-paper shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-ink-200/70 px-5">
          <span className="text-ink-900">
            <Wordmark compact />
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-300 text-ink-800 transition-colors hover:bg-ink-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="space-y-1">
            <li>
              <NavLink
                to="/"
                onClick={onClose}
                className="group flex items-baseline justify-between gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-ink-100/70"
              >
                <span className="font-display text-[1.35rem] text-ink-900">Home</span>
                <span className="text-[0.72rem] text-ink-500">Start here</span>
              </NavLink>
            </li>
            {primaryNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={onClose}
                  className="group flex items-baseline justify-between gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-ink-100/70"
                >
                  <span className="font-display text-[1.35rem] text-ink-900">{item.label}</span>
                  <span className="text-[0.72rem] text-ink-500">{item.summary}</span>
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to="/notes"
                onClick={onClose}
                className="group flex items-baseline justify-between gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-ink-100/70"
              >
                <span className="font-display text-[1.35rem] text-ink-900">Verified Details</span>
                <span className="text-[0.72rem] text-ink-500">Sources & notes</span>
              </NavLink>
            </li>
          </ul>

          <div className="mt-8 rounded-2xl border border-brass-200 bg-brass-50 p-5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brass-700">
              Speak to the hotel
            </p>
            <a
              href={business.phone.href}
              className="numeral mt-2 block font-display text-2xl text-ink-900"
            >
              {business.phone.display}
            </a>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                `${business.name}, ${business.address.line1}, ${business.address.city}, ${business.address.region} ${business.address.postcode}`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brass-800"
            >
              Get directions <ChevronDown className="h-3.5 w-3.5 -rotate-90" aria-hidden="true" />
            </a>
          </div>
        </nav>

        <div className="border-t border-ink-200/70 px-5 py-4">
          <Link to="/plan" onClick={onClose} className="btn btn-primary w-full">
            <span>Plan your stay</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
