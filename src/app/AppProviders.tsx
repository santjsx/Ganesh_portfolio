import { type ReactNode, useMemo } from 'react';
import { IslandProvider } from '@/lib/island';
import { AppearanceProvider } from '@/features/appearance/AppearanceProvider';
import { FeedbackProvider } from '@/features/feedback/FeedbackContext';

export function AppProviders({ children }: { children: ReactNode }) {
  const islandMetrics = useMemo(
    () => ({
      compact: {
        maxSlotWidth: 96,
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

  const islandMotion = useMemo(
    () => ({
      blurSkirt: {
        width: 13.3,
        gain: 0,
        max: 0,
        floor: 0,
      },
    }),
    [],
  );

  return (
    <AppearanceProvider>
      <FeedbackProvider>
        <IslandProvider metrics={islandMetrics} motion={islandMotion} reducedMotion="user" devtools={false}>
          {children}
        </IslandProvider>
      </FeedbackProvider>
    </AppearanceProvider>
  );
}
