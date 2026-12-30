import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

/**
 * Lightweight scroll-reveal wrapper: one IntersectionObserver per instance,
 * translate + opacity only (no layout shift), fully disabled for reduced motion.
 * Elements that are already on screen, or that were skipped past by a fast jump
 * (scrollbar drag, End key, deep link), reveal immediately so content never hides.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  variant = 'up',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: 'up' | 'scale';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setShown(true);
      return;
    }
    let done = false;
    let io: IntersectionObserver | null = null;
    let kick = 0;
    const reveal = () => {
      if (done) return;
      done = true;
      setShown(true);
      io?.disconnect();
      window.clearTimeout(kick);
    };
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Intersecting now — or already scrolled past (top moved above the viewport).
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.94) {
            reveal();
            break;
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 },
    );
    io.observe(el);
    // Safety net for browsers where the first observer callback is delayed.
    kick = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.96 && r.bottom > 0) reveal();
    }, 140);
    return () => {
      io?.disconnect();
      window.clearTimeout(kick);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn('reveal', variant === 'scale' && 'reveal-scale', shown && 'is-in', className)}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
