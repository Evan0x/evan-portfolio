# NEO//CITY

**A DIGITAL WORLD BUILT BY AN ENGINEER.**

An immersive cyberpunk personal portfolio in progress. Phase 02 adds a responsive HUD shell and reusable cinematic design system. The city itself has not been implemented.

## Getting started

Requires Node.js 20.9 or newer and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```

`npm start` serves a production build.

## Structure

| Path | Responsibility |
| --- | --- |
| `src/app` | App Router routes, metadata, and global styles |
| `src/ui` | Accessible HTML interface and visual presentation |
| `src/styles` | Shared design tokens for color, type, spacing, borders, glow, motion, and layers |
| `src/three` | Future R3F canvas and 3D scene modules |
| `src/state` | Shared Zustand state for experience-level interactions |
| `src/config` | Site-wide metadata and settings |
| `src/hooks` | Reusable browser and interaction hooks |
| `src/data` | Typed portfolio content, separate from presentation |
| `docs` | Roadmap and milestone progress |

## Architecture decisions

- Next.js App Router serves the static landing page as a server-rendered route. Browser-only 3D code will live behind a client boundary when introduced.
- Tailwind CSS is available for utility composition. CSS custom properties in `src/styles/tokens.css` define the visual system; `src/ui/ui.css` holds reusable component and HUD styles.
- Three.js, React Three Fiber, Drei, GSAP, and Zustand are installed for upcoming milestones. The landing page does not initialize WebGL or an animation loop.
- The HUD remains server-rendered. Its city and sound controls are visibly disabled until those experiences exist. The route loading boundary uses the reusable `LoadingScreen`.
- Motion is restrained and honors `prefers-reduced-motion`. Space Grotesk and IBM Plex Mono are bundled locally for consistent typography without a runtime font request.
- Strict TypeScript and exact dependency versions plus `package-lock.json` make local and CI installs reproducible.
- Portfolio entries stay in `src/data` so real project details can be added without coupling content to scene geometry.

See [docs/ROADMAP.md](docs/ROADMAP.md) for planned phases and [docs/PROGRESS.md](docs/PROGRESS.md) for current status and open decisions.
