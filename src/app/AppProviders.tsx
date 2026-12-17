import type { ReactNode } from 'react';
import { AppearanceProvider } from '@/features/appearance/AppearanceProvider';
import { FeedbackProvider } from '@/features/feedback/FeedbackContext';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AppearanceProvider>
      <FeedbackProvider>{children}</FeedbackProvider>
    </AppearanceProvider>
  );
}
