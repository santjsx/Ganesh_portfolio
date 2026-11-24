# Ganesh Seshagiri — Backend Developer Portfolio

A production-grade, highly modular, accessible portfolio showcasing server-side systems, REST APIs, authentication flows, and relational PostgreSQL database architectures built with Node.js and Express.js.

Built following **Swiss Bento design principles**, **clean modular code organization**, and **WCAG 2.2 AA accessibility standards**.

---

## 🌟 Key Features

- **Swiss Bento Modular Layout**: Clean, structured bento surfaces featuring signature concave-notched tab fillets and high-contrast typography.
- **Light & Dark Mode (Zero-Flash)**: Default clean white appearance with an instant, persistent dark mode toggle (`localStorage` caching with anti-flash `<head>` script).
- **Interactive Architectural Schematics**: Bespoke vector SVG diagrams illustrating request lifecycles, JWT/RBAC middleware guards, PostgreSQL query execution, and redirect flows.
- **Deep-Dive Case Study Reader**: In-page modal with scroll reading progress indicator, URL hash deep linking (`#case-finance-backend`, `#case-url-shortener`), and responsive navigation.
- **Floating Compact Navigation**: Smart top bar revealing smoothly after scrolling past the hero with dynamic scroll spy active-state highlighting.
- **Accessible Slide-Over Drawer**: Responsive navigation menu with complete keyboard focus trapping (`Tab` / `Shift+Tab`) and hierarchical `Escape` key management.
- **Direct Contact & Clipboard Composer**: Modal dialogue supporting verified profile links, direct email actions, and an accessible message generator that copies formatted notes to the clipboard.
- **Smooth Inertial Scrolling**: Integrated with Lenis with automatic pausing when modals open and full graceful degradation when `prefers-reduced-motion` is active.

---

## 📁 Modular Project Structure

The project has been refactored from a monolithic file into an **industry-standard modular architecture**:

```
.
├── index.html                                        # Clean, semantic HTML entry point
├── 404.html                                          # Custom Swiss Bento 404 error fallback
├── _headers                                          # Cloudflare Pages edge security & cache policies
├── _redirects                                        # Canonical 301 redirects & route mapping
├── robots.txt                                        # Search engine crawler directives
├── sitemap.xml                                       # XML sitemap for SEO discovery
├── wrangler.toml                                     # Cloudflare Pages project deployment configuration
├── package.json                                      # Project metadata & deployment scripts
├── README.md                                         # Architecture documentation & deployment guides
├── .gitignore                                        # Standard Git ignore rules
├── .editorconfig                                     # Consistent code styling standards
├── .github/
│   └── workflows/
│       └── deploy-cloudflare.yml                     # Automated GitHub Actions to Cloudflare Pages CI/CD
├── assets/
│   ├── favicon.svg                                   # Vector architectural site favicon
│   ├── css/
│   │   ├── tokens.css                                # Design tokens, CSS variables & theme colors
│   │   ├── base.css                                  # Base resets, custom hairline scrollbars & focus rings
│   │   ├── components.css                            # Bento surfaces, concave tab fillets, buttons, cards
│   │   ├── overlays.css                              # Sticky header, drawer, reader modal, dialogs, toast
│   │   ├── animations.css                            # Keyframes, hero settle animations, reduced motion
│   │   └── main.css                                  # Master CSS entry point importing modular stylesheets
│   └── js/
│       ├── app.js                                    # Application bootstrap & lifecycle orchestrator
│       ├── data/
│       │   └── portfolio-data.js                     # Centralized content store (projects, skills, process)
│       └── modules/
│           ├── utils.js                              # Focus trapping, scroll locking, clipboard helper
│           ├── toast.js                              # Lightweight toast notification bar
│           ├── diagrams.js                           # Bespoke architectural vector schematics
│           ├── theme.js                              # Light/dark mode manager & persistence
│           ├── navigation.js                         # Sticky header, scroll spy, smooth scrolling
│           ├── projects.js                           # Project cards rendering engine
│           ├── capabilities.js                       # Technical capabilities 2x2 grid renderer
│           ├── process.js                            # Engineering workflow accordion controller
│           ├── case-study.js                         # Full case study reader modal & progress tracking
│           ├── drawer.js                             # Slide-over navigation drawer controller
│           └── contact.js                            # Contact sheet modal & message composer
└── logos/                                            # Brand concept marks & SVG iterations
```

---

## 🚀 Getting Started

### Option 1: Direct File Access (Zero Setup Required)
Simply double-click `index.html` in your file manager or browser. The modular architecture is engineered to work out of the box with zero compilation or setup steps.

### Option 2: Local Development Server
To run with a live local server:

```bash
# Using npm
npm start
# or
npm run dev
```

Alternatively, use any static web server:
```bash
# Python 3
python -m http.server 8000

# Node / npx
npx serve .
```

Visit `http://localhost:3000` (or `http://localhost:8000`) in your browser.

---

## 🛠️ Customization Guide

All project content is cleanly separated into the **Data Layer** in `assets/js/data/portfolio-data.js`. You never need to edit HTML strings to update your portfolio content!

