# akshaydhotre.github.io

Static Next.js portfolio, deployed to GitHub Pages.

This is a decoupled static export of [akshay-dhotre-portfolio](https://github.com/akshaydhotre/akshay-dhotre-portfolio) — no AI chat / API routes, since GitHub Pages only serves static files. The chat feature may return later on a host that can run a server.

## Quick Start

```bash
npm install
npm run dev   # http://localhost:3000
```

## Project Structure

```
src/
├── app/            # Next.js App Router (page, layout, favicon)
├── components/      # React components
├── data/             # Portfolio content (edit to update site)
└── config/site.ts    # Name, contact, social links
```

## Updating Content

| Content              | File                     |
|----------------------|--------------------------|
| Work experience      | `src/data/experience.ts` |
| Projects             | `src/data/projects.ts`   |
| Skills, bio, stats   | `src/data/about.ts`      |
| Name, title, contact | `src/config/site.ts`     |

## Deployment

Push to `main` — the `.github/workflows/deploy.yml` workflow builds the static export (`next build` with `output: "export"`) and publishes it via GitHub Pages.

## Tech Stack

Next.js 16 (static export) · TypeScript · Tailwind CSS v4 · Framer Motion
