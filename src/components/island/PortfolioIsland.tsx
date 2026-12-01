import { useCallback, useEffect, useMemo, useRef } from 'react';
import { matchPath, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ChevronDown, Info, X } from 'lucide-react';
import { useIsland } from '@/lib/island';
import { PROFILE } from '@/data/profile';
import { LINKS } from '@/data/links';
import { getProjectBySlug } from '@/data/projects';
import { useFeedback } from '@/features/feedback/FeedbackContext';
import { useClipboard } from '@/hooks/useClipboard';
import { ProfileAvatar } from '@/components/profile/ProfileAvatar';
import { IslandNavigation, type NavDestination } from './IslandNavigation';

const ACTIVITY_ID = 'portfolio-shell';

export function PortfolioIsland() {
  const location = useLocation();
  const navigate = useNavigate();
  const island = useIsland();
  const { feedback, notify } = useFeedback();
  const { copy } = useClipboard();
  const lastSignatureRef = useRef<string>('');

  const routeState = useMemo(() => {
    const projectMatch =
      matchPath('/projects/:slug', location.pathname) ??
      matchPath('/work/:slug', location.pathname);
    if (projectMatch) {
      const project = getProjectBySlug(projectMatch.params.slug);
      return {
        nav: 'projects' as NavDestination,
        pageLabel: project ? project.shortTitle : 'Projects',
        project,
      };
    }
    if (location.pathname === '/projects' || location.pathname === '/work') {
      return { nav: 'projects' as NavDestination, pageLabel: 'Projects', project: undefined };
    }
    if (location.pathname === '/skills') {
      return { nav: 'skills' as NavDestination, pageLabel: 'Skills', project: undefined };
    }
    if (location.pathname === '/about') {
      return { nav: 'about' as NavDestination, pageLabel: 'About', project: undefined };
    }
    if (location.pathname === '/contact') {
      return { nav: 'contact' as NavDestination, pageLabel: 'Contact', project: undefined };
    }
    if (location.pathname === '/') {
      return { nav: 'home' as NavDestination, pageLabel: 'Home', project: undefined };
    }
    return { nav: 'home' as NavDestination, pageLabel: '404', project: undefined };
  }, [location.pathname]);

  const handleNavigate = useCallback(
    (to: string) => {
      island.collapse();
      if (location.pathname !== to) {
        navigate(to);
        requestAnimationFrame(() => {
          document.getElementById('main-content')?.focus({ preventScroll: true });
        });
      } else {
        requestAnimationFrame(() => {
          document
            .querySelector<HTMLButtonElement>('[data-islandcn-hit="pill"]')
            ?.focus({ preventScroll: true });
        });
      }
    },
    [island, location.pathname, navigate],
  );

  const handleCopyEmail = useCallback(async () => {
    const ok = await copy(LINKS.email);
    island.collapse();
    if (ok) {
      notify('Email copied', 'success', 2200);
    } else {
      notify('Unable to copy', 'error', 2600);
      navigate('/contact', { state: { clipboardFailed: true } });
    }
  }, [copy, island, navigate, notify]);

  const compactLeading = useMemo(() => {
    if (feedback) {
      if (feedback.tone === 'success') {
        return (
          <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#30D158] whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            <span>Copied</span>
          </span>
        );
      }
      if (feedback.tone === 'error') {
        return (
          <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#FF453A] whitespace-nowrap">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            <span>Error</span>
          </span>
        );
      }
      return (
        <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#4DA3FF] whitespace-nowrap">
          <Info className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
          <span>Theme</span>
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-tight text-white whitespace-nowrap">
        <span
          className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-[5px] bg-white/[0.14] text-[9.5px] font-bold text-white shrink-0"
          aria-hidden="true"
        >
          {PROFILE.initials}
        </span>
        <span>Ganesh</span>
      </span>
    );
  }, [feedback]);

  const compactTrailing = useMemo(() => {
    if (feedback) {
      const shortValue =
        feedback.message === 'Email copied'
          ? 'Email'
          : feedback.message === 'Link copied'
            ? 'Link'
            : feedback.tone === 'error'
              ? 'Manual'
              : feedback.message;
      return (
        <span className="text-[11.5px] font-medium text-white whitespace-nowrap truncate max-w-[76px]">
          {shortValue}
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1 text-[12px] font-medium text-white/90 whitespace-nowrap">
        <span className="truncate max-w-[74px]">{routeState.pageLabel}</span>
        <ChevronDown className="w-3.5 h-3.5 text-white/65 shrink-0" strokeWidth={2} aria-hidden="true" />
      </span>
    );
  }, [feedback, routeState.pageLabel]);

  const expandedContent = useMemo(
    () => ({
      leading: (
        <span className="inline-flex items-center justify-center w-10 h-10 shrink-0" aria-hidden="true">
          <ProfileAvatar size="island" decorative eager />
        </span>
      ),
      center: (
        <span className="block w-full text-center text-[13.5px] font-semibold tracking-tight leading-tight text-white truncate">
          {routeState.project ? routeState.project.title : PROFILE.name}
        </span>
      ),
      trailing: (
        <span className="inline-flex items-center justify-center w-10 h-10 shrink-0">
          <button
            type="button"
            onClick={() => {
              island.collapse();
              requestAnimationFrame(() => {
                document
                  .querySelector<HTMLButtonElement>('[data-islandcn-hit="pill"]')
                  ?.focus({ preventScroll: true });
              });
            }}
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.12] border border-white/[0.06] text-white/85 hover:bg-white/[0.2] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </span>
      ),
      bottom: (
        <IslandNavigation
          activeNav={routeState.nav}
          activeProject={routeState.project}
          onNavigate={handleNavigate}
          onCopyEmail={() => {
            void handleCopyEmail();
          }}
        />
      ),
    }),
    [handleCopyEmail, handleNavigate, island, routeState.nav, routeState.project],
  );

  const isRegistered = island.activities.some((a) => a.id === ACTIVITY_ID);
  const isExpanded = island.presentation === 'expanded';

  useEffect(() => {
    const label = feedback
      ? feedback.message
      : `Ganesh Seshagiri, ${routeState.pageLabel}`;
    const signature = `${routeState.pageLabel}:${feedback?.id ?? 0}`;
    const shouldCrossfade =
      isRegistered &&
      lastSignatureRef.current !== '' &&
      lastSignatureRef.current !== signature;
    lastSignatureRef.current = signature;

    if (!isRegistered) {
      island.start({
        id: ACTIVITY_ID,
        label,
        priority: 1,
        onPress: () => island.expand(ACTIVITY_ID),
        compact: {
          leading: compactLeading,
          trailing: compactTrailing,
        },
        minimal: PROFILE.initials,
        expanded: expandedContent,
      });
      return;
    }

    island.update(ACTIVITY_ID, {
      label,
      onPress: () => island.expand(ACTIVITY_ID),
      compact: {
        leading: compactLeading,
        trailing: compactTrailing,
      },
      expanded: expandedContent,
      transition: shouldCrossfade ? 'crossfade' : 'update',
    });
  }, [
    compactLeading,
    compactTrailing,
    expandedContent,
    feedback,
    isRegistered,
    island,
    routeState.pageLabel,
  ]);

  useEffect(() => {
    return () => {
      island.end(ACTIVITY_ID);
    };
  }, [island]);

  if (!isExpanded) return null;

  // Outside-click backdrop prevents clicks dismissing the expanded island from triggering links/buttons underneath.
  return (
    <div
      aria-hidden="true"
      onPointerDown={(e) => {
        e.preventDefault();
      }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        island.collapse();
      }}
      className="fixed inset-0 z-40 bg-black/10 dark:bg-black/30"
    />
  );
}
