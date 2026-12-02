import { type KeyboardEvent, memo, useCallback } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { type AppearanceMode, useAppearance } from '@/features/appearance/AppearanceProvider';
import { useFeedback } from '@/features/feedback/FeedbackContext';

const OPTIONS: readonly { mode: AppearanceMode; label: string; Icon: typeof Monitor }[] = [
  { mode: 'system', label: 'System', Icon: Monitor },
  { mode: 'light', label: 'Light', Icon: Sun },
  { mode: 'dark', label: 'Dark', Icon: Moon },
];

export const IslandAppearance = memo(function IslandAppearance() {
  const { mode, setMode } = useAppearance();
  const { notify } = useFeedback();
  const activeIndex = OPTIONS.findIndex((opt) => opt.mode === mode);

  const selectMode = useCallback(
    (nextMode: AppearanceMode, label: string) => {
      setMode(nextMode);
      notify(label, 'info', 1800);
    },
    [notify, setMode],
  );

  const handleKeyDown = useCallback(
    (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
      let nextIndex: number | null = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIndex = (index + 1) % OPTIONS.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIndex = (index - 1 + OPTIONS.length) % OPTIONS.length;
      }
      if (nextIndex !== null) {
        event.preventDefault();
        const target = OPTIONS[nextIndex];
        selectMode(target.mode, target.label);
        const group = event.currentTarget.parentElement;
        const buttons = group?.querySelectorAll<HTMLButtonElement>('[role="radio"]');
        buttons?.[nextIndex]?.focus();
      }
    },
    [selectMode],
  );

  return (
    <div
      role="radiogroup"
      aria-label="Appearance"
      data-index={activeIndex < 0 ? 0 : activeIndex}
      className="segmented-track flex-1 min-w-0"
    >
      <span className="segmented-indicator" aria-hidden="true" />
      {OPTIONS.map((opt, idx) => {
        const checked = opt.mode === mode;
        const Icon = opt.Icon;
        return (
          <button
            key={opt.mode}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => selectMode(opt.mode, opt.label)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            className={`relative z-10 flex items-center justify-center gap-1 h-[32px] px-2 rounded-full text-[length:var(--text-secondary-size)] font-medium transition-colors cursor-pointer touch-manipulation ${
              checked ? 'text-white' : 'text-white/65 hover:text-white/90'
            }`}
          >
            <Icon className="w-3 h-3 shrink-0 hidden min-[340px]:block" strokeWidth={2} aria-hidden="true" />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
});
