# NEO//CITY

**A DIGITAL WORLD BUILT BY AN ENGINEER.**

An immersive cyberpunk personal portfolio in progress. Phase 15 presents Central HQ as a futuristic personnel dossier using typed, owner-supplied content and resume-sourced education. Unknown engineering philosophy and personal-background details are marked for owner review.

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
npm run validate:city
npm run test:navigation
npm run test:portfolio
```

`npm start` serves a production build.

## Structure

| Path | Responsibility |
| --- | --- |
| `src/app` | App Router routes, metadata, and global styles |
| `src/ui` | Accessible HTML interface and visual presentation |
| `src/styles` | Shared design tokens for color, type, spacing, borders, glow, motion, and layers |
| `src/three` | Client-only R3F canvas, scene rendering, capability gate, and fallbacks |
| `src/state` | Zustand application navigation and experience state, plus the pure transition machine |
| `src/config` | Site-wide settings and typed city configuration, registry, and layout generation |
| `src/config/assets` | Typed provenance and optimization manifest for project assets |
| `src/hooks` | Reusable browser and interaction hooks |
| `src/data` | Typed portfolio content, separate from presentation |
| `docs` | Roadmap and milestone progress |

## Architecture decisions

- Next.js App Router keeps the HUD server-rendered. A small client mount checks WebGL 2 before dynamically loading the Canvas with SSR disabled.
- Tailwind CSS is available for utility composition. CSS custom properties in `src/styles/tokens.css` define the visual system; `src/ui/ui.css` holds reusable component and HUD styles.
- Three.js and React Three Fiber render a configurable city footprint with procedural skyscraper massing, roads, ground, and preset lighting. Drei supplies a development-only Stats monitor and a loading overlay. GSAP and Zustand remain available for later interactions.
- `buildingRegistry.ts` owns the five landmark identities and future metadata. `generateCityLayout.ts` adds seeded procedural buildings once, outside React rendering, and rejects overlapping placements.
- `generateSkyline.ts` derives stable architectural detail from each building ID and the city seed. Window, facade, roof, antenna, and accent geometry is grouped into shared instanced batches rather than separate meshes per feature.
- `src/three/landmarks` contains authored landmark forms built from shared architectural parts. Registry metadata supplies stable IDs, future interaction bounds, camera destinations, and an optional GLB reference slot.
- `src/three/assets` provides cached GLB/glTF loading, asset preloading, normalization, transform overrides, Suspense, and error fallbacks. No model URLs are assigned until licensed local files are supplied.
- `generateStreetPlan.ts` derives aligned intersection and street-detail instance data from the typed road configuration; the right-of-way is reserved by the seeded city layout generator.
- `CinematicPostprocessing` uses the installed Three.js add-on composer, thresholded bloom, a restrained vignette, and `OutputPass` tone mapping. `cinematicQualityProfiles` exposes low, balanced, and cinematic costs through Zustand state.
- `cameraNavigation` is the reusable camera API for focusing landmarks, returning to overview, and cancelling into a safe return. The controller checks building clearance and uses a roof-high cruise route.
- `navigationMachine.ts` defines explicit valid app navigation phases and rejects stale camera completion revisions. `useCameraNavigationStore` coordinates hover, selection, camera requests, loading, and fallback. Only simplified landmark bounds handle pointer/touch input; decorative skyline and facade geometry remain non-interactive.
- Canvas fills the HUD backdrop and follows viewport changes. Production uses demand rendering with a capped device pixel ratio; development uses a continuous loop so Stats can measure frames.
- R3F owns the renderer and declarative geometries/materials. The canvas has browser-only capability, loading, error, context-loss, and non-WebGL fallbacks.
- The scene remains behind a compact DOM HUD. District and landmark buttons navigate directly through the shared Zustand machine; sound preference and graphics quality are also shared state. Mobile navigation expands into an accessible destination list, while the center viewport remains open for city geometry.
- Motion is restrained and honors `prefers-reduced-motion`. Space Grotesk and IBM Plex Mono are bundled locally for consistent typography without a runtime font request.
- Strict TypeScript and exact dependency versions plus `package-lock.json` make local and CI installs reproducible.
- Resume-sourced portfolio entries stay in `src/data/portfolio.ts`; supplemental claims needing owner review stay in `src/data/portfolio-review-draft.ts`, which the UI does not import. `PortfolioPanel` renders reusable sections without coupling facts to scene geometry. The actual reference PDF is ignored and never copied to public assets. Panel visibility follows the camera-completed navigation state.

See [docs/CITY_ARCHITECTURE.md](docs/CITY_ARCHITECTURE.md) for the coordinate contract and scene tree, [docs/ROADMAP.md](docs/ROADMAP.md) for planned phases, and [docs/PROGRESS.md](docs/PROGRESS.md) for current status and open decisions.
See [docs/CONTENT_AUDIT.md](docs/CONTENT_AUDIT.md) for extracted facts, missing information, provenance, privacy handling, and review items.
See [docs/PORTFOLIO_PANEL_ARCHITECTURE.md](docs/PORTFOLIO_PANEL_ARCHITECTURE.md) for panel visibility, content shape, and focus behavior.
See [docs/HUD_ARCHITECTURE.md](docs/HUD_ARCHITECTURE.md) for HUD controls, responsive behavior, and state bindings.
See [docs/NAVIGATION_ARCHITECTURE.md](docs/NAVIGATION_ARCHITECTURE.md) for state transitions, input behavior, and stale animation handling.
See [docs/ASSET_PIPELINE.md](docs/ASSET_PIPELINE.md) for Blender import, manifest, and performance recommendations.
