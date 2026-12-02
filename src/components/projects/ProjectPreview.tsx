import type { ProjectItem } from '@/data/projects';

interface ProjectPreviewProps {
  project: ProjectItem;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  return (
    <div
      className="rounded-[14px] bg-[var(--diagram-stage)] border border-[var(--diagram-stroke)] overflow-hidden"
      role="img"
      aria-label={`${project.title} architecture schematic: Producer sends event to Express API, persists Event and Delivery in PostgreSQL, enqueues job to Redis BullMQ, and Worker delivers signed HMAC-SHA256 webhook with SSRF checks and retries.`}
    >
      <svg
        viewBox="0 0 500 136"
        className="w-full h-auto block"
        fill="none"
      >
        {/* Producer */}
        <rect x="12" y="28" width="106" height="80" rx="12" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
        <circle cx="30" cy="46" r="3.5" fill="var(--accent)" />
        <text x="26" y="71" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Producer</text>
        <text x="26" y="89" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">API Key + Event</text>

        <path d="M 118 68 L 134 68" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 130 64 L 135 68 L 130 72" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* API + Prisma */}
        <rect x="136" y="28" width="106" height="80" rx="12" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
        <ellipse cx="156" cy="44" rx="7.5" ry="3" stroke="var(--accent)" strokeWidth="1.3" />
        <path d="M 148.5 44 V 53 C 148.5 55 163.5 55 163.5 53 V 44" stroke="var(--accent)" strokeWidth="1.3" />
        <text x="148" y="71" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">API + Prisma</text>
        <text x="148" y="89" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Tx + 202</text>

        <path d="M 242 68 L 258 68" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 254 64 L 259 68 L 254 72" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* BullMQ */}
        <rect x="260" y="28" width="106" height="80" rx="12" fill="var(--diagram-node-accent)" stroke="var(--accent)" strokeOpacity="0.45" />
        <rect x="272" y="41" width="15" height="10.5" rx="3" stroke="var(--accent)" strokeWidth="1.3" />
        <text x="272" y="71" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">BullMQ</text>
        <text x="272" y="89" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Redis Backoff</text>

        <path d="M 366 68 L 382 68" stroke="var(--success)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 378 64 L 383 68 L 378 72" stroke="var(--success)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Worker */}
        <rect x="384" y="28" width="104" height="80" rx="12" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
        <path d="M 398 48 V 43.5 A 3.8 3.8 0 0 1 405.6 43.5 V 48 M 396 48 H 407.6 V 55 H 396 Z" stroke="var(--success)" strokeWidth="1.3" strokeLinejoin="round" />
        <text x="396" y="71" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Worker</text>
        <text x="396" y="89" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">SSRF + HMAC</text>
      </svg>
    </div>
  );
}
