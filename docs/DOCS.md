# Operating manual — Yassen Taha Hussainy Elnasher portfolio

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # → dist/index.html (single self-contained file + public/ assets)
npm run preview
npx tsc --noEmit   # type-check
```

Intended location: `D:\YASEZ_HOME\projects\yassen-portfolio` (copy this folder there; check first that the directory is empty or unrelated, and preserve anything already in it).

## Update content (no UI changes needed)

| What | File |
|---|---|
| Name, school, grade, links, email, headline, manifesto, principles, About copy, "beyond" placeholders, disciplines | `src/content/profile.ts` |
| Projects (all fields, status, themes, diagrams, limitations, evidence gaps) | `src/content/projects/core.ts`, `more.ts` |
| Featured order on the home page | `featuredSlugs` in `src/content/projects.ts` |
| Research / experiments (null field = "awaiting evidence" slot) | `src/content/research.ts` |
| Screenshots | add a `.webp` to `src/assets/shots/`, register in `src/content/assets.ts`, reference the key in a project's `images` |
| Email | set `profile.email` — the contact email action appears automatically |
| Repo visibility | `repo.visibility: "public" \| "private"` per project (private = label only, never linked) |
| Hide "Evidence still needed" panels | `profile.showEvidenceGaps = false` |

Also edit the static tags in `index.html` (title, description, OG, JSON-LD) and `public/sitemap.xml`, `public/robots.txt`, and `profile.siteUrl` when a real domain exists. Replace `https://yassen-taha-portfolio.yaseztaha.workers.dev`.

## Architecture

```
src/
  app/        router.tsx (hash router + transition layer), meta.ts (per-route SEO)
  pages/      Home, Work (archive), CaseStudy, Research, About, ContactPage, NotFound
  sections/   home-page chapters (Hero, Manifesto, SelectedWork, Disciplines, Stories …)
  components/ Nav, Mask (text reveal), Gallery, Bits (status, accordion), ScrollProgress, MaturityTrack
  diagrams/   ArchitectureDiagram (generated from project.diagram)
  graphics/   HeroShader (WebGL2), ProjectArt (generative), ProjectVisual
  motion/     gsap.ts (tokens), useMotion.ts (data-attribute choreography), theme.tsx (colour environments)
  content/    types, profile, projects/, research, assets
```

**Design system.** Colour tokens are CSS variables registered with `@property`, so changing them interpolates (`--bg --fg --accent --accent2 --on-accent`). `ThemeZone` switches the environment as a section crosses mid-viewport; a project/page sets its own. Type: Instrument Serif (display), Inter Tight (text), JetBrains Mono (annotation). Motion tokens: `src/motion/gsap.ts` and `:root` easing/duration variables.

**Stack choices.** React + Vite + TypeScript + Tailwind v4; GSAP + ScrollTrigger for timelines/scroll; CSS for hover/focus/accordions; **raw WebGL2** for the hero (one full-screen triangle, one fragment shader) instead of Three.js — a single shader needs no scene graph and saves ~500 kB. No backend. Hash routing was chosen because the deliverable is a single static `index.html` that must work on any host without rewrite rules.

## Motion inventory

- **Page transitions:** two-panel colour curtain in the destination's colours with the destination name riding it (direction follows navigation order); **shared-element transition** — clicking a project in the archive/showcase expands that very preview to full-bleed, which becomes the case-study cover. Back/forward supported.
- **Scroll:** pinned horizontal showcase (desktop only, keyboard focus drives the scroll position), scroll-illuminated manifesto, clip-path image reveals, transform-only parallax, SVG path drawing, ring progress indicator, colour-environment dissolves.
- **Type:** masked word/character entrances (only headings are split).
- **Diagrams:** edges animate data direction; nodes isolate their connections; below 700 px it becomes an accessible stage list.
- **Reduced motion:** nothing is hidden or moved; shader renders one still frame; pins, parallax and curtains are disabled; routing stays instant. Verified (see below).

## Accessibility

Skip link, semantic landmarks, route focus + live-region announcement, accessible menu (dialog, focus trap, Esc), keyboard-operable diagram nodes and gallery lightbox (Esc/←/→, focus return), `aria-pressed` filters with a live result count, visible focus ring, mobile hit areas ≥ 44 px.

## Verification performed (build day, headless Chromium 159 via Playwright)

- `npx tsc --noEmit`: clean. `npm run build`: succeeds (`dist/index.html` ≈ 1.3 MB / ≈ 0.78 MB gzip, because fonts and screenshots are inlined).
- Zero console/page errors on home, archive, case studies, research, About.
- Interaction test (`docs/verification/e2e.mjs`): nav transition → `#/work`; search "sensor" → 1 result; status "Paused" → DENK DEUTSCH only; clear; archive click → shared-element expansion → `#/work/echoes`; browser Back → `#/work`; reduced-motion context renders text with no transform and navigates.
- No horizontal overflow at 390, 1366, 1440 px.
- Screenshots: `docs/screenshots/` (desktop 1440×900, mobile 390×844, social preview).

**Performance — honest numbers** (`docs/perf-result.*`). The sandbox has no GPU: WebGL runs on a CPU software rasteriser, so absolute frame rates are a floor, not a benchmark. Page load: DOMContentLoaded 98 ms, FCP 164 ms (local file). With software rendering: case study and pinned showcase scroll at ≈ 50–60 fps; hero shader ≈ 13 fps (CPU-emulated full-screen fragment shader; the shader runs at ≤ 1.5× DPR, 0.8× on narrow screens, and pauses when off-screen or the tab is hidden). A stress loop that repeatedly crosses a colour-dissolve boundary dropped to ≈ 22 fps in software. **No Lighthouse score was produced or claimed;** please measure on real desktop and mid-range phone hardware before launch.

## SEO / sharing

Static title, description, Open Graph/Twitter tags, JSON-LD `Person`, inline SVG favicon, `public/og.png` (1200×630, rendered from the site's own hero), `robots.txt`, `sitemap.xml`. Per-route title/description/canonical update at runtime. **Limitation:** LinkedIn and most crawlers do not run JavaScript, so shared links preview the site-level card, and hash routes (`#/work/echoes`) are one document to search engines. For per-page previews, pre-render routes or host with real paths (e.g. migrate to History routing + a static prerender step) — not done without approval.

## Deployment

Production is deployed with Cloudflare Workers at `https://yassen-taha-portfolio.yaseztaha.workers.dev/`. Pushes to `main` deploy through the connected Worker. Keep `siteUrl` and absolute URLs in `index.html`, `robots.txt`, `sitemap.xml` aligned with that origin. Test shared links in LinkedIn's Post Inspector after changes.

## Contact form

There is deliberately no form: a form needs a backend or an approved address. The Contact section offers real, working actions instead (LinkedIn, GitHub, a draft box with clipboard copy, and email once `profile.email` is set). Connect a form service only after you approve the address.

## Known limits

- Local project folders were not accessible when this was built (see `portfolio-content/portfolio-index.md`).
- Fantasy Premier League Analyzer is not yet included.
- Bio Brown, Food Shelf-Life Estimation and Lamenta have no evidence on file; the site says so rather than inventing any.
- Statuses marked `*` are inferred from READMEs.
- Hero shader requires WebGL2; a CSS gradient fallback is shown otherwise.
