import { useEffect, useRef, useState } from 'react';
import type { ElementType, ReactNode } from 'react';

type RevealTag = 'div' | 'section' | 'li' | 'article' | 'header' | 'figure';

interface RevealProps {
  children: ReactNode;
  /** Seconds of delay, for staggering sibling reveals. */
  delay?: number;
  /** Vertical travel distance in pixels. */
  distance?: number;
  as?: RevealTag;
  className?: string;
}

/**
 * Fade-and-rise on first entry.
 *
 * Implemented with IntersectionObserver and a CSS transition rather than a
 * motion library: the effect is identical, but it costs nothing on the initial
 * JS path and the animation runs on the compositor. The observer disconnects
 * after the first reveal, so nothing is left listening.
 *
 * Motion is suppressed entirely under `prefers-reduced-motion` — in that case
 * the element renders in its final state from the first frame.
 */
export function Reveal({
  children,
  delay = 0,
  distance = 26,
  as: Tag = 'div',
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);

    if (mq.matches) {
      setShown(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    // Anything already in view on first paint reveals immediately.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Element = Tag as ElementType;

  return (
    <Element
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : `translate3d(0, ${distance}px, 0)`,
        transition: reduced
          ? 'none'
          : `opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
        willChange: shown ? undefined : 'opacity, transform',
      }}
    >
      {children}
    </Element>
  );
}
