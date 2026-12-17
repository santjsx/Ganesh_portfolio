import type { CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import {
  type AppearanceMode,
  getSystemTheme,
  resolveAppearance,
  useAppearance,
} from '@/features/appearance/AppearanceProvider';
import { useReducedMotion } from '@/hooks/useReducedMotion';

function SunGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.15 1.15M11.45 11.45l1.15 1.15M12.6 3.4l-1.15 1.15M4.55 11.45L3.4 12.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M13.2 9.6A5.4 5.4 0 0 1 6.4 2.8a5.5 5.5 0 1 0 6.8 6.8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AutoGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 2.8a5.2 5.2 0 0 1 0 10.4V2.8Z" fill="currentColor" />
    </svg>
  );
}

const OPTIONS: readonly {
  mode: AppearanceMode;
  label: string;
  renderGlyph: () => React.ReactNode;
}[] = [
  { mode: 'light', label: 'Light', renderGlyph: () => <SunGlyph /> },
  { mode: 'dark', label: 'Dark', renderGlyph: () => <MoonGlyph /> },
  { mode: 'system', label: 'System', renderGlyph: () => <AutoGlyph /> },
];

function transitionTheme(
  next: AppearanceMode,
  currentResolved: 'light' | 'dark',
  reducedMotion: boolean,
  setMode: (mode: AppearanceMode) => void,
  triggerEl: HTMLElement | null,
) {
  const nextResolved = resolveAppearance(next, getSystemTheme());
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };

  if (!doc.startViewTransition || reducedMotion || nextResolved === currentResolved) {
    setMode(next);
    return;
  }

  const rect = triggerEl?.getBoundingClientRect();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const transition = doc.startViewTransition(() => {
    flushSync(() => setMode(next));
  });

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`,
            `circle(${maxRadius.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`,
          ],
        },
        {
          duration: 440,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    })
    .catch(() => {
      // No-op if view transition is skipped
    });
}

export function ThemeSwitcher() {
  const { mode, resolved, setMode } = useAppearance();
  const reducedMotion = useReducedMotion();
  const activeIndex = OPTIONS.findIndex((o) => o.mode === mode);

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className="theme-orbit"
      style={{ '--active-theme-index': activeIndex >= 0 ? activeIndex : 2 } as CSSProperties}
    >
      <span className="theme-orbit-thumb" aria-hidden="true" />
      {OPTIONS.map(({ mode: optionMode, label, renderGlyph }) => {
        const checked = mode === optionMode;
        const accessibleName =
          optionMode === 'system'
            ? `System theme (currently ${resolved})`
            : `${label} theme`;

        return (
          <button
            key={optionMode}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={accessibleName}
            title={accessibleName}
            onClick={(e) =>
              transitionTheme(optionMode, resolved, reducedMotion, setMode, e.currentTarget)
            }
            className="theme-orbit-btn"
          >
            {renderGlyph()}
          </button>
        );
      })}
    </div>
  );
}
