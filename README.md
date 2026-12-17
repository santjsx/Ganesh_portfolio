# Ganesh Seshagiri

[Portfolio](https://sganesh.is-a.dev/) · [GitHub](https://github.com/Ganesh-Seshagiri) · [LinkedIn](https://www.linkedin.com/in/sganesh15)

My backend development portfolio, built with React, TypeScript, and Vite. The featured project, [Fullstack Ledger](https://github.com/Ganesh-Seshagiri/Fullstack_ledger), shows how I handle atomic transfers and prevent duplicate payments when a request is retried.

## Local development

Use Node.js 22.22.2 or later in the 22.x series and npm. No environment variables are required.

```sh
npm ci
npm run dev
```

## Checks

```sh
npm run lint
npm test
npm run build
```

The build runs TypeScript checks and writes the static site to `dist/`. Run `npm run preview` to inspect it locally.

## Content

Edit the [profile and stack](src/data/profile.ts), [project details](src/data/projects.ts), or [contact links](src/data/links.ts). The [portfolio page](src/pages/PortfolioPage.tsx) defines the section order and navigation.

## Deployment

Pushes to `main` trigger the [Cloudflare Pages workflow](.github/workflows/deploy-cloudflare.yml).
