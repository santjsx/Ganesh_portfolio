import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

export function Signature({ onReplay }: { onReplay: () => void }) {
  const { ref, revealProps } = useReveal<HTMLButtonElement>();
  const [replay, setReplay] = useState(0);

  return (
    <button
      ref={ref}
      {...revealProps}
      type="button"
      className="footer-signature"
      aria-label="Replay Gannu signature"
      onClick={() => { onReplay(); setReplay((count) => count + 1); }}
    >
      <svg
        aria-hidden="true"
        viewBox="2 2 161 60"
        width="132"
        height="49"
        fill="none"
        stroke="url(#gannu-ink) currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <linearGradient id="gannu-ink" x1="0%" y1="15%" x2="100%" y2="85%">
            <stop stopColor="var(--signature-start)" />
            <stop offset="50%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--signature-end)" />
          </linearGradient>
        </defs>
        <path
          key={replay}
          pathLength="1"
          transform="rotate(-5 82 31)"
          d="M33 15 C51 -10 13 2 6 28 C1 48 28 32 34 20
             C31 32 18 55 9 50 C1 45 25 29 46 24
             C55 21 55 27 52 25 C46 19 35 35 40 37
             C44 39 51 29 55 23 C47 40 55 40 66 24
             Q70 18 62 37 C69 27 81 16 77 27
             C69 45 83 33 89 23 Q92 19 85 37
             C92 27 104 16 100 27 C93 44 106 34 113 23
             C101 44 116 39 126 23 C115 44 135 34 158 22"
        />
      </svg>
    </button>
  );
}
