import { useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { ProfileAvatar } from './ProfileAvatar';
import { ProfilePortraitViewer, type ViewerRect } from './ProfilePortraitViewer';

export function PortraitButton({ featured = false }: { featured?: boolean } ) {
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
        className={featured ? "portrait featured-portrait" : "portrait"}
      >
        <ProfileAvatar
          size={featured ? 'hero' : 'md'}
          eager
          alt={`Monochrome studio portrait of ${PROFILE.name}`}
        />
        {featured && <Maximize2 aria-hidden="true" size={15} />}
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
