import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useReveal<T extends HTMLElement = HTMLElement>(once = true) {
  const ref = useRef<T | null>(null);
  const reducedMotion = useReducedMotion();
  const [observedVisible, setObservedVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return true;
    }
    return false;
  });

  const visible = observedVisible || reducedMotion;

  const skipObserver = reducedMotion || (once && observedVisible);

  useEffect(() => {
    if (skipObserver) return;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        setObservedVisible(entry.isIntersecting);
        if (once && entry.isIntersecting) observer.disconnect();
      },
      { threshold: 0.05, rootMargin: '0px 0px -16px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, skipObserver]);

  return {
    ref,
    revealProps: {
      'data-reveal': visible ? 'visible' : 'hidden',
    } as const,
  };
}
