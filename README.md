# Aditya Kaldhone — Portfolio

A personal engineering portfolio exploring two complementary ways to present technical work: an interactive **3D spatial Journey** (`/`) and a structured **Classic editorial view** (`/classic`), backed by dedicated project case-study pages (`/projects/[slug]`).

---

## Intent of the Work

Most developer portfolios force a choice between visual personality and fast, scannable substance. This project intentionally pairs both:

1. **Spatial Narrative (`/` — Journey & Tunnel)**
   - Uses real-time WebGL (`Three.js` + `React Three Fiber`) and smooth scroll choreography (`Lenis` + `GSAP`) to frame the portfolio as a continuous traversal through space rather than a stack of generic cards.
   - The 3D scene (`components/Journey.tsx`, `components/Tunnel.tsx`, `lib/journeyScene.ts`) is designed to feel atmospheric without obscuring content or navigation.

2. **Editorial Clarity (`/classic` — Classic Portfolio)**
   - Provides an immediate, high-contrast reading experience for visitors who prefer direct scanning—covering background, core technology stack, featured projects, engineering contributions, education, and contact links.
   - Mirrors the same underlying data so both experiences stay consistent without duplicating content.

3. **Content-First Separation**
   - All biographical details, skills, experience, and project metadata live in `data/site.ts` and `data/projects.ts`, keeping copy and case studies decoupled from rendering components.

---

## Featured Work

The portfolio highlights applied AI engineering, retrieval systems, and full-stack product work:

- **Pragyan** (`/projects/pragyan`) — *AI · Career guidance*: Adaptive assessment engine with automated query synthesis, response analysis, and tailored educational guidance.
- **AlphaNexus** (`/projects/alphanexus`) — *Financial AI · Retrieval*: Financial AI and retrieval-focused system.
- **ShikshaSetu** (`/projects/shikshasetu`) — *AI · Learning intelligence*: FastAPI and Python backend with a RAG pipeline, document processing, semantic retrieval, and AI-based quiz generation.
- **Shriram Automobiles** (`/projects/shriram-automobiles`) — *Full stack*: Full-stack web application.

---

## Architecture Overview

```text
app/
  page.tsx                 — Root entry rendering the 3D Journey experience
  classic/page.tsx         — Classic editorial portfolio route
  projects/[slug]/page.tsx — Individual project detail pages
  layout.tsx               — Root layout, fonts, metadata
  globals.css              — Global styles and design tokens

components/
  Journey.tsx              — 3D Journey experience wrapper and scroll orchestration
  Tunnel.tsx               — WebGL tunnel / spatial scene components
  ClassicPortfolio.tsx     — Classic editorial portfolio layout
  Header.tsx               — Shared navigation and mode switching
  ProjectList.tsx          — Project index and links
  TechStack.tsx            — Technology stack presentation
  TechStackShowcase.tsx    — Interactive stack showcase
  portfolio/               — HeroComposition, About, Skills, Projects, Experience, Contact

data/
  site.ts                  — Bio, skills, contributions, education, certifications, links
  projects.ts              — Project catalog and case-study metadata

lib/
  journeyScene.ts          — 3D scene configuration and math helpers
  webgl.ts                 — WebGL capability and reduced-motion checks
  utils.ts                 — Shared UI utilities
```

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **3D & Motion:** Three.js, React Three Fiber, `@react-three/drei`, GSAP, Framer Motion, Lenis
- **Styling & Icons:** Tailwind CSS, Lucide React, Simple Icons

---

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the 3D Journey view or `http://localhost:3000/classic` for the Classic view.

Other available scripts: `npm run build`, `npm run lint`, `npm run typecheck`.
