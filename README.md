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
├── package.json                                      # Project metadata & local dev scripts
├── README.md                                         # Architecture documentation & guides
├── .gitignore                                        # Standard Git ignore rules
├── .editorconfig                                     # Consistent code styling standards
├── assets/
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
└── the_developer_s_cut_ganesh_seshagiri_portfolio (1).html # Untouched original backup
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

### GitHub Pages
1. Push this repository to GitHub.
2. In the repository settings, go to **Pages**.
3. Under **Build and deployment**, set the source branch to `main` (or `master`) and folder to `/ (root)`.
4. Click **Save**. Your site will be live within seconds!

### Vercel / Netlify
- **Vercel**: Import the GitHub repository. It will automatically detect static HTML and deploy with zero configuration.
- **Netlify**: Drag and drop the folder into Netlify Drop or link the Git repository. Publish directory is `.` (root).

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
