import { useRef, useState } from 'react';
import { PROFILE } from '@/data/profile';
import { ProfileAvatar } from './ProfileAvatar';
import { ProfilePortraitViewer, type ViewerRect } from './ProfilePortraitViewer';

export function PortraitButton() {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [originRect, setOriginRect] = useState<ViewerRect | null>(null);
  const portraitTriggerRef = useRef<HTMLButtonElement>(null);

  const openViewer = () => {
    const r = portraitTriggerRef.current?.getBoundingClientRect();
    setOriginRect(
      r
        ? { x: r.left, y: r.top, width: r.width, height: r.height }
        : null,
    );
    setViewerOpen(true);
  };

  return (
    <>
      <button
        ref={portraitTriggerRef}
        type="button"
        onClick={openViewer}
        aria-label={`View portrait of ${PROFILE.name}`}
        className="inline-flex shrink-0 p-0 border-0 bg-transparent rounded-[18px] min-[440px]:rounded-[22px] cursor-pointer transition-transform duration-150 ease-out hover:brightness-[1.03] active:scale-[0.95] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
      >
        <ProfileAvatar
          size="md"
          eager
          alt={`Monochrome studio portrait of ${PROFILE.name}`}
        />
      </button>
      {viewerOpen ? (
        <ProfilePortraitViewer
          originRect={originRect}
          triggerRef={portraitTriggerRef}
          onCloseComplete={() => setViewerOpen(false)}
        />
      ) : null}
    </>
  );
}
