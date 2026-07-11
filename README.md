# Daily Control

Premium news intelligence site — real-time news across Tech, Business, Sports, Entertainment, Science, and Health.

This is a clean Next.js (App Router) rewrite of the original single-file HTML prototype. **The visual design, layout, animations, copy, and behavior are unchanged** — this refactor is about code quality, architecture, accessibility, SEO, and performance, not a redesign.

## Stack

- **Next.js 14** (App Router) + React 18
- Plain CSS with custom properties (no CSS framework — matches the original design system exactly)
- No external UI libraries; small, focused components and hooks

## Project structure

```
app/
  layout.js        Root layout: fonts, metadata, JSON-LD, theme flash prevention
  page.js           Entry point
  globals.css       All styles (design tokens + component styles), 1:1 with the original
components/         One component per UI section (Navbar, BentoGrid, ArticleModal, Sidebar, ...)
hooks/              Stateful logic extracted from the UI (useNews, useTheme, useReadingHistory, ...)
lib/                Pure helpers: API client, demo data, time formatting, constants
public/             Static assets, robots.txt, sitemap.xml
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Live news feed (optional)

The site works out of the box with rich demo content. To pull a real live feed:

1. Get a free API token from [TheNewsAPI.com](https://www.thenewsapi.com) (no credit card).
2. Paste it into the "Activate Your Live Feed" banner on the site.

The token is stored in the browser's `localStorage` only — it is never sent anywhere except directly to TheNewsAPI.com from the browser.

## Build & deploy

```bash
npm run build
npm run start   # serve the production build locally
```

### Deploy to Vercel

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. No environment variables are required — deploy as-is.

## Notes on what changed vs. the original prototype

- Split into reusable components and hooks instead of one 1,200-line HTML file with inline `<script>`/`<style>`.
- Article images use native lazy loading with graceful emoji fallback on error.
- Modal, category nav, and toast are keyboard-accessible (focus management, `Escape` to close, `aria-*` attributes).
- Metadata, Open Graph tags, and structured data (`NewsMediaOrganization`) are set up for SEO via the Next.js Metadata API.
- Theme preference is applied before hydration to avoid a flash of the wrong theme.
- All animations, spacing, colors, typography, and section order are preserved exactly.
