# Hyperspace Portfolio

A cinematic personal developer portfolio featuring a real-time 3D hyperspace tunnel intro built with Next.js, Three.js, React Three Fiber, GSAP, and Framer Motion.

## Experience

**Hyperspace Intro** — a full-screen WebGL tunnel that plays when the site loads. The camera accelerates through a star field, light streaks form, a glowing portal appears, and a cinematic flash reveals the portfolio underneath.

**Portfolio** — a dark, futuristic personal site with sections for Hero, About, Skills, Projects, Experience, and Contact.

## Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| React 19 + TypeScript | UI layer |
| Three.js + React Three Fiber | Real-time 3D WebGL |
| @react-three/drei | 3D helpers |
| GSAP | Cinematic timeline animations |
| Framer Motion | UI entrance animations |
| Tailwind CSS | Utility styling |
| Lucide React | Icons |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

All personal information, skills, projects, and social links live in one file:

```
config/portfolio.ts
```

Edit it to update your name, bio, GitHub/LinkedIn URLs, skill categories, project cards, and experience timeline. No component files need touching.

### Hyperspace timing

Adjust `hyperspace.durationMs` in `config/portfolio.ts` to make the intro longer or shorter. `skipable: true` shows a Skip button. `replayable: true` shows a Replay button after the portfolio loads.

### Particle count

The `hyperspace.particleCount` object has `high`, `medium`, and `low` tiers. Device tier is auto-detected at runtime based on CPU core count and user agent.

## Project structure

```
app/
  layout.tsx          — fonts, metadata, global CSS
  page.tsx            — shell: hyperspace intro + portfolio
  globals.css         — design tokens, base styles

components/
  hyperspace/
    HyperspaceIntro   — top-level: WebGL check, reduced-motion, GSAP timeline
    HyperspaceScene   — R3F Canvas with all 3D children
    StarField         — GPU-efficient particle star field with shader material
    Tunnel            — ring particles + light streaks forming the tunnel
    PortalEffect      — concentric glowing rings at tunnel end
    CameraController  — per-frame camera position, FOV, and parallax

  portfolio/
    Portfolio         — wrapper; animates in after intro
    Hero              — headline, CTA, social links
    About             — bio, education, interests
    Skills            — tabbed skill category display
    Projects          — featured project cards + others list
    Experience        — timeline of work, achievements, certs
    Contact           — email CTA, social links, footer

  ui/
    Navbar            — sticky nav, active section tracking, mobile menu
    Button            — primary/outline variants
    Loader            — shown while Three.js bundle loads

config/
  portfolio.ts        — all personal data (edit this)

lib/
  webgl.ts            — WebGL availability + reduced-motion detection

types/
  r3f.d.ts            — React Three Fiber JSX intrinsics
```

## Performance notes

- Three.js canvas loads only on the client via `next/dynamic` with `ssr: false`
- `AdaptiveDpr` from drei reduces pixel ratio on slow frames
- Star field and tunnel use custom GLSL shader materials with additive blending and no depth write — GPU-friendly
- Particle geometry is built once with `useMemo`; only the position buffer is mutated per frame
- The portfolio is rendered underneath the intro from the start — no second loading state on transition

## Accessibility

- WebGL unavailable or `prefers-reduced-motion: reduce` → skips directly to the portfolio after a brief pause
- Skip intro button always visible during the animation
- All interactive elements have `:focus-visible` outlines
- `aria-hidden` on decorative 3D canvas and animation overlays
- Semantic HTML with proper `role`, `aria-label`, and `aria-current` attributes
