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
      <div className="flex items-center gap-3.5 sm:gap-4">
        <button
          ref={portraitTriggerRef}
          type="button"
          onClick={openViewer}
          aria-label={`View portrait of ${PROFILE.name}`}
          className="inline-flex shrink-0 p-0 border-0 bg-transparent rounded-[18px] min-[440px]:rounded-[22px] cursor-pointer transition-transform duration-150 ease-out hover:brightness-[1.03] active:scale-[0.95] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
        >
          <ProfileAvatar
            size="hero"
            eager
            alt={`Monochrome studio portrait of ${PROFILE.name}`}
          />
        </button>

        <div className="min-w-0 flex-1">
          <p className="text-[17.5px] min-[440px]:text-[19px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] leading-tight truncate">
            {PROFILE.name}
          </p>
          <p className="mt-0.5 text-[13.5px] font-medium text-[var(--text-secondary)] leading-snug">
            {PROFILE.role}
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12.5px] text-[var(--text-secondary)] leading-snug">
            <span
              className="w-2 h-2 rounded-full bg-[var(--success)] shrink-0"
              aria-hidden="true"
            />
            <span>{PROFILE.availability}</span>
          </p>
        </div>
      </div>

      <h1
        id="home-heading"
        className="mt-4 text-[clamp(1.65rem,4.2vw,2.05rem)] font-semibold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]"
      >
        {PROFILE.headline}
      </h1>

      <p className="mt-2 text-[14.5px] leading-[1.55] text-[var(--text-secondary)]">
        {PROFILE.summary}
      </p>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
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
