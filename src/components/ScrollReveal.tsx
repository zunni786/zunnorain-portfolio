import { ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '@/src/lib/utils';

type RevealVariant = 'up' | 'scale' | 'fade';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds (converted to ms for CSS compositor animation) */
  delay?: number;
  variant?: RevealVariant;
  amount?: number;
}

type ObserverCallback = () => void;

const callbacks = new WeakMap<Element, ObserverCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = callbacks.get(entry.target);
            if (cb) {
              callbacks.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
              cb();
            }
          }
        }
      },
      {
        threshold: 0.03,
        rootMargin: '0px 0px -8px 0px',
      }
    );
  }
  return sharedObserver;
}

/**
 * Zero-jitter GPU-composited scroll bounce reveal backed by a single shared IntersectionObserver.
 * Tuned for 60/120fps across mobile & desktop viewports.
 */
export default function ScrollReveal({
  children,
  className,
  delay = 0,
  variant = 'up',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<'hidden' | 'animating' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'hidden';
  });

  useEffect(() => {
    if (phase !== 'hidden') return;
    const el = ref.current;
    if (!el) return;

    const trigger = () => {
      setPhase((prev) => (prev === 'hidden' ? 'animating' : prev));
    };

    const observer = getObserver();
    if (!observer) {
      trigger();
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      const raf = window.requestAnimationFrame(trigger);
      return () => window.cancelAnimationFrame(raf);
    }

    callbacks.set(el, trigger);
    observer.observe(el);

    return () => {
      callbacks.delete(el);
      observer.unobserve(el);
    };
  }, [phase]);

  const delayMs = Math.round(delay * 1000);

  return (
    <div
      ref={ref}
      data-sr-variant={variant}
      onAnimationEnd={() => setPhase('done')}
      style={
        phase === 'animating' && delayMs > 0
          ? ({ '--sr-delay': `${delayMs}ms` } as React.CSSProperties)
          : undefined
      }
      className={cn(
        phase === 'hidden' && 'scroll-reveal-hidden',
        phase === 'animating' && 'scroll-reveal-anim',
        phase === 'done' && 'scroll-reveal-done',
        className
      )}
    >
      {children}
    </div>
  );
}
