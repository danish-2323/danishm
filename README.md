<div align="center">

# Danish M — Developer Portfolio

**Full-Stack Developer · AI & Data Science · Theni → Coimbatore**

B.Tech AI & Data Science at SKCT. I build Java/Spring Boot + React systems and FastAPI AI tools, and ship them as working software.

[Live Demo](https://danish-2323.github.io/danishm/) · [Resume](./public/resume.pdf) · [Report a Bug](https://github.com/danish-2323/danishm/issues)

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

[![Portfolio Preview](https://raw.githubusercontent.com/danish-2323/danishm/main/public/og-image.jpg)](https://danish-2323.github.io/danishm/)

</div>

---

## Overview

This is the source code for my placement portfolio, showcasing my projects, skills, coding activity, and my journey from Theni to SKCT. It was migrated from a single 5.7 MB `index.html` into a modular, maintainable React + Vite + TypeScript codebase while preserving the original design and interactions.

🌐 **Live site:** [danish-2323.github.io/danishm](https://danish-2323.github.io/danishm/)

## Features

- **Great Wave hover-reveal** hero with a role-marquee loader
- **Pull-bell theme toggle** with light (default) and navy/teal themes
- **SDE / AI-ML mode switch** to tailor the story to the role
- **Problem notebook** that cycles through real problems I've solved, such as ProcureSphere
- **Filterable project showcase** by category
- **Code Arena** with badge coins and a GitHub contribution heatmap
- **Commit Catcher**, a mini-game built into the page
- **Theni → SKCT journey** timeline
- **Interactive contact section**: postcard-to-paper-rocket animation with mail-app and Gmail fallback links
- **SEO-ready**: Open Graph meta, sitemap, robots.txt, and web manifest
- **Reduced-motion and responsive support**

## Tech Stack

| Category | Tools |
| --- | --- |
| Framework | React, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 + custom design tokens |
| Testing | Vitest |
| Code Quality | ESLint, Prettier |
| CI/CD | GitHub Actions |

**Skills showcased in the portfolio:** Java, Spring Boot, React, React Native, TypeScript, FastAPI, MySQL, Docker, LangChain, OpenCV, NLP.

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
git clone https://github.com/danish-2323/danishm.git
cd danishm
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production (`dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run unit tests with Vitest |
| `npm run lint` | Lint the codebase with ESLint |
| `npm run format` | Format the codebase with Prettier |

## Project Structure

```
├── .github/workflows/      # CI/CD (GitHub Pages deploy)
├── public/                 # Static assets: favicon, OG image, resume, sitemap
├── src/
│   ├── components/
│   │   ├── layout/         # Chrome (loader/cursor), Header (nav + bell)
│   │   └── sections/       # Hero, About, Works, Toolkit, Arena, Journey, Wins, Contact
│   ├── hooks/              # Feature hooks (theme, hero, projects, arena, game, contact...)
│   ├── data/               # Content, projects, badges, stats
│   ├── lib/                # Utilities (mail link builder, unit-tested)
│   ├── styles/             # Design tokens, layout, animations, themes
│   └── assets/images/      # Images and badge coins
├── index.html
├── vite.config.ts
└── tsconfig.json
```

## Architecture Notes

- **Tailwind v4** is integrated via `@tailwindcss/vite`, importing only the theme and utilities layers (no preflight) so utilities coexist with the custom design system.
- **Feature hooks** hold the animation and interaction logic behind typed boundaries. Components, data, and lib code are strictly typed; hooks are being migrated incrementally.
- **No StrictMode**: the animation hooks attach DOM listeners and are not idempotent under React's double-effect invocation in development.
- **No router**: a single-page layout with anchor navigation by design.
- **Optimized assets**: images previously embedded as base64 are now real files, fingerprinted and cached by Vite.

## Deployment

### GitHub Pages

```bash
npm run build
```

Either deploy from the `/dist` folder via **Settings → Pages**, or use the included workflow at `.github/workflows/deploy.yml`. The config uses `base: "./"`, so project subpaths work without changes.

The site is live at **https://danish-2323.github.io/danishm/**.

### Vercel / Netlify

Import the repository and use:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`

> **SEO checklist:** make sure `public/sitemap.xml` and `public/robots.txt` point to `https://danish-2323.github.io/danishm/`, and that `og:url` and `og:image` in `index.html` use absolute URLs so link previews work everywhere.

## Customization

| What to update | Where |
| --- | --- |
| Projects and skills | `src/components/sections/Works.tsx`, `Toolkit.tsx` |
| Project filter categories | `src/data/projects.ts` |
| Badges and heatmap data | `src/data/badges.ts`, `src/data/stats.ts` |
| Hero roles, marquee, notebook | `src/data/content.ts` |
| Resume | `public/resume.pdf` |

## Contact

**Danish M**

- 🌐 Portfolio: [danish-2323.github.io/danishm](https://danish-2323.github.io/danishm/)
- 💻 GitHub: [@danish-2323](https://github.com/danish-2323)
- 💼 LinkedIn: [linkedin.com/in/danishm23](https://www.linkedin.com/in/danishm23)
- 📧 Email: [danishmoosashameem@gmail.com](mailto:danishmoosashameem@gmail.com)

## License

Distributed under the MIT License. See [`LICENSE`](./LICENSE) for details.
