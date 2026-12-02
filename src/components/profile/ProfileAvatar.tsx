import { useEffect, useRef, useState } from 'react';
import portraitFull from '@/assets/images/ganesh-portrait.webp';
import portraitThumb from '@/assets/images/ganesh-portrait-thumb.webp';
import { PROFILE } from '@/data/profile';

export type ProfileAvatarSize = 'compact' | 'island' | 'sm' | 'md' | 'hero';

interface ProfileAvatarProps {
  size?: ProfileAvatarSize;
  alt?: string;
  decorative?: boolean;
  eager?: boolean;
  className?: string;
}

const SIZE_CONFIG: Record<
  ProfileAvatarSize,
  {
    src: string;
    width: number;
    height: number;
    boxClass: string;
    imgClass: string;
    fallbackClass: string;
    textClass: string;
  }
> = {
  compact: {
    src: portraitThumb,
    width: 192,
    height: 192,
    boxClass:
      'w-5 h-5 rounded-full border border-white/[0.18] bg-white/[0.12]',
    imgClass: 'object-cover object-[50%_20%]',
    fallbackClass: 'bg-white/[0.14] border-white/[0.12] text-white',
    textClass: 'text-[length:var(--text-secondary-size)] font-semibold tracking-tight leading-none',
  },
  island: {
    src: portraitThumb,
    width: 192,
    height: 192,
    boxClass:
      'w-8 h-8 rounded-[10px] border border-white/[0.16] bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]',
    imgClass: 'object-cover object-[50%_20%]',
    fallbackClass: 'bg-white/[0.14] border-white/[0.08] text-white',
    textClass: 'text-[length:var(--text-secondary-size)] font-semibold tracking-tight',
  },
  sm: {
    src: portraitThumb,
    width: 192,
    height: 192,
    boxClass:
      'w-9 h-9 rounded-[10px] border border-[var(--separator)] bg-[var(--surface-secondary)]',
    imgClass: 'object-cover object-[50%_20%]',
    fallbackClass: 'bg-[var(--surface-secondary)] border-[var(--separator)] text-[var(--text-primary)]',
    textClass: 'text-[length:var(--text-secondary-size)] font-semibold tracking-tight',
  },
  md: {
    src: portraitThumb,
    width: 192,
    height: 192,
    boxClass:
      'w-12 h-12 rounded-[14px] border border-[var(--separator)] bg-[var(--surface-secondary)] shadow-[0_2px_8px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.3)]',
    imgClass: 'object-cover object-[50%_20%]',
    fallbackClass: 'bg-[var(--surface-secondary)] border-[var(--separator)] text-[var(--text-primary)]',
    textClass: 'text-[length:var(--text-body)] font-semibold tracking-tight',
  },
  hero: {
    src: portraitFull,
    width: 480,
    height: 600,
    boxClass:
      'w-16 h-16 min-[440px]:w-20 min-[440px]:h-20 rounded-[18px] min-[440px]:rounded-[22px] border border-[var(--separator)] bg-[var(--surface-secondary)] shadow-[0_4px_14px_rgba(0,0,0,0.08)] dark:shadow-[0_6px_18px_rgba(0,0,0,0.38)]',
    imgClass: 'object-cover object-[50%_20%]',
    fallbackClass: 'bg-[var(--surface-secondary)] border-[var(--separator)] text-[var(--text-primary)]',
    textClass: 'text-[length:var(--text-heading)] font-semibold tracking-tight',
  },
};

export function ProfileAvatar({
  size = 'md',
  alt,
  decorative = false,
  eager = false,
  className = '',
}: ProfileAvatarProps) {
  const cfg = SIZE_CONFIG[size];
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, [cfg.src]);

  const resolvedAlt = decorative ? '' : (alt ?? `${PROFILE.name}, ${PROFILE.role}`);

  if (failed) {
    return (
      <span
        data-avatar-fallback=""
        aria-hidden={decorative || undefined}
        className={`inline-flex items-center justify-center aspect-square shrink-0 select-none overflow-hidden ${cfg.boxClass} ${cfg.fallbackClass} ${cfg.textClass} ${className}`}
      >
        {PROFILE.initials}
      </span>
    );
  }

  return (
    <span
      className={`relative inline-block aspect-square shrink-0 overflow-hidden ${cfg.boxClass} ${className}`}
    >
      <img
        ref={imgRef}
        src={cfg.src}
        alt={resolvedAlt}
        aria-hidden={decorative || undefined}
        width={cfg.width}
        height={cfg.height}
        loading={eager || size === 'hero' || size === 'island' || size === 'compact' ? 'eager' : 'lazy'}
        fetchPriority={size === 'hero' ? 'high' : undefined}
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
        className={`block w-full h-full ${cfg.imgClass}`}
      />
    </span>
  );
}
