import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import portraitFull from '@/assets/images/ganesh-portrait.webp';
import { PROFILE } from '@/data/profile';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const PORTRAIT_ASPECT = 480 / 600;
const OPEN_DURATION_MS = 280;
const CLOSE_DURATION_MS = 220;
const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';
const EASE_CLOSE = 'cubic-bezier(0.32, 0, 0.24, 1)';

export interface ViewerRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ProfilePortraitViewerProps {
  originRect: ViewerRect | null;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onCloseComplete: () => void;
}

function computeTargetRect(aspect: number): ViewerRect {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
  const maxW = Math.max(160, Math.min(vw - 40, 480));
  const maxH = Math.max(200, Math.min(vh - 112, 600));

  let width = maxW;
  let height = Math.round(width / aspect);
  if (height > maxH) {
    height = maxH;
    width = Math.round(height * aspect);
  }

  return {
    x: Math.round((vw - width) / 2),
    y: Math.round((vh - height) / 2),
    width,
    height,
  };
}

function computeOriginInverse(origin: ViewerRect | null, target: ViewerRect) {
  if (!origin) {
    return { transform: 'translate3d(0, 12px, 0) scale(0.92, 0.92)' };
  }
  const dx = origin.x + origin.width / 2 - (target.x + target.width / 2);
  const dy = origin.y + origin.height / 2 - (target.y + target.height / 2);
  const sx = Math.max(0.08, origin.width / Math.max(1, target.width));
  const sy = Math.max(0.08, origin.height / Math.max(1, target.height));
  return {
    transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`,
  };
}

export function ProfilePortraitViewer({
  originRect,
  triggerRef,
  onCloseComplete,
}: ProfilePortraitViewerProps) {
  const reducedMotion = useReducedMotion();
  const [targetRect, setTargetRect] = useState<ViewerRect>(() =>
    computeTargetRect(PORTRAIT_ASPECT),
  );

  const cardRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const dragStartYRef = useRef<number | null>(null);
  const dragStartTimeRef = useRef<number>(0);
  const dragYRef = useRef(0);
  const activePointerIdRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const isClosingRef = useRef(false);
  const closingTimerRef = useRef<number | null>(null);
  const hasAnimatedOpenRef = useRef(false);

  const clearTimers = useCallback(() => {
    if (closingTimerRef.current !== null) {
      window.clearTimeout(closingTimerRef.current);
      closingTimerRef.current = null;
    }
  }, []);

  // Lock scroll without horizontal layout shift and launch compositor morph before first paint
  useLayoutEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const scrollbarWidth = Math.max(0, window.innerWidth - html.clientWidth);

    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlPaddingRight = html.style.paddingRight;

    body.style.overflow = 'hidden';
    html.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      html.style.paddingRight = `${scrollbarWidth}px`;
    }

    const card = cardRef.current;
    const backdrop = backdropRef.current;
    const closeBtn = closeBtnRef.current;

    if (!hasAnimatedOpenRef.current && card && backdrop && closeBtn) {
      hasAnimatedOpenRef.current = true;
      if (reducedMotion) {
        card.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
        backdrop.style.opacity = '1';
        closeBtn.style.opacity = '1';
      } else {
        const inverse = computeOriginInverse(originRect, targetRect).transform;
        card.style.transition = 'none';
        card.style.transform = inverse;
        backdrop.style.transition = 'none';
        backdrop.style.opacity = '0';
        closeBtn.style.transition = 'none';
        closeBtn.style.opacity = '0';

        // Flush only the fixed card's initial transform so the open transition runs on frame 1
        card.getBoundingClientRect();

        card.style.transition = `transform ${OPEN_DURATION_MS}ms ${EASE_OUT}`;
        card.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
        backdrop.style.transition = `opacity 220ms ${EASE_OUT}`;
        backdrop.style.opacity = '1';
        closeBtn.style.transition = `opacity 200ms ${EASE_OUT}`;
        closeBtn.style.opacity = '1';
      }
    }

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });

    const handleResize = () => {
      setTargetRect(computeTargetRect(PORTRAIT_ASPECT));
    };
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(focusTimer);
      clearTimers();
      window.removeEventListener('resize', handleResize);
      body.style.overflow = prevBodyOverflow;
      html.style.overflow = prevHtmlOverflow;
      html.style.paddingRight = prevHtmlPaddingRight;
    };
  }, [clearTimers, originRect, reducedMotion, targetRect]);

  const requestClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    isDraggingRef.current = false;
    clearTimers();

    const card = cardRef.current;
    const backdrop = backdropRef.current;
    const closeBtn = closeBtnRef.current;

    if (reducedMotion) {
      if (backdrop) {
        backdrop.style.transition = 'opacity 120ms linear';
        backdrop.style.opacity = '0';
      }
      if (closeBtn) {
        closeBtn.style.transition = 'opacity 120ms linear';
        closeBtn.style.opacity = '0';
      }
      if (card) {
        card.style.transition = 'opacity 120ms linear';
        card.style.opacity = '0';
      }
      closingTimerRef.current = window.setTimeout(() => {
        onCloseComplete();
        requestAnimationFrame(() => {
          triggerRef.current?.focus({ preventScroll: true });
        });
      }, 120);
      return;
    }

    const liveRect = triggerRef.current?.getBoundingClientRect();
    const back = computeOriginInverse(
      liveRect
        ? { x: liveRect.left, y: liveRect.top, width: liveRect.width, height: liveRect.height }
        : originRect,
      targetRect,
    );

    if (backdrop) {
      backdrop.style.transition = `opacity 200ms ${EASE_OUT}`;
      backdrop.style.opacity = '0';
    }
    if (closeBtn) {
      closeBtn.style.transition = 'opacity 140ms ease';
      closeBtn.style.opacity = '0';
    }
    if (card) {
      card.style.transition = `transform ${CLOSE_DURATION_MS}ms ${EASE_CLOSE}, opacity 160ms ease 50ms`;
      card.style.transform = back.transform;
      card.style.opacity = '0';
    }

    closingTimerRef.current = window.setTimeout(() => {
      onCloseComplete();
      requestAnimationFrame(() => {
        triggerRef.current?.focus({ preventScroll: true });
      });
    }, CLOSE_DURATION_MS);
  }, [clearTimers, onCloseComplete, originRect, reducedMotion, targetRect, triggerRef]);

  // Escape & Focus containment
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        requestClose();
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        closeBtnRef.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [requestClose]);

  const onCardPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isClosingRef.current) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartYRef.current = e.clientY;
    dragStartTimeRef.current = performance.now();
    dragYRef.current = 0;
    activePointerIdRef.current = e.pointerId;
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onCardPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (
      !isDraggingRef.current ||
      activePointerIdRef.current !== e.pointerId ||
      dragStartYRef.current === null
    ) {
      return;
    }
    const dy = (e.clientY - dragStartYRef.current) * 0.85;
    dragYRef.current = dy;

    const card = cardRef.current;
    const backdrop = backdropRef.current;
    if (card) {
      const scale = Math.max(0.88, 1 - Math.abs(dy) / 1400);
      card.style.transition = 'none';
      card.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    }
    if (backdrop) {
      const opacity = Math.max(0.35, 1 - Math.abs(dy) / 360);
      backdrop.style.transition = 'none';
      backdrop.style.opacity = opacity.toFixed(3);
    }
  };

  const onCardPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || activePointerIdRef.current !== e.pointerId) return;
    const movedY = dragYRef.current;
    const elapsed = Math.max(1, performance.now() - dragStartTimeRef.current);
    const velocity = Math.abs(movedY) / elapsed;

    dragStartYRef.current = null;
    activePointerIdRef.current = null;
    isDraggingRef.current = false;

    if (Math.abs(movedY) > 85 || velocity > 0.35) {
      requestClose();
    } else {
      dragYRef.current = 0;
      if (cardRef.current) {
        cardRef.current.style.transition = `transform 220ms ${EASE_OUT}`;
        cardRef.current.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
      }
      if (backdropRef.current) {
        backdropRef.current.style.transition = `opacity 200ms ${EASE_OUT}`;
        backdropRef.current.style.opacity = '1';
      }
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${PROFILE.name} portrait viewer`}
      data-lenis-prevent=""
      className="fixed inset-0 z-[110] touch-none select-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          requestClose();
        }
      }}
    >
      {/* Lightweight frosted backdrop (promoted to its own GPU layer) */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={requestClose}
        style={{ opacity: 0, willChange: 'opacity', transform: 'translateZ(0)' }}
        className="fixed inset-0 bg-[#E5E4E2]/84 dark:bg-[#0A0A0A]/88 backdrop-blur-sm"
      />

      {/* Top-right native circular close button */}
      <button
        ref={closeBtnRef}
        type="button"
        onClick={requestClose}
        aria-label="Close portrait viewer"
        style={{ opacity: 0 }}
        className="fixed top-[max(18px,env(safe-area-inset-top))] right-[max(18px,env(safe-area-inset-right))] z-[120] inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0A0A0A]/[0.1] dark:bg-white/[0.14] hover:bg-[#0A0A0A]/[0.18] dark:hover:bg-white/[0.22] border border-[#0A0A0A]/[0.12] dark:border-white/[0.18] text-[var(--text-primary)] shadow-sm transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
      </button>

      {/* Shared-element morphing photo frame */}
      <div
        ref={cardRef}
        onPointerDown={onCardPointerDown}
        onPointerMove={onCardPointerMove}
        onPointerUp={onCardPointerEnd}
        onPointerCancel={onCardPointerEnd}
        style={{
          position: 'fixed',
          left: targetRect.x,
          top: targetRect.y,
          width: targetRect.width,
          height: targetRect.height,
          transformOrigin: 'center center',
          willChange: 'transform, opacity',
        }}
        className="z-[115] overflow-hidden bg-[var(--surface-secondary)] border border-black/[0.12] dark:border-white/[0.16] shadow-[0_14px_32px_rgba(0,0,0,0.42)]"
      >
        {/* Crisp professional portrait shown during expansion & close */}
        <img
          src={portraitFull}
          alt={`Portrait of ${PROFILE.name}`}
          width={480}
          height={600}
          decoding="sync"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover object-[50%_20%]"
        />
      </div>
    </div>,
    document.body,
  );
}
