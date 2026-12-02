import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '@/data/profile';
import { LINKS } from '@/data/links';
import { ProfileAvatar } from './ProfileAvatar';
import { ProfilePortraitViewer, type ViewerRect } from './ProfilePortraitViewer';

export function ProfileHeader() {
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
    <section aria-labelledby="home-heading" className="apple-surface p-4 sm:p-[var(--surface-padding)]">
      <div className="flex items-center gap-[var(--space-3)] sm:gap-[var(--space-4)]">
        <button
          ref={portraitTriggerRef}
          type="button"
          onClick={openViewer}
          aria-label={`View portrait of ${PROFILE.name}`}
          className="inline-flex shrink-0 p-0 border-0 bg-transparent rounded-[18px] min-[440px]:rounded-[22px] cursor-pointer touch-manipulation transition-[transform,filter] duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:brightness-[1.04] active:scale-[0.96] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
        >
          <ProfileAvatar
            size="hero"
            eager
            alt={`Monochrome studio portrait of ${PROFILE.name}`}
          />
        </button>

        <div className="min-w-0 flex-1">
          <p className="type-heading text-[var(--text-primary)] truncate">
            {PROFILE.name}
          </p>
          <p className="mt-[var(--space-1)] type-body text-[var(--text-secondary)]">
            {PROFILE.role}
          </p>
        </div>
      </div>

      <h1
        id="home-heading"
        className="mt-[var(--space-4)] type-display text-[var(--text-primary)]"
      >
        {PROFILE.headline}
      </h1>

      <p className="mt-[var(--space-2)] type-body text-[var(--text-secondary)]">
        {PROFILE.summary}
      </p>

      <div className="mt-[var(--space-4)] flex flex-wrap items-center gap-[var(--space-2)]">
        <Link to="/projects" className="apple-btn apple-btn-primary apple-btn-compact">
          View Projects
        </Link>
        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="apple-btn apple-btn-secondary apple-btn-compact"
        >
          GitHub
        </a>
        <Link to="/contact" className="apple-btn apple-btn-quiet apple-btn-compact">
          Contact
        </Link>
      </div>

      {viewerOpen ? (
        <ProfilePortraitViewer
          originRect={originRect}
          triggerRef={portraitTriggerRef}
          onCloseComplete={() => setViewerOpen(false)}
        />
      ) : null}
    </section>
  );
}
