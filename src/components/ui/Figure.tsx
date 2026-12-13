import { useState } from 'react';
import { blurFor, media, sizeFor, srcSetFor } from '../../lib/media';

interface FigureProps {
  /** Base media key, e.g. "resort-evening". */
  name: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Above-the-fold images load eagerly and skip lazy decoding. */
  priority?: boolean;
  sizes?: string;
  /** Tinted placeholder shown before the blur placeholder is painted. */
  tone?: 'ink' | 'paper' | 'brass';
}

const tones: Record<NonNullable<FigureProps['tone']>, string> = {
  ink: 'bg-ink-800',
  paper: 'bg-paper-warm',
  brass: 'bg-brass-200',
};

/**
 * Responsive image with a blur-up placeholder and no layout shift.
 *
 * The placeholder is a 24px WebP inlined at build time, so the very first
 * paint already shows the right colour and composition for the frame — no grey
 * box, no pop-in, and nothing extra to download.
 */
export function Figure({
  name,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  sizes = '100vw',
  tone = 'ink',
}: FigureProps) {
  const [loaded, setLoaded] = useState(false);
  const blur = blurFor(name);
  const { width, height } = sizeFor(name);

  return (
    <div className={`relative overflow-hidden ${tones[tone]} ${className}`}>
      {blur && (
        <img
          src={blur}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full scale-105 object-cover blur-lg transition-opacity duration-700 ${
            loaded ? 'opacity-0' : 'opacity-100'
          }`}
        />
      )}
      <img
        src={media(name)}
        srcSet={srcSetFor(name)}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        className={`relative h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          loaded ? 'scale-100 opacity-100' : 'scale-[1.02] opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
