# Ganesh Seshagiri

[Portfolio](https://sganesh.pages.dev/) · [GitHub](https://github.com/Ganesh-Seshagiri) · [LinkedIn](https://www.linkedin.com/in/sganesh15)

My backend development portfolio, built with React, TypeScript, and Vite. The featured project, [Fullstack Ledger](https://github.com/Ganesh-Seshagiri/Fullstack_ledger), shows how I handle atomic transfers and prevent duplicate payments when a request is retried.

## Local development

Use Node.js 22.22.2 or later in the 22.x series and npm.

```sh
npm ci
npm run dev
```

Open [the portfolio](http://127.0.0.1:8788/) or [the studio](http://127.0.0.1:8788/admin). On first run, the dev script creates a random local password in `.dev.vars`. Copy the value after `ADMIN_PASSWORD=` into the sign-in form. Keep this file private. Local edits stay in Wrangler's local D1 storage.

Run `npm run dev:ui` for hot reload with the built-in content and no admin backend.

## Checks

```sh
npm run lint
npm test
npm run build
```

The build runs TypeScript checks and writes the static site to `dist/`. Run `npm run preview` to inspect it locally.

## Content

Before the first publish the site uses the [profile and stack](src/data/profile.ts), [project details](src/data/projects.ts), and [contact links](src/data/links.ts). The [portfolio page](src/pages/PortfolioPage.tsx) defines the section order and navigation.

Use the studio to crop a portrait, edit profile text and technologies, manage projects and contacts, or toggle sections. Preview checks the current draft. Publish replaces the stored portfolio in one update. A second editor must reload if another session publishes first. Drafts stay in the current tab and expire with the session after one hour.

Uploads accept JPEG, PNG and WebP up to 12 MB, at least 128 pixels per side and up to 40 megapixels. The browser sends only the cropped 512 × 512 JPEG when publishing. Restore original uses the bundled portrait.

Hidden entries are excluded from the public API. Bundled defaults and previously published information are public. Keep confidential information out of the portfolio.

## Deployment

Cloudflare Pages builds the `sganesh` project from `main`. [Wrangler](wrangler.toml) binds the production D1 database as `DB`. Preview deployments have no production database access.

In the Pages project's production settings, add `ADMIN_PASSWORD` as an encrypted secret. Generate a unique random password of 32 characters or more in a password manager. Never use a Vite variable or commit the password. Redeploy after saving and sign in at [the studio](https://sganesh.pages.dev/admin). Publish once to replace the bundled defaults.

Missing configuration disables editing. The server requires at least 20 characters, limits sign-in attempts to six per IP per ten minutes and issues a one-hour HttpOnly session cookie. Rotate the secret and redeploy to revoke existing sessions.

GitHub Actions runs [lint, tests and the build](.github/workflows/checks.yml). Cloudflare handles deployment directly.
