# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Dev server at localhost:3000 (uses --webpack flag)
npm run build        # Production build (uses --webpack flag)
npm run start        # Serve production build
npm run lint         # ESLint (flat config, eslint.config.mjs)
```

## Architecture

Next.js 16 portfolio site using App Router, TypeScript, Tailwind CSS v4, and Framer Motion. Deployed on Vercel.

### Data Flow

- **Static content** (experience, publications, projects, awards): defined as typed arrays in `lib/data.ts`, consumed directly by page components.
- **Blog posts**: MDX files in `content/blog/`, parsed at build time via `gray-matter` + `next-mdx-remote` in `lib/mdx.ts`. Paginated (9 per page). Blog is **hidden in production** — controlled by `NEXT_PUBLIC_ENVIRONMENT` env var in `lib/config.ts`.
- **Contact form**: `app/api/contact/route.ts` POSTs to a Slack webhook (`SLACK_WEBHOOK_URL` env var).

### Key Conventions

- Pages live under `app/` using App Router conventions. Dynamic routes use `[slug]` (blog, projects, achievements).
- Custom MDX components (callouts, code blocks, mermaid diagrams, TOC) are in `components/mdx/` and re-exported from `components/mdx/index.tsx`.
- Path alias: `@/` maps to project root (tsconfig).
- Tailwind v4 via `@tailwindcss/postcss` — no `tailwind.config.ts` needed for basic config.

### Environment Variables

- `NEXT_PUBLIC_ENVIRONMENT` — set to `production` to hide blog section
- `SLACK_WEBHOOK_URL` — Slack incoming webhook for the contact form
