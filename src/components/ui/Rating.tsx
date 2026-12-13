import { Star } from 'lucide-react';

interface RatingProps {
  score: number;
  count: number;
  scale?: number;
  /** "onDark" inverts contrast for photographic surfaces. */
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
  label?: string;
}

/**
 * Rating readout with a five-star glyph row.
 *
 * The numeric value is the authority; the stars are a supporting cue and are
 * aria-hidden so assistive technology reads the figure, not "star star star".
 */
export function Rating({
  score,
  count,
  scale = 5,
  tone = 'light',
  size = 'md',
  label = 'Google rating',
}: RatingProps) {
  const filled = Math.round(score);
  return (
    <div className={`flex items-center gap-2.5 ${size === 'sm' ? 'text-[0.78rem]' : 'text-sm'}`}>
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: scale }, (_, i) => (
          <Star
            key={i}
            className={`${size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'} ${
              i < filled
                ? 'fill-brass-500 text-brass-500'
                : tone === 'dark'
                  ? 'text-white/30'
                  : 'text-ink-300'
            }`}
          />
        ))}
      </div>
      <span className={`numeral font-medium ${tone === 'dark' ? 'text-paper' : 'text-ink-900'}`}>
        {score.toFixed(1)}
      </span>
      <span className={`${tone === 'dark' ? 'text-ink-300' : 'text-ink-500'}`}>
        ({count.toLocaleString('en-US')} {label.replace('Google ', '')} reviews)
      </span>
    </div>
  );
}
