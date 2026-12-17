import { useCallback, useEffect, useRef, useState } from 'react';

export type ClipboardStatus = 'idle' | 'copied' | 'error';

function fallbackCopy(text: string): boolean {
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  const previous = document.activeElement;
  try {
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '0';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    return Boolean(ok);
  } catch {
    return false;
  } finally {
    textarea.remove();
    if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
  }
}

export function useClipboard(resetAfterMs = 2200) {
  const [status, setStatus] = useState<ClipboardStatus>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      let ok: boolean;
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function' &&
        typeof window !== 'undefined' &&
        window.isSecureContext
      ) {
        try {
          await navigator.clipboard.writeText(text);
          ok = true;
        } catch {
          ok = fallbackCopy(text);
        }
      } else {
        ok = fallbackCopy(text);
      }

      setStatus(ok ? 'copied' : 'error');
      if (ok && resetAfterMs > 0 && typeof window !== 'undefined') {
        timerRef.current = window.setTimeout(() => {
          setStatus('idle');
          timerRef.current = null;
        }, resetAfterMs);
      }
      return ok;
    },
    [resetAfterMs],
  );

  const reset = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setStatus('idle');
  }, []);

  return { status, copy, reset };
}
