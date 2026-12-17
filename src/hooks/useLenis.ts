import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from './useReducedMotion';

function isCoarsePointer(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(pointer: coarse)').matches;
}

/**
 * Manages a single Lenis smooth-scroll instance on fine-pointer desktop viewports
 * when reduced motion is not requested, and exposes shared scroll helpers.
 */
export function useLenis() {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const wake = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    if (
      reducedMotion ||
      isCoarsePointer() ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return undefined;
    }

    let rafId: number | null = null;
    let lenis: Lenis | null = null;

    try {
      lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.95,
        smoothWheel: true,
      });
    } catch {
      return undefined;
    }

    lenisRef.current = lenis;

    // Advance only during smooth scrolling. Exclude idle time from the next frame.
    let clock = 1;
    let previous = 0;
    lenis.raf(clock);
    const tick = (time: number) => {
      rafId = null;
      if (!lenis || lenis.isScrolling !== 'smooth') return;
      clock += Math.min(50, Math.max(0, time - previous));
      previous = time;
      lenis.raf(clock);
      if (lenis.isScrolling === 'smooth') rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId !== null) return;
      previous = performance.now();
      rafId = requestAnimationFrame(tick);
    };
    wake.current = start;
    const unsubscribe = lenis.on('virtual-scroll', start);

    return () => {
      unsubscribe();
      wake.current = undefined;
      if (rafId !== null) cancelAnimationFrame(rafId);
      lenis?.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [reducedMotion]);

  const scrollToTarget = useCallback(
    (target: string | number) => {
      if (typeof window === 'undefined') return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { immediate: reducedMotion, offset: -24, onStart: wake.current });
        return;
      }
      if (typeof target === 'number') {
        if (typeof window.scrollTo === 'function') {
          try {
            window.scrollTo({ top: target, behavior: reducedMotion ? 'auto' : 'smooth' });
          } catch {
            window.scrollTo(0, target);
          }
        }
        return;
      }
      const el = document.querySelector(target);
      if (el instanceof HTMLElement && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [reducedMotion],
  );

  const scrollToTop = useCallback(() => {
    scrollToTarget(0);
  }, [scrollToTarget]);

  return { scrollToTop, scrollToTarget };
}
