import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import portraitFull from '@/assets/images/ganesh-portrait.webp';
import { ENABLE_PROFILE_PRANK } from '@/config/easterEgg';
import { PROFILE } from '@/data/profile';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const PORTRAIT_ASPECT = 480 / 600;
const GIF_ASPECT = 166 / 300;
const REVEAL_HOLD_MS = 380;
const CLOSE_DURATION_MS = 280;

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
  const maxW = Math.max(160, Math.min(vw - 40, 360));
  const maxH = Math.max(200, Math.min(vh - 112, 500));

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
    return { transform: 'translate3d(0, 12px, 0) scale(0.92, 0.92)', radius: 22 };
  }
  const dx = origin.x + origin.width / 2 - (target.x + target.width / 2);
  const dy = origin.y + origin.height / 2 - (target.y + target.height / 2);
  const sx = Math.max(0.08, origin.width / Math.max(1, target.width));
  const sy = Math.max(0.08, origin.height / Math.max(1, target.height));
  const avgScale = (sx + sy) / 2;
  return {
    transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`,
    radius: Math.round(20 / Math.max(0.15, avgScale)),
  };
}

function loadPrankGif(): Promise<string> {
  if (!ENABLE_PROFILE_PRANK) {
    return Promise.reject(new Error('Prank disabled'));
  }
  return import('@/assets/media/profile-easter-egg.gif').then((mod) => {
    if (!mod.default) {
      throw new Error('Prank asset unavailable');
    }
    return mod.default;
  });
}

export function ProfilePortraitViewer({
  originRect,
  triggerRef,
  onCloseComplete,
}: ProfilePortraitViewerProps) {
  const reducedMotion = useReducedMotion();

  const [targetRect, setTargetRect] = useState<ViewerRect>(() =>
    computeTargetRect(ENABLE_PROFILE_PRANK ? GIF_ASPECT : PORTRAIT_ASPECT),
  );
  const [phase, setPhase] = useState<'opening' | 'open' | 'closing'>(() =>
    reducedMotion ? 'open' : 'opening',
  );
  const [morphTransform, setMorphTransform] = useState<string>(() =>
    reducedMotion
      ? 'translate3d(0, 0, 0) scale(1, 1)'
      : computeOriginInverse(originRect, targetRect).transform,
  );
  const [morphRadius, setMorphRadius] = useState<number>(() =>
    reducedMotion
      ? 24
      : computeOriginInverse(originRect, targetRect).radius,
  );
  const [backdropVisible, setBackdropVisible] = useState<boolean>(() => reducedMotion);

  const [gifSrc, setGifSrc] = useState<string | null>(null);
  const [gifDecoded, setGifDecoded] = useState(false);
  const [gifFailed, setGifFailed] = useState(false);
  const [revealReady, setRevealReady] = useState(false);

  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dragStartYRef = useRef<number | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const sessionRef = useRef(1);
  const closingTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (closingTimerRef.current !== null) {
      window.clearTimeout(closingTimerRef.current);
      closingTimerRef.current = null;
    }
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }, []);

  // Preload GIF asynchronously only when prank toggle is active
  useEffect(() => {
    if (!ENABLE_PROFILE_PRANK) return;
    let alive = true;
    const session = sessionRef.current;

    void loadPrankGif()
      .then((url) => {
        if (!alive || sessionRef.current !== session) return;
        const img = new window.Image();
        img.onload = () => {
          if (!alive || sessionRef.current !== session) return;
          setGifSrc(url);
          setGifDecoded(true);
        };
        img.onerror = () => {
          if (!alive || sessionRef.current !== session) return;
          setGifFailed(true);
        };
        img.src = url;
      })
      .catch(() => {
        if (!alive || sessionRef.current !== session) return;
        setGifFailed(true);
      });

    return () => {
      alive = false;
    };
  }, []);

  // Animate shared-element expansion, lock scroll, handle resize, and focus close button
  useEffect(() => {
    const activeSession = sessionRef.current;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    let raf1 = 0;
    let raf2 = 0;

    if (reducedMotion) {
      revealTimerRef.current = window.setTimeout(() => {
        if (sessionRef.current === activeSession) {
          setRevealReady(true);
        }
      }, 150);
    } else {
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (sessionRef.current !== activeSession) return;
          setMorphTransform('translate3d(0, 0, 0) scale(1, 1)');
          setMorphRadius(26);
          setBackdropVisible(true);
          setPhase('open');
        });
      });

      revealTimerRef.current = window.setTimeout(() => {
        if (sessionRef.current === activeSession) {
          setRevealReady(true);
        }
      }, REVEAL_HOLD_MS);
    }

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });

    const handleResize = () => {
      const nextAspect = ENABLE_PROFILE_PRANK && !gifFailed ? GIF_ASPECT : PORTRAIT_ASPECT;
      setTargetRect(computeTargetRect(nextAspect));
    };
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      cancelAnimationFrame(focusTimer);
      clearTimers();
      window.removeEventListener('resize', handleResize);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [clearTimers, gifFailed, reducedMotion]);

  const requestClose = useCallback(() => {
    if (phase === 'closing') return;
    sessionRef.current += 1;
    const closingSession = sessionRef.current;
    clearTimers();

    setPhase('closing');
    setRevealReady(false);
    setBackdropVisible(false);
    setDragY(0);
    setIsDragging(false);

    if (reducedMotion) {
      closingTimerRef.current = window.setTimeout(() => {
        if (sessionRef.current !== closingSession) return;
        onCloseComplete();
        requestAnimationFrame(() => {
          triggerRef.current?.focus({ preventScroll: true });
        });
      }, 140);
      return;
    }

    const liveRect = triggerRef.current?.getBoundingClientRect();
    const back = computeOriginInverse(
      liveRect
        ? { x: liveRect.left, y: liveRect.top, width: liveRect.width, height: liveRect.height }
        : originRect,
      targetRect,
    );
    setMorphTransform(back.transform);
    setMorphRadius(back.radius);

    closingTimerRef.current = window.setTimeout(() => {
      if (sessionRef.current !== closingSession) return;
      onCloseComplete();
      requestAnimationFrame(() => {
        triggerRef.current?.focus({ preventScroll: true });
      });
    }, CLOSE_DURATION_MS);
  }, [clearTimers, onCloseComplete, originRect, phase, reducedMotion, targetRect, triggerRef]);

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
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartYRef.current = e.clientY;
    activePointerIdRef.current = e.pointerId;
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onCardPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging || activePointerIdRef.current !== e.pointerId || dragStartYRef.current === null) return;
    const rawDelta = e.clientY - dragStartYRef.current;
    setDragY(rawDelta * 0.85);
  };

  const onCardPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging || activePointerIdRef.current !== e.pointerId) return;
    const movedY = dragY;
    dragStartYRef.current = null;
    activePointerIdRef.current = null;
    setIsDragging(false);
    if (Math.abs(movedY) > 85) {
      requestClose();
    } else {
      setDragY(0);
    }
  };

  const showGif =
    ENABLE_PROFILE_PRANK && !gifFailed && gifDecoded && gifSrc !== null && revealReady && phase !== 'closing';
  const dragOpacityFactor = Math.max(0.35, 1 - Math.abs(dragY) / 360);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${PROFILE.name} portrait viewer`}
      data-lenis-prevent=""
      data-viewer-phase={phase}
      data-gif-revealed={showGif ? 'true' : 'false'}
      className="fixed inset-0 z-[110] touch-none select-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          requestClose();
        }
      }}
    >
      {/* Frosted iOS Photos backdrop */}
      <div
        aria-hidden="true"
        onClick={requestClose}
        style={{
          opacity: backdropVisible ? dragOpacityFactor : 0,
          transition: isDragging
            ? 'none'
            : reducedMotion
              ? 'opacity 140ms linear'
              : 'opacity 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="fixed inset-0 bg-[#EEF1F6]/75 dark:bg-[#040508]/80 backdrop-blur-2xl"
      />

      {/* Top-right native circular close button */}
      <button
        ref={closeBtnRef}
        type="button"
        onClick={requestClose}
        aria-label="Close portrait viewer"
        style={{
          opacity: backdropVisible ? 1 : 0,
          transition: reducedMotion ? 'opacity 140ms linear' : 'opacity 200ms ease',
        }}
        className="fixed top-[max(18px,env(safe-area-inset-top))] right-[max(18px,env(safe-area-inset-right))] z-[120] inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/[0.08] dark:bg-white/[0.14] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-black/[0.14] [@media(hover:hover)_and_(pointer:fine)]:dark:hover:bg-white/[0.22] active:scale-95 border border-black/[0.08] dark:border-white/[0.16] text-[var(--text-primary)] backdrop-blur-md shadow-sm transition-[background-color,transform] duration-150 cursor-pointer touch-manipulation"
      >
        <X className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
      </button>

      {/* Shared-element morphing photo frame */}
      <div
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
          borderRadius: `${morphRadius}px`,
          transform:
            dragY !== 0
              ? `translate3d(0, ${dragY.toFixed(1)}px, 0) scale(${Math.max(0.88, 1 - Math.abs(dragY) / 1400).toFixed(4)})`
              : morphTransform,
          transformOrigin: 'center center',
          transition: isDragging
            ? 'none'
            : reducedMotion
              ? 'opacity 140ms linear'
              : phase === 'closing'
                ? `transform ${CLOSE_DURATION_MS}ms cubic-bezier(0.32, 0, 0.24, 1), border-radius ${CLOSE_DURATION_MS}ms cubic-bezier(0.32, 0, 0.24, 1), opacity 200ms ease`
                : 'transform 380ms cubic-bezier(0.22, 1.08, 0.36, 1), border-radius 380ms cubic-bezier(0.22, 1.08, 0.36, 1), opacity 180ms ease',
          opacity: phase === 'closing' && reducedMotion ? 0 : 1,
          willChange: 'transform, border-radius, opacity',
        }}
        className="z-[115] overflow-hidden bg-[var(--surface-secondary)] border border-black/[0.1] dark:border-white/[0.14] shadow-[0_24px_64px_rgba(0,0,0,0.28)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.68)]"
      >
        {/* Crisp professional portrait shown during expansion & close (and fallback) */}
        <img
          src={portraitFull}
          alt={`Portrait of ${PROFILE.name}`}
          width={480}
          height={600}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover object-[50%_20%]"
          style={{
            opacity: showGif ? 0 : 1,
            transition: reducedMotion ? 'opacity 140ms linear' : 'opacity 220ms cubic-bezier(0.25, 0.1, 0.25, 1)',
          }}
        />

        {/* Secret animated GIF revealed cleanly after expansion settles */}
        {ENABLE_PROFILE_PRANK && gifSrc && !gifFailed ? (
          <img
            src={gifSrc}
            alt="Animated portrait surprise"
            width={166}
            height={300}
            draggable={false}
            onError={() => setGifFailed(true)}
            className="absolute inset-0 w-full h-full object-contain"
            style={{
              opacity: showGif ? 1 : 0,
              transition: reducedMotion ? 'opacity 140ms linear' : 'opacity 220ms cubic-bezier(0.25, 0.1, 0.25, 1)',
            }}
          />
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
