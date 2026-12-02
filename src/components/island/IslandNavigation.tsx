import { memo } from 'react';
import { ArrowUpRight, ChevronLeft, Copy, FolderGit2, Home, Info, Layers, Mail } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { IslandAppearance } from './IslandAppearance';

export type NavDestination = 'home' | 'projects' | 'skills' | 'about' | 'contact';

interface IslandNavigationProps {
  activeNav: NavDestination;
  activeProject?: ProjectItem;
  onNavigate: (to: string) => void;
  onCopyEmail: () => void;
}

export const PRIMARY_NAV_ITEMS: readonly {
  id: NavDestination;
  to: string;
  label: string;
  Icon: typeof Home;
}[] = [
  { id: 'home', to: '/', label: 'Home', Icon: Home },
  { id: 'projects', to: '/projects', label: 'Projects', Icon: FolderGit2 },
  { id: 'skills', to: '/skills', label: 'Skills', Icon: Layers },
  { id: 'about', to: '/about', label: 'About', Icon: Info },
  { id: 'contact', to: '/contact', label: 'Contact', Icon: Mail },
];

export const IslandNavigation = memo(function IslandNavigation({
  activeNav,
  activeProject,
  onNavigate,
  onCopyEmail,
}: IslandNavigationProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {activeProject ? (
        <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-white/10">
          <button
            type="button"
            onClick={() => onNavigate('/projects')}
            className="inline-flex items-center gap-1 min-h-[28px] px-2 rounded-full text-[length:var(--text-secondary-size)] font-medium text-white/85 hover:text-white hover:bg-white/10 active:scale-[0.97] transition-[background-color,color,transform] duration-150 whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
          >
            <ChevronLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              <span className="hidden min-[340px]:inline">Back to </span>Projects
            </span>
          </button>
          <a
            href={activeProject.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 min-h-[28px] px-2 rounded-full bg-white/10 text-[length:var(--text-secondary-size)] font-medium text-white/90 hover:bg-white/16 hover:text-white active:scale-[0.97] transition-[background-color,color,transform] duration-150 whitespace-nowrap shrink-0 touch-manipulation"
          >
            <span>Source Code</span>
            <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
          </a>
        </div>
      ) : null}

      <nav
        aria-label="Primary Navigation"
        className="grid grid-cols-3 min-[340px]:grid-cols-5 gap-0.5 rounded-[16px] bg-white/[0.07] p-1 border border-white/[0.06]"
      >
        {PRIMARY_NAV_ITEMS.map(({ id, to, label, Icon }) => {
          const isActive = activeNav === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(to)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[40px] px-1 rounded-[12px] text-[length:var(--text-secondary-size)] font-medium active:scale-[0.97] transition-[background-color,color,transform] duration-150 cursor-pointer touch-manipulation ${
                isActive
                  ? 'bg-white/[0.16] text-[#4DA3FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                  : 'text-white/78 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#4DA3FF]' : 'text-white/70'}`}
                strokeWidth={1.95}
                aria-hidden="true"
              />
              <span className="truncate max-w-full">{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-2 w-full">
        <IslandAppearance />
        <button
          type="button"
          onClick={onCopyEmail}
          aria-label="Copy email address"
          title="Copy email"
          className="inline-flex items-center justify-center gap-1.5 h-[36px] min-w-[36px] px-3 rounded-full bg-white/[0.09] border border-white/[0.06] text-[length:var(--text-secondary-size)] font-medium text-white/88 hover:bg-white/[0.15] hover:text-white active:scale-[0.97] transition-[background-color,color,transform] duration-150 shrink-0 cursor-pointer touch-manipulation"
        >
          <Copy className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
          <span className="hidden min-[340px]:inline">Email</span>
        </button>
      </div>
    </div>
  );
});
