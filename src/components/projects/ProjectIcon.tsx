import type { ProjectItem } from '@/data/projects';

interface ProjectIconProps {
  slug: ProjectItem['slug'];
}

export function ProjectIcon({ slug }: ProjectIconProps) {
  if (slug === 'finance-dashboard') {
    return (
      <span
        aria-hidden="true"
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
          <ellipse cx="12" cy="6" rx="7" ry="2.75" />
          <path d="M5 6v6c0 1.52 3.13 2.75 7 2.75s7-1.23 7-2.75V6" />
          <path d="M5 12v5.5c0 1.52 3.13 2.75 7 2.75 1.15 0 2.24-.11 3.2-.3" />
          <path d="M18.25 14.5v1.25m0 3.75a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" />
        </svg>
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center w-11 h-11 min-[440px]:w-12 min-[440px]:h-12 rounded-[13px] shrink-0 border border-[#248A3D]/20 dark:border-[#30D158]/25 bg-gradient-to-br from-[#30D158]/[0.16] via-[#28CD41]/[0.08] to-[#1D8F44]/[0.14] dark:from-[#133827] dark:via-[#0F2B1E] dark:to-[#0B2016] text-[#1D7F37] dark:text-[#4AE06F] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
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
        <path d="M10 13.5a4.25 4.25 0 0 0 6.1.45l2.6-2.6a4.25 4.25 0 0 0-6.01-6.01l-1.45 1.44" />
        <path d="M14 10.5a4.25 4.25 0 0 0-6.1-.45l-2.6 2.6a4.25 4.25 0 0 0 6.01 6.01l1.44-1.44" />
      </svg>
    </span>
  );
}
