# Daily Grind Athletics

A responsive one-page fitness website for Daily Grind Athletics. The site highlights training facilities, coaches, memberships, testimonials, and contact information.

## Tech stack

- React 19
- TypeScript
- Vinext and Vite
- Tailwind CSS 4
- Framer Motion
- Lucide React
- Cloudflare Workers runtime

## Requirements

- Node.js 22.13 or newer
- npm

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Commands

```bash
npm run dev
npm run build
npm run lint
npm test
```

## Project structure

- `app/page.tsx` — page content and interactions
- `app/globals.css` — site styling and responsive layout
- `app/layout.tsx` — metadata and global fonts
- `public/` — local static assets
- `worker/` — Cloudflare Worker entry point
