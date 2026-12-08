import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T | null>(null);
  const reducedMotion = useReducedMotion();
  const [observedVisible, setObservedVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return true;
    }
    return false;
  });

  const visible = observedVisible || reducedMotion;

  useEffect(() => {
    if (visible) return;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setObservedVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -16px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return {
    ref,
    revealProps: {
      'data-reveal': visible ? 'visible' : 'hidden',
    } as const,
  };
}
