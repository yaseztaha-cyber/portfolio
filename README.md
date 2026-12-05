# Yassen Taha Hussainy Elnasher — Portfolio

Software Engineer & AI Developer · Grade 11, STEM Gharbiya, Egypt · class of 2028.

An editorial, motion-driven portfolio (React · Vite · TypeScript · Tailwind · GSAP · WebGL2).

## Stack

- React 19 + TypeScript (strict)
- Vite 7 (single-file production build via `vite-plugin-singlefile`)
- Tailwind CSS v4
- GSAP + ScrollTrigger
- Raw WebGL2 hero shader (no Three.js)
- Hash routing (works on any static host with no rewrite rules)

No backend. No runtime environment variables.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # -> dist/index.html (single self-contained file + public/ assets)
npm run preview
npx tsc --noEmit   # type-check
```

## Content

Editable content lives in `src/content/`. See `docs/DOCS.md` for the operating manual, content-update guide, verification and deployment notes.

## Deployment (Cloudflare Pages — recommended)

This is a static single-file site. Recommended Cloudflare Pages settings:

- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/` (project root)
- Production branch: `main`
- Environment variables: none required
- SPA fallback: not needed (hash routing)

Because the build emits a single self-contained `index.html`, no server-side routing or rewrite rules are required. Replace the placeholder host `https://yassentahaprotolio.yaseztaha.workers.dev` in `index.html`, `public/robots.txt`, `public/sitemap.xml` and `src/content/profile.ts` (`siteUrl`) once a real domain is approved.

## Repository

- Owner: `yaseztaha-cyber`
- Visibility: public
- Production branch: `main`
