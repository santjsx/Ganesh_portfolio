import type { ProjectItem } from '@/data/projects';

interface ProjectPreviewProps {
  project: ProjectItem;
  variant?: 'card' | 'detail';
}

export function ProjectPreview({ project, variant = 'card' }: ProjectPreviewProps) {
  const isDetail = variant === 'detail';

  return (
    <div
      className="rounded-[16px] bg-[var(--diagram-stage)] border border-[var(--diagram-stroke)] overflow-hidden"
      role="img"
      aria-label={`${project.title} architecture schematic: Next.js client sends authenticated request with JWT and idempotency key to Express and Node.js API, executing atomic debit and credit ledger updates in MongoDB.`}
    >
      <svg
        viewBox={isDetail ? '0 0 480 140' : '0 0 264 148'}
        className="w-full h-auto block"
        fill="none"
      >
        {isDetail ? (
          <>
            <rect x="16" y="32" width="128" height="76" rx="14" fill="#0f1e2e" stroke="rgba(148, 197, 232, 0.24)" />
            <circle cx="34" cy="52" r="4" fill="#5ec8f8" />
            <text x="30" y="75" fill="#f4f7fb" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Next.js Client</text>
            <text x="30" y="93" fill="#9cb6ce" fontSize="10" fontFamily="var(--font-mono)">JWT + Key</text>

            <path d="M 144 70 L 172 70" stroke="#5ec8f8" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 168 66 L 173 70 L 168 74" stroke="#5ec8f8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="176" y="32" width="132" height="76" rx="14" fill="#102b44" stroke="#5ec8f8" strokeOpacity="0.45" />
            <text x="190" y="65" fill="#f4f7fb" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Express + Node.js</text>
            <text x="190" y="85" fill="#9cb6ce" fontSize="10" fontFamily="var(--font-mono)">Idempotent Auth</text>

            <path d="M 308 70 L 336 70" stroke="#30d158" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 332 66 L 337 70 L 332 74" stroke="#30d158" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="340" y="32" width="124" height="76" rx="14" fill="#0f1e2e" stroke="rgba(148, 197, 232, 0.24)" />
            <text x="354" y="65" fill="#f4f7fb" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">MongoDB Ledger</text>
            <text x="354" y="85" fill="#9cb6ce" fontSize="10" fontFamily="var(--font-mono)">Atomic +/- Tx</text>
          </>
        ) : (
          <>
            <rect x="16" y="16" width="232" height="34" rx="10" fill="#0f1e2e" stroke="rgba(148, 197, 232, 0.24)" />
            <text x="28" y="37" fill="#f4f7fb" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Next.js · JWT Auth</text>

            <path d="M 132 50 V 58" stroke="#5ec8f8" strokeWidth="1.4" strokeLinecap="round" />

            <rect x="16" y="58" width="232" height="34" rx="10" fill="#102b44" stroke="#5ec8f8" strokeOpacity="0.45" />
            <text x="28" y="79" fill="#f4f7fb" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Express API · Idempotent Transfer</text>

            <path d="M 132 92 V 100" stroke="#30d158" strokeWidth="1.4" strokeLinecap="round" />

            <rect x="16" y="100" width="232" height="34" rx="10" fill="#0f1e2e" stroke="rgba(148, 197, 232, 0.24)" />
            <text x="28" y="121" fill="#f4f7fb" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">MongoDB · Atomic Debit / Credit</text>
          </>
        )}
      </svg>
    </div>
  );
}
