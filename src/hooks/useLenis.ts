import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from './useReducedMotion';

function isCoarsePointer(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(pointer: coarse)').matches;
}

/**
 * Manages a single Lenis smooth-scroll instance on fine-pointer desktop viewports
 * when reduced motion is not requested, and exposes a shared scrollToTop helper.
 */
export function useLenis(routeKey: string): { scrollToTop: () => void } {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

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
        lerp: 0.068,
        wheelMultiplier: 0.88,
        smoothWheel: true,
      });
    } catch {
      return undefined;
    }

    lenisRef.current = lenis;

    const tick = (time: number) => {
      if (document.visibilityState === 'hidden' || !lenis) {
        rafId = null;
        return;
      }
      lenis.raf(time);
      rafId = requestAnimationFrame(tick);
    };

    const startRaf = () => {
      if (rafId === null && document.visibilityState !== 'hidden') {
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopRaf = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        stopRaf();
      } else {
        startRaf();
      }
    };

    startRaf();
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stopRaf();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      lenis?.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [reducedMotion]);

  // Reset scroll cleanly when switching primary views
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else if (typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } catch {
        // Ignore in environments where scrollTo is unimplemented
      }
    }
  }, [routeKey]);

  const scrollToTop = useCallback(() => {
    if (typeof window === 'undefined') return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: reducedMotion });
      return;
    }
    if (typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      } catch {
        window.scrollTo(0, 0);
      }
    }
  }, [reducedMotion]);

  return { scrollToTop };
}
