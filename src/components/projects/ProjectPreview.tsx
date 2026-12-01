import type { ProjectItem } from '@/data/projects';

interface ProjectPreviewProps {
  project: ProjectItem;
  variant?: 'card' | 'detail';
}

export function ProjectPreview({ project, variant = 'card' }: ProjectPreviewProps) {
  const isDetail = variant === 'detail';

  if (project.slug === 'finance-dashboard') {
    return (
      <div
        className="rounded-[14px] bg-[var(--diagram-stage)] border border-[var(--diagram-stroke)] overflow-hidden"
        role="img"
        aria-label="Finance Dashboard Backend architecture schematic: Client sends Bearer JWT to Express API, verified by RBAC Guard, executing queries in PostgreSQL."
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
              <text x="24" y="75" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Client</text>
              <text x="24" y="93" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Bearer JWT</text>

              <path d="M 108 74 L 130 74" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 126 70 L 131 74 L 126 78" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="132" y="34" width="98" height="80" rx="12" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
              <rect x="144" y="47" width="16" height="10" rx="3" stroke="var(--text-secondary)" strokeWidth="1.3" />
              <text x="144" y="75" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Express API</text>
              <text x="144" y="93" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Zod + Routes</text>

              <path d="M 230 74 L 252 74" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 248 70 L 253 74 L 248 78" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="254" y="34" width="98" height="80" rx="12" fill="var(--diagram-node-accent)" stroke="var(--accent)" strokeOpacity="0.45" />
              <path d="M 268 55 V 50 A 4 4 0 0 1 276 50 V 55 M 266 55 H 278 V 62 H 266 Z" stroke="var(--accent)" strokeWidth="1.3" strokeLinejoin="round" />
              <text x="266" y="79" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">RBAC Guard</text>
              <text x="266" y="97" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">bcrypt + Role</text>

              <path d="M 352 74 L 372 74" stroke="var(--success)" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 368 70 L 373 74 L 368 78" stroke="var(--success)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="374" y="34" width="94" height="80" rx="12" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
              <ellipse cx="394" cy="50" rx="9" ry="3.5" stroke="var(--success)" strokeWidth="1.3" />
              <path d="M 385 50 V 60 C 385 62 403 62 403 60 V 50" stroke="var(--success)" strokeWidth="1.3" />
              <text x="386" y="79" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">PostgreSQL</text>
              <text x="386" y="97" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">SQL Records</text>
            </>
          ) : (
            <>
              {/* Compact 2x2 connected flow schematic for card previews */}
              <rect x="12" y="14" width="108" height="52" rx="10" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
              <circle cx="24" cy="29" r="3.5" fill="var(--accent)" />
              <text x="33" y="33" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Client</text>
              <text x="21" y="51" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">Bearer JWT</text>

              <path d="M 120 40 L 140 40" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M 136 36.5 L 141 40 L 136 43.5" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="144" y="14" width="108" height="52" rx="10" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
              <text x="154" y="34" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">REST API</text>
              <text x="154" y="51" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">Express + Zod</text>

              <path d="M 198 66 V 76 H 66 V 83" stroke="var(--diagram-stroke)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 62.5 80 L 66 84.5 L 69.5 80" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="12" y="86" width="108" height="52" rx="10" fill="var(--diagram-node-accent)" stroke="var(--accent)" strokeOpacity="0.45" />
              <text x="22" y="106" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Auth &amp; RBAC</text>
              <text x="22" y="123" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">bcrypt + Role</text>

              <path d="M 120 112 L 140 112" stroke="var(--success)" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M 136 108.5 L 141 112 L 136 115.5" stroke="var(--success)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="144" y="86" width="108" height="52" rx="10" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
              <text x="154" y="106" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">PostgreSQL</text>
              <text x="154" y="123" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">CRUD + Stats</text>
            </>
          )}
        </svg>
      </div>
    );
  }

  return (
    <div
      className="rounded-[14px] bg-[var(--diagram-stage)] border border-[var(--diagram-stroke)] overflow-hidden"
      role="img"
      aria-label="URL Shortener architecture schematic: Long URL maps to nanoid short code in PostgreSQL, serving HTTP redirects and click statistics."
    >
      <svg
        viewBox={isDetail ? '0 0 480 148' : '0 0 264 152'}
        className="w-full h-auto block"
        fill="none"
      >
        {isDetail ? (
          <>
            <rect x="14" y="34" width="128" height="80" rx="12" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <text x="28" y="64" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Original URL</text>
            <text x="28" y="84" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">POST /shorten</text>

            <path d="M 142 74 L 172 74" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 168 70 L 173 74 L 168 78" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="174" y="34" width="132" height="80" rx="12" fill="var(--diagram-node-accent)" stroke="var(--accent)" strokeOpacity="0.45" />
            <text x="188" y="64" fill="var(--text-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Short Code</text>
            <text x="188" y="84" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">nanoid + pg</text>

            <path d="M 306 58 L 336 46" stroke="var(--success)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 331 44 L 337 46 L 334 51" stroke="var(--success)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

            <path d="M 306 90 L 336 102" stroke="var(--diagram-stroke)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 334 97 L 337 102 L 331 104" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="338" y="20" width="128" height="48" rx="10" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <text x="352" y="42" fill="var(--text-primary)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">HTTP Redirect</text>
            <text x="352" y="57" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">GET /:shortId</text>

            <rect x="338" y="80" width="128" height="48" rx="10" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <text x="352" y="102" fill="var(--text-primary)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">Click Stats</text>
            <text x="352" y="117" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">/stats &amp; /delete</text>
          </>
        ) : (
          <>
            <rect x="14" y="14" width="236" height="38" rx="10" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <text x="26" y="37" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Original URL</text>
            <text x="238" y="37" textAnchor="end" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">POST /shorten</text>

            <path d="M 132 52 L 132 63" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M 128.5 60 L 132 64.5 L 135.5 60" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="34" y="66" width="196" height="34" rx="10" fill="var(--diagram-node-accent)" stroke="var(--accent)" strokeOpacity="0.45" />
            <text x="132" y="87" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Short Code · nanoid + pg</text>

            <path d="M 96 100 L 72 108" stroke="var(--success)" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M 168 100 L 192 108" stroke="var(--diagram-stroke)" strokeWidth="1.4" strokeLinecap="round" />

            <rect x="14" y="109" width="110" height="32" rx="9" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <text x="69" y="129" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans)">Redirect</text>

            <rect x="140" y="109" width="110" height="32" rx="9" fill="var(--diagram-node)" stroke="var(--diagram-stroke)" />
            <text x="195" y="129" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans)">Click Stats</text>
          </>
        )}
      </svg>
    </div>
  );
}
