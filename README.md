# Iliass Bikikre — Data Engineering Portfolio

A bilingual personal portfolio of technical project briefs, career experience and future engineering case studies, built with Astro and Tailwind CSS. French is the default language; English uses /en/.

## Run locally

Requires Node.js 24 (recommended) and npm.

```bash
npm ci
npm run dev
```

Open the URL printed by Astro, including the `/portfolio/` base path.

```bash
npm run check
npm run preview
```

## Structure

- `src/pages/`: French and English routes for overview, projects, experience and contact.
- `src/data/portfolio.ts`: localized content and verified career history.
- `src/components/PortfolioPage.astro`: shared page views.
- `src/layouts/Base.astro`: navigation, theme and shared layout.
- `src/styles/global.css`: visual identity and responsive behavior.
- `src/pages/projects/immoscope-france.astro`: first proposed project brief.

## GitHub Pages (after approval)

The configuration assumes a repository named `portfolio` owned by `IliassBik`.
The deployment workflow intentionally uses
manual dispatch, rather than deploying every commit.

1. Create a repository named `portfolio` and add these reviewed files.
2. In GitHub, choose **Settings → Pages → Source → GitHub Actions**.
3. In **Actions**, run **Deploy portfolio to GitHub Pages** manually after reviewing the content.
4. Verify the deployed URL and internal links: proposed URL `https://iliassbik.github.io/portfolio/`.

If the repository name changes, update the `base` value in `astro.config.mjs`.

## Content status

The listed data projects are proposals, not completed implementations. No work
code, client data, internal employer documents, or private CV is included.
The first project will gain code links, architecture, tests and measured
results after implementation and review.

## Verification

`npm run check` builds the static site and checks the expected routes, one H1 per page, and local link/asset targets.
The initial release was exercised in Chromium at desktop and mobile widths (1440, 390 and 320 px), including theme persistence. Deployment itself has not yet been tested.
