# Danish M — Portfolio (robust React build)

Placement-professional portfolio for **Danish M (dansk)** — B.Tech AI & Data
Science, SKCT Coimbatore. Rebuilt from a single 5.7 MB `index.html` into a
maintainable React + Vite + TypeScript + Tailwind project. Same design and
features: Great Wave hover-reveal, role-marquee loader, pull-bell theme
toggle (light default, navy/teal), project filters, Code Arena with badge
coins + GitHub heatmap, Commit Catcher game, Theni → SKCT journey, and the
postcard → paper-rocket contact with mail-app + Gmail fallback buttons.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build
npm test           # Vitest (mail links, data integrity, section render)
npm run lint       # ESLint
npm run format     # Prettier
```

## Structure

```
index.html                  slim shell + SEO/OG meta
public/                     favicon.svg, og-image.jpg, resume.pdf,
                            manifest.webmanifest, robots.txt, sitemap.xml
src/
  main.tsx  App.tsx         entry + composition (hook init order preserved)
  components/layout/        Chrome (loader/cursor), Header (nav + bell)
  components/sections/      Hero, About, Works, Toolkit, Arena, Journey,
                            Wins, Contact — one component per section
  hooks/                    useThemeBell, useHero, useProjects, useNavEffects,
                            useArena, useGame, useContact, useEffects, useLoader
  data/                     badges.ts, content.ts, projects.ts, stats.ts
  lib/mail.ts               mailto/Gmail link builder (unit-tested)
  styles/                   tokens, base, layout, sections, components,
                            arena-game, contact, animations, journey,
                            theme-bell, professional, responsive
  assets/images/            great-wave.jpg, portrait.jpg, wave-divider.svg,
                            badges/*.png (25 badge coins, deduplicated)
```

## Architecture notes

- **Tailwind v4** is wired via `@tailwindcss/vite`, importing only theme +
  utilities layers (no preflight), so utility classes are available without
  resetting the bespoke design system in `src/styles/`.
- **Feature hooks** contain the animation/interaction logic migrated verbatim
  from the single-file build, behind typed hook boundaries
  (`useX(reduced, fine)`). They carry `// @ts-nocheck` as an explicit
  migration boundary; all components, data, and lib code are strict-typed.
  Refactor a hook's internals to idiomatic React state incrementally — the
  boundary makes that safe one feature at a time.
- **No StrictMode**: the migrated hooks attach DOM listeners/animations and
  are not idempotent under React's double-effect invocation in dev.
- **No router**: single-page portfolio with anchor navigation by design.
- Images that were repeated as base64 data URIs (Great Wave ×7, portrait ×2,
  25 badge PNGs) are now real files, fingerprinted and cached by Vite.

## Deploy

### GitHub Pages
```bash
npm run build
# push this repo, then either:
#  a) Settings → Pages → deploy from branch, folder /dist (commit dist), or
#  b) use the included .github/workflows/deploy.yml (Actions → Pages)
```
`vite.config.ts` uses `base: "./"`, so project subpaths
(`username.github.io/repo/`) work without edits.

### Vercel / Netlify
Import the repo; framework preset **Vite**, build `npm run build`,
output `dist`. No env vars needed.

Before going live: replace the `example.com` URL in `public/sitemap.xml`
with your domain, and set absolute `og:image` URL in `index.html` if you
want rich link previews everywhere.

## Content updates

- Projects/skills copy: `src/components/sections/Works.tsx` / `Toolkit.tsx`
  (markup is crawlable), filter categories in `src/data/projects.ts`.
- Badges/heatmap snapshot: `src/data/badges.ts`, `src/data/stats.ts`.
- Hero roles/marquee/notebook: `src/data/content.ts`.
- Resume: replace `public/resume.pdf`.
