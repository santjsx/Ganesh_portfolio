<div align="center">

<h1>Ganesh Seshagiri</h1>

<p><strong>Backend Developer Portfolio</strong></p>

<p>A compact personal portfolio inspired by iOS, macOS, and Apple's Human Interface Guidelines.</p>

<p><a href="https://ganeshseshagiri.pages.dev/">Live Website</a></p>

</div>

## Preview

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/light.webp" alt="Home screen in light appearance showing the collapsed Dynamic Island pill, profile card, featured project, and footer dock" />
      <br />
      <sub>Light appearance</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/dark.webp" alt="Home screen in dark appearance with keyline-outlined Dynamic Island and dark translucent dock" />
      <br />
      <sub>Dark appearance</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/dynamic-island.webp" alt="Expanded Dynamic Island displaying profile avatar, navigation routes, appearance segmented control, and email copy button" />
      <br />
      <sub>Expanded Dynamic Island</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile.webp" alt="Mobile layout at 390px viewport showing responsive spacing and the centered Dynamic Island" width="220" />
      <br />
      <sub>Mobile layout</sub>
    </td>
  </tr>
</table>

## Overview

A compact, responsive developer portfolio built around an interactive Dynamic Island. The interface draws inspiration from native Apple applications, combining concise backend engineering content, translucent surfaces, spring-driven interactions, and centralized navigation inside a single-column layout.

## Features

- **Dynamic Island** — Centralized navigation, project-contextual actions, clipboard feedback notifications, and appearance controls powered by IslandCN.
- **Adaptive Appearance** — Light, Dark, and System themes resolved prior to first paint with persistent `localStorage` state and cross-tab sync.
- **Apple-Inspired Materials** — Custom CSS design tokens, frosted backdrop surfaces, grouped lists, and system-first typography paired with `Inter`.
- **Responsive Layout** — Fixed `540px` readable measure on desktop scaling cleanly to narrow mobile viewports with safe-area inset support.
- **Fluid Motion & Scrolling** — Interruptible spring physics with continuous corner geometry, GPU-composited shadow and hit-target updates, desktop smooth scrolling via Lenis (preserving native touch scroll on mobile), and CSS route transitions.
- **Footer Dock** — Compact translucent utility dock featuring GitHub, LinkedIn, Email, and context-aware scroll-to-top actions with desktop proximity magnification.
- **Accessibility** — Keyboard navigation, `Escape` and outside-press dismissal, focus restoration, ARIA live announcements, skip-to-content navigation, and `prefers-reduced-motion` support alongside a fallback bar inside `IslandErrorBoundary`.

## Technology Stack

Portfolio frontend dependencies from `package.json`, distinct from Ganesh's backend engineering stack showcased inside the application:

| Technology | Purpose |
| --- | --- |
| React (`^19.3.1`) | Component rendering and UI architecture |
| TypeScript (`^6.0.3`) | Static type safety across routes, data, and UI |
| Vite (`^8.4.0`) | Development server and production bundling |
| [IslandCN](https://islandcn.dev) | Dynamic Island spring engine, geometry, and activity state |
| Tailwind CSS (`^4.3.5`) | Utility layout styling and responsive rules |
| Lenis (`^1.3.29`) | Desktop wheel smooth scrolling |
| React Router (`^7.18.7`) | Client-side routing and legacy hash redirects |
| Lucide (`lucide-react`) | Monochrome vector interface iconography |

## Application Screens

Navigation across all screens is handled directly from the Dynamic Island (with inline action links on page cards and legacy `#case-*` / `/work` redirects):

- **Home (`/`)** — Developer introduction, availability status, core technology strip, and featured project overview.
- **Projects (`/projects`)** — Backend systems overview connecting to technical breakdowns.
- **Project Details (`/projects/:slug`)** — Dedicated view (for example `/projects/hookrelay-lite`) with an SVG request-flow architecture diagram, implementation notes, API endpoint table, and repository link.
- **Skills (`/skills`)** — Grouped overview of backend development, PostgreSQL modeling, authentication, and tooling.
- **About (`/about`)** — Engineering focus, workflow, and background summary.
- **Contact (`/contact`)** — Direct email actions with clipboard copy fallback, GitHub, and LinkedIn links.

## Featured Backend Project

### HookRelay Lite

Asynchronous webhook delivery service built with Node.js, TypeScript, Express, PostgreSQL (Prisma), and Redis (BullMQ) for durable event ingestion, HMAC-SHA256 signed delivery, DNS-resolved SSRF protection, exponential-backoff retries, and manual replay.

Source repository: [github.com/Ganesh-Seshagiri/hookrelay-lite](https://github.com/Ganesh-Seshagiri/hookrelay-lite)

## Local Development

The CI workflow targets Node.js 22.

```bash
git clone https://github.com/santjsx/Ganesh_portfolio.git
cd Ganesh_portfolio
npm install
npm run dev
```

No environment variables are required to run or build the application locally.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build production assets to `dist/` |
| `npm run preview` | Serve the production `dist/` build locally |
| `npm run typecheck` | Run TypeScript project reference checks |
| `npm run lint` | Run ESLint across the repository |
| `npm test` | Run the Vitest test suite (`jsdom` + Testing Library) |
| `npm run deploy` | Build and deploy via Wrangler (`wrangler.toml`) |
| `npm run deploy:pages` | Build and deploy `dist/` to Cloudflare Pages |

## Project Structure

```text
├── docs/screenshots/      # Preview captures for documentation
├── public/                # Static entry assets, SPA redirects, security headers, and sitemap
├── index.html             # Document entry with pre-paint theme resolution script
├── wrangler.toml          # Cloudflare deployment configuration
└── src/
    ├── app/               # Root shell, context providers, and route table
    ├── assets/            # Portrait photography assets
    ├── components/        # Footer dock, Dynamic Island controls, profile, and project views
    ├── data/              # Static profile, links, and backend project data
    ├── features/          # Appearance state and toast feedback context
    ├── hooks/             # Clipboard, Lenis smooth scroll, and reduced-motion hooks
    ├── lib/island/        # IslandCN spring physics, continuous-corner geometry, and surface renderer
    ├── pages/             # Route-level screen components
    ├── styles/            # Design tokens, light/dark themes, materials, and motion rules
    └── test/              # Vitest environment setup and integration tests
```

## Design and Credits

- Inspired by [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines) — independently developed and not affiliated with or endorsed by Apple Inc.
- [IslandCN](https://islandcn.dev) for the Dynamic Island spring engine and activity architecture
- [Lenis](https://lenis.darkroom.engineering) for smooth desktop scroll physics
- [Lucide](https://lucide.dev) and [React](https://react.dev)

## Contact

[Portfolio](https://ganeshseshagiri.pages.dev/) · [GitHub](https://github.com/Ganesh-Seshagiri) · [LinkedIn](https://www.linkedin.com/in/sganesh15) · [heygannu15@gmail.com](mailto:heygannu15@gmail.com)
