import { useCallback, useEffect, useRef, useState } from 'react';
import { LINKS } from '@/data/links';
import { DockItem } from './DockItem';
import { EmailDockIcon, GitHubDockIcon, LinkedInDockIcon, TopDockIcon } from './DockIcons';
import { useDockMagnification } from './useDockMagnification';
import './footer-dock.css';

interface FooterDockProps {
  onScrollToTop: () => void;
}

export function FooterDock({ onScrollToTop }: FooterDockProps) {
  const [canScrollTop, setCanScrollTop] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const leaveTimerRef = useRef<number | null>(null);

  const {
    supportsHover,
    magnificationEnabled,
    isTracking,
    registerItem,
    onDockPointerEnter,
    onDockPointerMove,
    onDockPointerLeave,
  } = useDockMagnification(4);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const checkScrollability = () => {
      const docHeight = document.documentElement.scrollHeight;
      setCanScrollTop(docHeight > window.innerHeight + 24);
    };

    checkScrollability();
    window.addEventListener('resize', checkScrollability, { passive: true });

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(checkScrollability);
      observer.observe(document.documentElement);
      if (document.body) observer.observe(document.body);
    }

    return () => {
      window.removeEventListener('resize', checkScrollability);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  const clearLeaveTimer = useCallback(() => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const handleItemHoverStart = useCallback(
    (index: number) => {
      if (!supportsHover) return;
      clearLeaveTimer();
      setHoveredIndex(index);
    },
    [clearLeaveTimer, supportsHover],
  );

  const handleItemHoverEnd = useCallback(
    (index: number) => {
      clearLeaveTimer();
      leaveTimerRef.current = window.setTimeout(() => {
        setHoveredIndex((prev) => (prev === index ? null : prev));
      }, 45);
    },
    [clearLeaveTimer],
  );

  const handleDockLeave = useCallback(() => {
    clearLeaveTimer();
    setHoveredIndex(null);
    onDockPointerLeave();
  }, [clearLeaveTimer, onDockPointerLeave]);

  const activeTooltipIndex = focusedIndex ?? (supportsHover ? hoveredIndex : null);

  return (
    <footer aria-label="Footer Dock" className="apple-dock-footer">
      <div
        role="toolbar"
        aria-label="Quick actions"
        data-tracking={isTracking ? 'true' : 'false'}
        data-magnify={magnificationEnabled ? 'true' : 'false'}
        className="apple-dock-shell"
        onPointerEnter={onDockPointerEnter}
        onPointerMove={onDockPointerMove}
        onPointerLeave={handleDockLeave}
      >
        <div className="apple-dock-backdrop" aria-hidden="true" />

        <div className="apple-dock-items">
          <DockItem
            kind="link"
            href={LINKS.github}
            external
            label="GitHub"
            ariaLabel="GitHub"
            showTooltip={activeTooltipIndex === 0}
            itemRef={registerItem(0)}
            onHoverStart={() => handleItemHoverStart(0)}
            onHoverEnd={() => handleItemHoverEnd(0)}
            onFocusChange={(f) => setFocusedIndex(f ? 0 : null)}
          >
            <GitHubDockIcon />
          </DockItem>

          <DockItem
            kind="link"
            href={LINKS.linkedin}
            external
            label="LinkedIn"
            ariaLabel="LinkedIn"
            showTooltip={activeTooltipIndex === 1}
            itemRef={registerItem(1)}
            onHoverStart={() => handleItemHoverStart(1)}
            onHoverEnd={() => handleItemHoverEnd(1)}
            onFocusChange={(f) => setFocusedIndex(f ? 1 : null)}
          >
            <LinkedInDockIcon />
          </DockItem>

          <DockItem
            kind="link"
            href={`mailto:${LINKS.email}`}
            label="Email"
            ariaLabel={`Email ${LINKS.email}`}
            showTooltip={activeTooltipIndex === 2}
            itemRef={registerItem(2)}
            onHoverStart={() => handleItemHoverStart(2)}
            onHoverEnd={() => handleItemHoverEnd(2)}
            onFocusChange={(f) => setFocusedIndex(f ? 2 : null)}
          >
            <EmailDockIcon />
          </DockItem>

          <span className="apple-dock-separator" aria-hidden="true" />

          <DockItem
            kind="button"
            label="Back to Top"
            ariaLabel="Back to Top"
            disabled={!canScrollTop}
            onClick={onScrollToTop}
            showTooltip={activeTooltipIndex === 3}
            itemRef={registerItem(3)}
            onHoverStart={() => handleItemHoverStart(3)}
            onHoverEnd={() => handleItemHoverEnd(3)}
            onFocusChange={(f) => setFocusedIndex(f ? 3 : null)}
          >
            <TopDockIcon />
          </DockItem>
        </div>
      </div>

      <p className="apple-dock-year">&copy; {new Date().getFullYear()}</p>
    </footer>
  );
}
