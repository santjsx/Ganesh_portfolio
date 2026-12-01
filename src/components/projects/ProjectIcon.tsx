import type { ProjectItem } from '@/data/projects';

interface ProjectIconProps {
  slug: ProjectItem['slug'];
}

export function ProjectIcon({ slug }: ProjectIconProps) {
  return (
    <span
      aria-hidden="true"
      data-project={slug}
      className="inline-flex items-center justify-center w-11 h-11 min-[440px]:w-12 min-[440px]:h-12 rounded-[13px] shrink-0 border border-[#0A84FF]/20 dark:border-[#4DA3FF]/25 bg-gradient-to-br from-[#0A84FF]/[0.16] via-[#0A84FF]/[0.08] to-[#0051D5]/[0.14] dark:from-[#1B3A63] dark:via-[#142B4A] dark:to-[#0E1E36] text-[#0066CC] dark:text-[#63B0FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
        <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
        <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
      </svg>
    </span>
  );
}