### 1. Adding or Editing Projects
Open `assets/js/data/portfolio-data.js` and locate `PORTFOLIO_DATA.projects`:
```javascript
{
  id: 'my-new-project',
  title: 'Service Name',
  subtitle: 'Brief description of what the project does.',
  repoUrl: 'https://github.com/GaneshSeshagiri/my-new-project',
  stageTheme: 'dark', // 'dark' or 'light'
  stack: ['Node.js', 'Express.js', 'PostgreSQL', 'Redis'],
  highlights: [
    'Key architecture highlight 1',
    'Key architecture highlight 2'
  ],
  caseStudy: {
    premise: 'Why this project was built...',
    architecture: 'How data and requests flow through the service...',
    endpoints: [
      { method: 'GET', route: '/api/v1/resource', detail: 'Endpoint explanation...' }
    ],
    decisions: [
      'Engineering decision made and reason...'
    ],
    lessons: [
      'Challenge faced and solution found...'
    ]
  }
}
```

### 2. Updating Contact Information
In `assets/js/data/portfolio-data.js`:
```javascript
contact: {
  // Add your email address to enable direct mailto: links and buttons:
  verifiedEmail: 'your.email@example.com',
  github: 'https://github.com/GaneshSeshagiri',
  linkedin: 'https://www.linkedin.com/in/sganesh15'
}
```

### 3. Modifying Skills / Technical Capabilities
In `assets/js/data/portfolio-data.js`, modify `PORTFOLIO_DATA.capabilities`.

### 4. Updating Engineering Workflow
In `assets/js/data/portfolio-data.js`, modify `PORTFOLIO_DATA.process`.

---

## 🌐 Deployment

### ⚡ Cloudflare Pages (Recommended & Pre-Configured)

This portfolio is pre-configured for **Cloudflare Pages** with zero-configuration build settings, production edge caching, security headers, custom 404 routing, and automated deployment.

#### Method 1: Git Integration via Cloudflare Dashboard (Continuous Deployment)
1. Push your repository to **GitHub** or **GitLab**.
2. Log into the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Compute (Workers & Pages)** > **Create** > **Pages** > **Connect to Git**.
3. Select your repository (`Portfolio` or `ganesh-portfolio`).
4. Set the build configuration:
   - **Project name**: `ganesh-portfolio`
   - **Production branch**: `main` (or `master`)
   - **Framework preset**: `None`
   - **Build command**: Leave blank (or `npm run build`)
   - **Build output directory**: `.` (or root `/`)
5. Click **Save and Deploy**. Your site will be deployed worldwide to Cloudflare's global edge network in seconds!

#### Method 2: Deploy from Terminal with Wrangler CLI
You can deploy directly to Cloudflare Pages right from your machine:
```bash
# Authenticate with Cloudflare (first time only)
npx wrangler login

# Deploy current directory directly to Cloudflare Pages
npm run deploy
# or
npx wrangler pages deploy . --project-name=ganesh-portfolio
```

For preview deployments on a separate branch URL:
```bash
npm run deploy:preview
```

#### Method 3: Automated CI/CD with GitHub Actions
A production GitHub Actions workflow is included in `.github/workflows/deploy-cloudflare.yml`. To enable automated deployments on every Git push:
1. In your GitHub repository, go to **Settings** > **Secrets and variables** > **Actions**.
2. Add the following repository secrets:
   - `CLOUDFLARE_API_TOKEN`: Created in Cloudflare Dashboard under **My Profile** > **API Tokens** (using the *Edit Cloudflare Workers* template).
   - `CLOUDFLARE_ACCOUNT_ID`: Found on your Cloudflare dashboard overview or Workers & Pages URL.

#### Cloudflare Pages Edge Optimizations Included
- **`_headers`**:
  - **Asset Caching**: Sets `Cache-Control: public, max-age=31536000, immutable` on all scripts, stylesheets, SVGs, and images so repeat visits load instantly from the edge cache.
  - **HTML Freshness**: Sets `Cache-Control: public, max-age=0, must-revalidate` for HTML files so updates are immediately visible to visitors without hard refreshing.
  - **Hardened Security**: Includes `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security`, and restricted `Permissions-Policy`.
- **`_redirects`**: Automatically handles 301 canonical redirects (e.g. `/index.html` → `/`).
- **`404.html`**: Fully styled custom 404 page matching the Swiss Bento theme with automatic route diagnostics and instant theme sync.
- **`wrangler.toml`**: Pre-configured with `pages_build_output_dir = "."` and project name.

---

### Alternative Platforms

#### GitHub Pages
1. Push this repository to GitHub.
2. In repository **Settings** > **Pages**, set branch to `main` (or `master`) and directory to `/ (root)`.

#### Vercel / Netlify
- **Vercel**: Import the repository; automatically detects static HTML.
- **Netlify**: Drag and drop the folder into Netlify Drop or link the Git repository. Publish directory is `.`.

---

## ♿ Accessibility & Performance

- **Semantic HTML5**: Native `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, and `<footer>` elements.
- **Keyboard Navigation**: Accessible focus indicators (`:focus-visible`), keyboard skip link, and Tab-trapped modals.
- **Screen Reader Support**: Complete ARIA attributes (`aria-expanded`, `aria-hidden`, `aria-controls`, `role="dialog"`, `role="switch"`).
- **Reduced Motion Support**: Comprehensive `@media (prefers-reduced-motion: reduce)` rules that automatically disable animations and smooth scroll loops.
- **Fast First Paint**: Core layout styles and design tokens render instantaneously with zero layout shift.

---

## 📄 License

MIT License — feel free to use, adapt, and build upon this portfolio codebase.
