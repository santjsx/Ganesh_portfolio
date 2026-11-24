/**
 * DIAGRAMS MODULE
 * Bespoke framed architectural schematics (adaptive light/dark palettes).
 */
(function (root) {
  'use strict';

  function getProjectDiagramSVG(projectId) {
    if (projectId === 'finance-backend') {
      return `
        <svg viewBox="0 0 640 360" class="w-full h-auto block" role="img" aria-label="Finance Dashboard Backend architecture schematic">
          <rect width="640" height="360" fill="var(--stage-dark-bg)" />

          <!-- Inner Framed Window -->
          <rect x="34" y="30" width="572" height="300" rx="16" fill="var(--stage-dark-panel)" stroke="var(--stage-dark-line)" stroke-width="1" />
          <circle cx="56" cy="52" r="3.5" fill="rgba(255,255,255,0.28)" />
          <circle cx="69" cy="52" r="3.5" fill="rgba(255,255,255,0.18)" />
          <circle cx="82" cy="52" r="3.5" fill="rgba(255,255,255,0.12)" />
          <text x="582" y="56" text-anchor="end" fill="rgba(255,255,255,0.48)" font-family="Inter, sans-serif" font-size="10.5" font-weight="500">Node.js &amp; Express API</text>
          <line x1="34" y1="72" x2="606" y2="72" stroke="var(--stage-dark-line)" stroke-width="1" />

          <!-- Step 1: Client Request -->
          <rect x="64" y="124" width="130" height="112" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" stroke-width="1" />
          <text x="80" y="150" fill="rgba(255,255,255,0.48)" font-family="Inter, sans-serif" font-size="9.5" font-weight="600">CLIENT LAYER</text>
          <text x="80" y="174" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="600">REST Request</text>
          <rect x="80" y="192" width="94" height="24" rx="6" fill="rgba(255,255,255,0.08)" />
          <text x="127" y="208" text-anchor="middle" fill="rgba(255,255,255,0.78)" font-family="Inter, sans-serif" font-size="10">Bearer JWT</text>

          <!-- Connector 1 -> 2 -->
          <line x1="194" y1="180" x2="232" y2="180" stroke="rgba(255,255,255,0.42)" stroke-width="1.4" />
          <polygon points="228,176 236,180 228,184" fill="rgba(255,255,255,0.65)" />

          <!-- Step 2: Auth & RBAC Middleware -->
          <rect x="238" y="106" width="164" height="148" rx="12" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.28)" stroke-width="1.2" />
          <text x="254" y="132" fill="#4ADE80" font-family="Inter, sans-serif" font-size="9.5" font-weight="600">MIDDLEWARE GUARD</text>
          <text x="254" y="154" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="600">Auth &amp; RBAC</text>

          <rect x="254" y="170" width="132" height="30" rx="7" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="189" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-family="Inter, sans-serif" font-size="10.5">Verify Token &amp; Hash</text>

          <rect x="254" y="208" width="132" height="30" rx="7" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="227" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-family="Inter, sans-serif" font-size="10.5">Check Role Scope</text>

          <!-- Split Connectors 2 -> 3 -->
          <path d="M 402 152 L 424 152 L 424 138 L 444 138" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.4" />
          <polygon points="440,134 448,138 440,142" fill="rgba(255,255,255,0.65)" />
          <path d="M 402 208 L 424 208 L 424 224 L 444 224" fill="none" stroke="#4ADE80" stroke-width="1.4" />
          <polygon points="440,220 448,224 440,228" fill="#4ADE80" />

          <!-- Step 3A: Records -->
          <rect x="450" y="102" width="128" height="70" rx="11" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" />
          <text x="466" y="126" fill="rgba(255,255,255,0.48)" font-family="Inter, sans-serif" font-size="9" font-weight="600">POSTGRESQL</text>
          <text x="466" y="146" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">Records CRUD</text>
          <text x="466" y="161" fill="rgba(255,255,255,0.58)" font-family="Inter, sans-serif" font-size="9.5">Filtered SQL rows</text>

          <!-- Step 3B: Analytics -->
          <rect x="450" y="188" width="128" height="70" rx="11" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" />
          <text x="466" y="212" fill="#4ADE80" font-family="Inter, sans-serif" font-size="9" font-weight="600">DASHBOARD API</text>
          <text x="466" y="232" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">Aggregations</text>
          <text x="466" y="247" fill="rgba(255,255,255,0.58)" font-family="Inter, sans-serif" font-size="9.5">Summary endpoints</text>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 640 360" class="w-full h-auto block" role="img" aria-label="URL Shortener architecture schematic">
        <rect width="640" height="360" fill="var(--stage-light-bg)" />

        <!-- Inner Framed Window -->
        <rect x="34" y="30" width="572" height="300" rx="16" fill="var(--stage-light-panel)" stroke="var(--stage-light-line)" stroke-width="1" />
        <circle cx="56" cy="52" r="3.5" fill="var(--border-strong)" />
        <circle cx="69" cy="52" r="3.5" fill="var(--border-subtle)" />
        <circle cx="82" cy="52" r="3.5" fill="var(--border-subtle)" />
        <text x="582" y="56" text-anchor="end" fill="var(--text-secondary)" font-family="Inter, sans-serif" font-size="10.5" font-weight="500">Full-Stack Redirect Service</text>
        <line x1="34" y1="72" x2="606" y2="72" stroke="var(--stage-light-line)" stroke-width="1" />

        <!-- Top Bar: Long URL Input -->
        <rect x="74" y="100" width="492" height="50" rx="10" fill="var(--stage-light-card)" stroke="var(--stage-light-line)" stroke-width="1" />
        <text x="94" y="121" fill="var(--text-secondary)" font-family="Inter, sans-serif" font-size="9.5" font-weight="600">DESTINATION URL INPUT</text>
        <text x="94" y="138" fill="var(--text-primary)" font-family="Inter, sans-serif" font-size="11.5">Browser interface submits long URL to generate a short code</text>

        <!-- Vertical Connector Down -->
        <line x1="320" y1="150" x2="320" y2="176" stroke="var(--text-primary)" stroke-width="1.3" />
        <polygon points="316,172 324,172 320,180" fill="var(--text-primary)" />

        <!-- Center Node: PostgreSQL Mapping -->
        <rect x="180" y="182" width="280" height="60" rx="12" fill="var(--bg-contrast)" />
        <text x="320" y="207" text-anchor="middle" fill="var(--text-contrast-muted)" font-family="Inter, sans-serif" font-size="9.5" font-weight="600">POSTGRESQL MAPPING TABLE</text>
        <text x="320" y="228" text-anchor="middle" fill="var(--text-contrast)" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="600">Short Code Resolution</text>

        <!-- Split Connectors -->
        <path d="M 254 242 L 254 258 L 186 258 L 186 270" fill="none" stroke="var(--text-primary)" stroke-width="1.2" />
        <path d="M 386 242 L 386 258 L 454 258 L 454 270" fill="none" stroke="var(--status-green)" stroke-width="1.3" />
        <polygon points="182,266 190,266 186,274" fill="var(--text-primary)" />
        <polygon points="450,266 458,266 454,274" fill="var(--status-green)" />

        <!-- Left Output: Redirect -->
        <rect x="74" y="276" width="224" height="44" rx="10" fill="var(--stage-light-card)" stroke="var(--stage-light-line)" stroke-width="1" />
        <text x="186" y="295" text-anchor="middle" fill="var(--text-primary)" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">HTTP Redirect</text>
        <text x="186" y="311" text-anchor="middle" fill="var(--text-secondary)" font-family="Inter, sans-serif" font-size="10">Forwards visitor to destination</text>

        <!-- Right Output: Stats & Delete -->
        <rect x="342" y="276" width="224" height="44" rx="10" fill="var(--stage-light-card)" stroke="var(--stage-light-line)" stroke-width="1" />
        <text x="454" y="295" text-anchor="middle" fill="var(--text-primary)" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Click Stats &amp; Delete</text>
        <text x="454" y="311" text-anchor="middle" fill="var(--text-secondary)" font-family="Inter, sans-serif" font-size="10">Increments visits and manages rows</text>
      </svg>
    `;
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Diagrams = {
    getProjectDiagramSVG
  };
})(typeof window !== 'undefined' ? window : this);
