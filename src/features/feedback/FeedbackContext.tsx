import { createContext, type ReactNode, useCallback, useContext, useMemo, useRef, useState } from 'react';

export type FeedbackTone = 'success' | 'error' | 'info';

export interface FeedbackState {
  readonly id: number;
  readonly message: string;
  readonly tone: FeedbackTone;
}

interface FeedbackContextValue {
  feedback: FeedbackState | null;
  notify: (message: string, tone?: FeedbackTone, durationMs?: number) => void;
  clear: () => void;
}

const FeedbackContext = createContext<FeedbackContextValue | null>(null);

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const seqRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const clear = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setFeedback(null);
  }, []);

  const notify = useCallback((message: string, tone: FeedbackTone = 'info', durationMs = 2200) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const nextId = ++seqRef.current;
    setFeedback({ id: nextId, message, tone });

    timerRef.current = window.setTimeout(() => {
      if (seqRef.current === nextId) {
        setFeedback(null);
        timerRef.current = null;
      }
    }, durationMs);
  }, []);

  const value = useMemo(() => ({ feedback, notify, clear }), [feedback, notify, clear]);

  return <FeedbackContext.Provider value={value}>{children}</FeedbackContext.Provider>;
}

export function useFeedback(): FeedbackContextValue {
  const ctx = useContext(FeedbackContext);
  if (!ctx) {
    throw new Error('useFeedback must be used inside FeedbackProvider');
  }
  return ctx;
}
