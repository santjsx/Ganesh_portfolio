import type { ProjectItem } from '@/data/projects';

interface ProjectPreviewProps {
  project: ProjectItem;
  variant?: 'card' | 'detail';
}

export function ProjectPreview({ project, variant = 'card' }: ProjectPreviewProps) {
  const isDetail = variant === 'detail';

  return (
    <div
      className="rounded-[14px] bg-[var(--diagram-stage)] border border-[var(--diagram-stroke)] overflow-hidden"
      role="img"
      aria-label={`${project.title} architecture schematic: Producer sends event to Express API, persists Event and Delivery in PostgreSQL, enqueues job to Redis BullMQ, and Worker delivers signed HMAC-SHA256 webhook with SSRF checks and retries.`}
    >
      <svg
        viewBox={isDetail ? '0 0 480 148' : '0 0 264 152'}
        className="w-full h-auto block"
        fill="none"
      >
        {isDetail ? (
          <>
            {/* Horizontal 4-node schematic for detail view */}
            <rect x="12" y="34" width="96" height="80" rx="12" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <circle cx="28" cy="52" r="4" fill="var(--accent)" />
            <text x="24" y="75" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Producer</text>
            <text x="24" y="93" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">API Key + Event</text>

            <path d="M 108 74 L 130 74" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 126 70 L 131 74 L 126 78" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="132" y="34" width="98" height="80" rx="12" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <ellipse cx="152" cy="50" rx="8" ry="3.2" stroke="var(--accent)" strokeWidth="1.3" />
            <path d="M 144 50 V 59 C 144 61 160 61 160 59 V 50" stroke="var(--accent)" strokeWidth="1.3" />
            <text x="144" y="77" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">API + Prisma</text>
            <text x="144" y="95" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Tx + 202</text>

            <path d="M 230 74 L 252 74" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 248 70 L 253 74 L 248 78" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="254" y="34" width="98" height="80" rx="12" fill="var(--diagram-node-accent)" stroke="var(--accent)" strokeOpacity="0.45" />
            <rect x="266" y="47" width="16" height="11" rx="3" stroke="var(--accent)" strokeWidth="1.3" />
            <text x="266" y="77" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">BullMQ</text>
            <text x="266" y="95" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Redis Backoff</text>

            <path d="M 352 74 L 372 74" stroke="var(--success)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 368 70 L 373 74 L 368 78" stroke="var(--success)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="374" y="34" width="94" height="80" rx="12" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <path d="M 388 55 V 50 A 4 4 0 0 1 396 50 V 55 M 386 55 H 398 V 62 H 386 Z" stroke="var(--success)" strokeWidth="1.3" strokeLinejoin="round" />
            <text x="386" y="77" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Worker</text>
            <text x="386" y="95" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">SSRF + HMAC</text>
          </>
        ) : (
          <>
            {/* Compact 2x2 connected flow schematic for card previews */}
            <rect x="12" y="14" width="108" height="52" rx="10" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <circle cx="24" cy="29" r="3.5" fill="var(--accent)" />
            <text x="33" y="33" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Producer</text>
            <text x="21" y="51" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">POST /v1/events</text>

            <path d="M 120 40 L 140 40" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M 136 36.5 L 141 40 L 136 43.5" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="144" y="14" width="108" height="52" rx="10" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <text x="154" y="34" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">API + Postgres</text>
            <text x="154" y="51" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">Prisma Tx + 202</text>

            <path d="M 198 66 V 76 H 66 V 83" stroke="var(--diagram-stroke)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 62.5 80 L 66 84.5 L 69.5 80" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="12" y="86" width="108" height="52" rx="10" fill="var(--diagram-node-accent)" stroke="var(--accent)" strokeOpacity="0.45" />
            <text x="22" y="106" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Redis BullMQ</text>
            <text x="22" y="123" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">Queue + Retries</text>

            <path d="M 120 112 L 140 112" stroke="var(--success)" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M 136 108.5 L 141 112 L 136 115.5" stroke="var(--success)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="144" y="86" width="108" height="52" rx="10" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <text x="154" y="106" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Worker</text>
            <text x="154" y="123" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">SSRF + HMAC</text>
          </>
        )}
      </svg>
    </div>
  );
}
