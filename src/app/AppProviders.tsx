import { type ReactNode, useMemo } from 'react';
import { IslandProvider } from '@/lib/island';
import { AppearanceProvider } from '@/features/appearance/AppearanceProvider';
import { FeedbackProvider } from '@/features/feedback/FeedbackContext';

export function AppProviders({ children }: { children: ReactNode }) {
  const islandMetrics = useMemo(
    () => ({
      compact: {
        maxSlotWidth: 84,
        maxWidth: 276,
      },
      expanded: {
        radius: 46,
        padding: {
          top: 16,
          side: 20,
          trailing: 20,
          bottom: 20,
        },
        bottomInset: 2,
        rowGap: 10,
        centerTop: 0,
        maxHeight: 340,
      },
      contentClip: {
        radius: 40,
      },
    }),
    [],
  );

  return (
    <AppearanceProvider>
      <FeedbackProvider>
        <IslandProvider metrics={islandMetrics} reducedMotion="user" devtools={false}>
          {children}
        </IslandProvider>
      </FeedbackProvider>
    </AppearanceProvider>
  );
}
