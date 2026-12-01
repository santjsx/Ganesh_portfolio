import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SIGMA = 38;
const MAX_SCALE = 1.18;
const MAX_LIFT_PX = 5;
const INFLUENCE_RADIUS_PX = 108;

function hasFineHover(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/**
 * Coordinates macOS-style proximity magnification via GPU transforms on desktop hover
 * without altering document layout or activating sticky hover states on touchscreens.
 */
export function useDockMagnification(itemCount: number) {
  const reducedMotion = useReducedMotion();
  const [supportsHover, setSupportsHover] = useState<boolean>(() => hasFineHover());
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const centersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const pointerXRef = useRef<number | null>(null);
  const [isTracking, setIsTracking] = useState(false);

  const magnificationEnabled = supportsHover && !reducedMotion;

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setSupportsHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const resetItems = useCallback(() => {
    for (let i = 0; i < itemCount; i += 1) {
      const el = itemRefs.current[i];
      if (!el) continue;
      el.style.setProperty('--dock-scale', '1');
      el.style.setProperty('--dock-lift', '0px');
    }
  }, [itemCount]);

  useEffect(() => {
    if (!magnificationEnabled) {
      resetItems();
    }
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [magnificationEnabled, resetItems]);

  const measureCenters = useCallback(() => {
    centersRef.current = itemRefs.current.slice(0, itemCount).map((el) => {
      if (!el) return -1;
      const rect = el.getBoundingClientRect();
      return rect.left + rect.width / 2;
    });
  }, [itemCount]);

  const applyMagnification = useCallback(() => {
    rafRef.current = null;
    const pointerX = pointerXRef.current;
    if (pointerX === null || !magnificationEnabled) {
      resetItems();
      return;
    }

    for (let i = 0; i < itemCount; i += 1) {
      const el = itemRefs.current[i];
      const cx = centersRef.current[i];
      if (!el || cx === undefined || cx < 0 || el.dataset.dockDisabled === 'true') {
        if (el) {
          el.style.setProperty('--dock-scale', '1');
          el.style.setProperty('--dock-lift', '0px');
        }
        continue;
      }
      const dist = Math.abs(pointerX - cx);
      const weight =
        dist < INFLUENCE_RADIUS_PX ? Math.exp(-(dist * dist) / (2 * SIGMA * SIGMA)) : 0;
      const scale = 1 + (MAX_SCALE - 1) * weight;
      const lift = MAX_LIFT_PX * weight;
      el.style.setProperty('--dock-scale', scale.toFixed(4));
      el.style.setProperty('--dock-lift', `${lift.toFixed(2)}px`);
    }
  }, [itemCount, magnificationEnabled, resetItems]);

  const registerItem = useCallback(
    (index: number) => (node: HTMLElement | null) => {
      itemRefs.current[index] = node;
    },
    [],
  );

  const onDockPointerEnter = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (!magnificationEnabled || event.pointerType === 'touch') return;
      measureCenters();
      setIsTracking(true);
      pointerXRef.current = event.clientX;
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(applyMagnification);
      }
    },
    [applyMagnification, magnificationEnabled, measureCenters],
  );

  const onDockPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (!magnificationEnabled || event.pointerType === 'touch') return;
      if (centersRef.current.length !== itemCount) {
        measureCenters();
      }
      pointerXRef.current = event.clientX;
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(applyMagnification);
      }
    },
    [applyMagnification, itemCount, magnificationEnabled, measureCenters],
  );

  const onDockPointerLeave = useCallback(() => {
    pointerXRef.current = null;
    setIsTracking(false);
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    resetItems();
  }, [resetItems]);

  return {
    supportsHover,
    magnificationEnabled,
    isTracking,
    registerItem,
    onDockPointerEnter,
    onDockPointerMove,
    onDockPointerLeave,
  };
}
