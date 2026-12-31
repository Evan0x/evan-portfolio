# NEO//CITY

**A DIGITAL WORLD BUILT BY AN ENGINEER.**

An immersive cyberpunk personal portfolio in progress. Phase 03 adds a client-only 3D rendering foundation behind the HUD. The city itself has not been implemented.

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
| `src/three` | Client-only R3F canvas, scene, capability gate, and fallbacks |
| `src/state` | Shared Zustand state for experience-level interactions |
| `src/config` | Site-wide metadata and settings |
| `src/hooks` | Reusable browser and interaction hooks |
| `src/data` | Typed portfolio content, separate from presentation |
| `docs` | Roadmap and milestone progress |

## Architecture decisions

- Next.js App Router keeps the HUD server-rendered. A small client mount checks WebGL 2 before dynamically loading the Canvas with SSR disabled.
- Tailwind CSS is available for utility composition. CSS custom properties in `src/styles/tokens.css` define the visual system; `src/ui/ui.css` holds reusable component and HUD styles.
- Three.js and React Three Fiber render a perspective camera, basic lights, a ground plane, and temporary geometry. Drei supplies a development-only Stats monitor and a loading overlay. GSAP and Zustand remain available for later interactions.
- Canvas fills the HUD backdrop and follows viewport changes. Production uses demand rendering with a capped device pixel ratio; development uses a continuous loop so Stats can measure frames.
- R3F owns the renderer and declarative geometries/materials. The canvas has browser-only capability, loading, error, context-loss, and non-WebGL fallbacks.
- The HUD remains server-rendered. Its city and sound controls are visibly disabled until those experiences exist. The route loading boundary uses the reusable `LoadingScreen`.
- Motion is restrained and honors `prefers-reduced-motion`. Space Grotesk and IBM Plex Mono are bundled locally for consistent typography without a runtime font request.
- Strict TypeScript and exact dependency versions plus `package-lock.json` make local and CI installs reproducible.
- Portfolio entries stay in `src/data` so real project details can be added without coupling content to scene geometry.

See [docs/ROADMAP.md](docs/ROADMAP.md) for planned phases and [docs/PROGRESS.md](docs/PROGRESS.md) for current status and open decisions.
