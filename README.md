<div align="center">

# Danish M — Developer Portfolio

**Full-Stack Developer · AI & Data Science**

B.Tech AI & Data Science student at SKCT, Coimbatore. I build Java/Spring Boot and React systems, along with FastAPI-based AI tools.

[Live Demo](https://danish-2323.github.io/danishm/) · [Resume](./public/resume.pdf) · [Report a Bug](https://github.com/danish-2323/danishm/issues)

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

</div>

---

## Overview

My personal developer portfolio, showcasing full-stack and AI/ML projects, technical skills, and coding activity. Built with React, TypeScript, Vite, and Tailwind CSS, with a custom design system, interactive animations, and a typed, tested codebase.

🌐 **Live site:** [danish-2323.github.io/danishm](https://danish-2323.github.io/danishm/)

## Features

- **Interactive hero** with a Great Wave hover-reveal and role-marquee loader
- **Theme toggle** (pull-bell) with light and navy/teal themes
- **SDE / AI-ML mode switch** to tailor the content to the role
- **Problem notebook** highlighting real problems solved, such as ProcureSphere, a full-stack procurement platform
- **Filterable project showcase** by category
- **Code Arena** with achievement badges and a GitHub contribution heatmap
- **Commit Catcher**, a mini-game built into the page
- **Journey timeline** from Theni to SKCT
- **Animated contact section** with mail-app and Gmail fallback links
- **SEO-ready** with Open Graph meta, sitemap, robots.txt, and web manifest
- **Responsive** layout with reduced-motion support

## Tech Stack

| Category | Tools |
| --- | --- |
| Framework | React, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4, custom design tokens |
| Testing | Vitest |
| Code Quality | ESLint, Prettier |
| CI/CD | GitHub Actions |

**Skills featured in the portfolio:** Java, Spring Boot, React, React Native, TypeScript, FastAPI, MySQL, Docker, LangChain, OpenCV, NLP.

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

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production (`dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run unit tests with Vitest |
| `npm run lint` | Lint with ESLint |
| `npm run format` | Format with Prettier |

## Project Structure

```
├── .github/workflows/      # CI/CD (GitHub Pages deployment)
├── public/                 # Static assets: favicon, OG image, resume, sitemap
├── src/
│   ├── components/
│   │   ├── layout/         # Loader, cursor, header and navigation
│   │   └── sections/       # Hero, About, Works, Toolkit, Arena, Journey, Wins, Contact
│   ├── hooks/              # Feature hooks (theme, hero, projects, arena, game, contact)
│   ├── data/               # Content, projects, badges, stats
│   ├── lib/                # Utilities (mail link builder, unit-tested)
│   ├── styles/             # Design tokens, layout, animations, themes
│   └── assets/images/      # Images and badge assets
├── index.html
├── vite.config.ts
└── tsconfig.json
```

## Design Decisions

- **Tailwind CSS v4** is integrated via `@tailwindcss/vite`, importing only the theme and utilities layers (no preflight), so utility classes work alongside the custom design system without resetting it.
- **Feature hooks** encapsulate animation and interaction logic behind typed boundaries, while components, data, and utilities are strictly typed.
- **Single-page layout** with anchor navigation, so no router is needed.
- **Optimized assets**: images are served as fingerprinted static files, cached by Vite.

## Deployment

The site is deployed to GitHub Pages at **https://danish-2323.github.io/danishm/**.

```bash
npm run build
```

Deploy the `dist/` folder through **Settings → Pages**, or use the included workflow at `.github/workflows/deploy.yml`. The Vite config uses `base: "./"`, so project subpaths work without changes.

The project also deploys to Vercel or Netlify with these settings:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`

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
