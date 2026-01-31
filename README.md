<div align="center">

# TechPulse Blog

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

SEO-focused tech blog built with Next.js App Router, TypeScript, and Tailwind CSS.

</div>

## Table of Contents

- [Landing Preview](#landing-preview)
- [Live Links](#live-links)
- [Technologies Used](#technologies-used)
- [Features](#features)
- [API](#api)
- [SEO Strategy](#seo-strategy)
- [Search and Filter Approach](#search-and-filter-approach)
- [Performance Optimizations](#performance-optimizations)
- [Lighthouse Screenshots](#lighthouse-screenshots)
- [Development](#development)
- [Build](#build)
- [Challenges](#challenges)
- [License](#license)

## Landing Preview

![Landing page preview](public/screenshots/landing.png)

## Live Links

- Live site (Vercel): [tech-pulse-blog-kappa.vercel.app](https://tech-pulse-blog-kappa.vercel.app)
- GitHub repo: [https://github.com/pirate08/tech_pulse_blog](https://github.com/pirate08/tech_pulse_blog)

## Technologies Used

| Category  | Tech                 |
| --------- | -------------------- |
| Framework | Next.js (App Router) |
| UI        | React                |
| Language  | TypeScript           |
| Styling   | Tailwind CSS         |

## Features

- [x] Home page with header, hero, article grid (10 posts), and footer
- [x] Search across title, description, and content text
- [x] Category filter with active state and combined filtering
- [x] Article modal with ESC/overlay/X close
- [x] Responsive 1/2/3 column grid

## API

Data is fetched from:

```text
https://api.slingacademy.com/v1/sample-data/blog-posts?offset=0&limit=10
```

## SEO Strategy

**Meta tags**

- Title and description set in `app/layout.tsx` to provide clear SERP snippets
- Canonical URL configured to reduce duplicate URL signals
- Open Graph + Twitter Card metadata to control social previews
- Robots directives set via metadata and X-Robots-Tag to guide indexing and previews

**Semantic HTML**

- Uses `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`, `<time>`
- Single H1 on the home page, followed by H2/H3 hierarchy

**Structured data**

- WebSite JSON-LD on the homepage (`app/layout.tsx`)
- Article JSON-LD for the 10 posts (`app/page.tsx`)

**Image optimization**

- All images use Next.js `<Image>` with descriptive alt text and titles
- Lazy loading on grid images; modal image uses `priority`
- If an image request fails, the UI swaps to a deterministic fallback image from `picsum.photos` using the post id as the seed

**Technical SEO**

- `public/robots.txt`
- `app/sitemap.ts` for sitemap.xml

## Search and Filter Approach

- `filterPosts` in `app/lib/api.ts` combines category + search query
- Search matches `title`, `description`, and `content_text`
- Result count updates live via `SearchBar`

## Performance Optimizations

- Server-side data fetching with `revalidate` (1 hour)
- Suspense with skeleton loader
- Responsive images and font optimization via `next/font`
- Lean client components and memoized content transforms where needed

## Lighthouse Screenshots

Screenshots are stored in `public/screenshots`.
| Category | Screenshot |
| --- | --- |
| Performance | ![Lighthouse Performance](public/screenshots/performance.png) |
| Accessibility | ![Lighthouse Accessibility](public/screenshots/accessibility.png) |
| Best Practices | ![Lighthouse Best Practices](public/screenshots/best-practices.png) |
| SEO | ![Lighthouse SEO](public/screenshots/seo.png) |

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run start
```

## Environment variables

| Name                   | Description                                                           |
| ---------------------- | --------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Base URL of the site, e.g. `https://tech-pulse-blog-kappa.vercel.app` |

Set in `.env.local` for local dev and in Vercel dashboard for production.

## Challenges

- No major challenges encountered. Implementation was straightforward with clear docs.

## License

MIT. See [LICENSE](LICENSE).
