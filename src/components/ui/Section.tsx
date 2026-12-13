import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: 'left' | 'centre';
  tone?: 'dark' | 'light';
  action?: ReactNode;
}

/**
 * The recurring editorial section header: kicker, display line, optional lede.
 *
 * The action sits with the lede rather than pinned to the column edge — a
 * button stretched across a 40ch measure reads as a banner, not a button.
 */
export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = 'left',
  tone = 'light',
  action,
}: SectionHeaderProps) {
  const centred = align === 'centre';
  const isDark = tone === 'dark';

  return (
    <div
      className={`flex flex-col gap-6 ${
        centred
          ? 'items-center text-center'
          : 'lg:flex-row lg:items-end lg:justify-between lg:gap-14'
      }`}
    >
      <Reveal className={centred ? 'text-center' : 'lg:max-w-[46%]'}>
        <p
          className={`eyebrow ${centred ? 'eyebrow-centre' : ''} ${
            isDark ? 'text-brass-400' : 'text-brass-700'
          }`}
        >
          {eyebrow}
        </p>
        <h2
          className={`mt-4 text-display text-balance ${isDark ? 'text-paper' : 'text-ink-950'} ${
            centred ? 'mx-auto max-w-[22ch]' : 'max-w-[20ch]'
          }`}
        >
          {title}
        </h2>
      </Reveal>

      {(lede || action) && (
        <Reveal
          delay={0.08}
          className={`flex flex-col gap-5 ${
            centred ? 'items-center text-center' : 'items-start lg:max-w-[42%]'
          }`}
        >
          {lede && (
            <p
              className={`text-lede text-pretty ${isDark ? 'text-ink-300' : 'text-ink-600'} ${
                centred ? 'mx-auto max-w-[52ch]' : 'max-w-[46ch]'
              }`}
            >
              {lede}
            </p>
          )}
          {action}
        </Reveal>
      )}
    </div>
  );
}
