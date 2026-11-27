import { ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '@/src/lib/utils';

type RevealVariant = 'up' | 'scale' | 'fade';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Delay in seconds (kept compact so below-fold sections appear rapidly while scrolling) */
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
        threshold: 0.01,
        // Pre-trigger 240px ahead of bottom viewport edge so content reveals before entering view
        rootMargin: '0px 0px 240px 0px',
      }
    );
  }
  return sharedObserver;
}

/**
 * Single-transition GPU-composited scroll reveal backed by a shared IntersectionObserver.
 * Avoids post-animation React state swaps so scrolling stays smooth without frame drops.
 */
export default function ScrollReveal({
  children,
  className,
  delay = 0,
  variant = 'up',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const trigger = () => setVisible(true);

    const observer = getObserver();
    if (!observer) {
      trigger();
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 240) {
      trigger();
      return;
    }

    callbacks.set(el, trigger);
    observer.observe(el);

    return () => {
      callbacks.delete(el);
      observer.unobserve(el);
    };
  }, [visible]);

  const delayMs = Math.min(Math.round(delay * 1000), 80);

  return (
    <div
      ref={ref}
      data-sr-variant={variant}
      style={
        visible && delayMs > 0
          ? ({ '--sr-delay': `${delayMs}ms` } as React.CSSProperties)
          : undefined
      }
      className={cn(
        visible ? 'scroll-reveal-anim' : 'scroll-reveal-hidden',
        className
      )}
    >
      {children}
    </div>
  );
}
