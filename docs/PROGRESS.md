# Progress

Updated: 2026-12-30

## Current milestone

### Phase 03 — 3D rendering foundation

- [x] Add a full-screen R3F Canvas behind the server-rendered HUD through a client-only dynamic import.
- [x] Configure a perspective camera, responsive Canvas sizing, capped DPR, lighting, ground plane, and temporary box geometry.
- [x] Add browser-only WebGL 2 detection, a non-WebGL fallback, dynamic and asset loading states, and an error boundary.
- [x] Handle context loss and remove the listener on unmount; rely on R3F for owned renderer and declarative resource disposal.
- [x] Add Drei Stats in development only. Production renders static scene changes on demand.
- [x] Keep the city, navigation, and audio controls unimplemented.

### Phase 02 — Cinematic design system and HUD

- [x] Add reusable CSS design tokens for color, typography, spacing, borders, shadows, neon glow, animation timing, and z-index.
- [x] Bundle Latin subsets of Space Grotesk and IBM Plex Mono locally for a consistent type system.
- [x] Create `NeonButton`, `GlassPanel`, `HUDLabel`, `StatusIndicator`, `SectionHeading`, and `LoadingScreen`.
- [x] Replace the minimal hero with a full-screen responsive HUD shell containing the logo, tagline, system status, navigation placeholder, and sound placeholder.
- [x] Keep the city and audio unavailable; no WebGL scene or sound playback is initialized.

### Phase 01 — Foundation

- [x] Scaffold App Router, React, strict TypeScript, Tailwind CSS, and ESLint.
- [x] Add Three.js, React Three Fiber, Drei, GSAP, and Zustand dependencies.
- [x] Separate route, UI, scene, state, hooks, configuration, and content directories.
- [x] Build the minimal responsive NEO//CITY landing page.
- [x] Add project guidance, roadmap, and ignore rules.
- [x] Finish dependency installation and run typecheck, lint, and production build.

## Architectural decisions

- The HUD stays server-rendered. `SceneMount` is the client boundary; it imports the Canvas dynamically with SSR disabled after the WebGL 2 check.
- The scene stays in `src/three` and uses declarative geometry/materials, so R3F owns disposal. The probe releases its temporary context when possible.
- The static production scene uses demand rendering and a DPR cap. The development loop runs continuously for Drei Stats.
- Shared interaction state uses Zustand; portfolio facts live in typed data modules.
- Dependencies use exact versions in `package.json` and an npm lockfile.
- CSS custom properties in `src/styles/tokens.css` are the design source of truth; Tailwind remains available for utility composition.
- HUD modules are server-rendered. Unavailable controls use native disabled semantics, and the route loading boundary uses `LoadingScreen`.
- Motion is subtle and reduced-motion preferences disable nonessential animation.
- `next.config.ts` disables Next's automatic edits to the project-owned `AGENTS.md`.

## Unresolved decisions

- Real project descriptions, biography, contact links, and visual assets need to be supplied or confirmed.
- The city interaction model, mobile fallback, and visual references need design decisions before Phase 05.
- Performance and accessibility targets for the 3D experience need to be set before implementation.
- Next's current lint dependency chain has peer ranges capped at ESLint 9. The project uses ESLint 9.39.5 for a valid dependency tree; revisit ESLint 10 after those plugins add support. npm marks ESLint 9 as deprecated.
- Bundled fonts currently include Latin glyph subsets. Additional language support will need corresponding font subsets.
- Browser GPU rendering, viewport screenshots, and simulated context loss remain unverified because Computer Use permissions were unavailable in this session. The build and HTTP response cannot prove browser WebGL behavior.

## Validation

- `npm ci` — passed; 0 reported vulnerabilities.
- `npm ls --all --parseable` — passed; dependency tree resolves.
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm run build` — passed; `/` prerendered statically.
- `npm start` plus an HTTP smoke check — passed; the response contains the title and tagline.

Phase 02 checks after a clean `npm ci`: `npm run build`, `npm run typecheck`, and `npm run lint` passed. Local `npm run dev` returned HTTP 200 for `/` before the final font update; the final production build passed with bundled fonts.

Phase 03 validation: `npm run build`, `npm run typecheck`, `npm run lint`, and `git diff --check` passed. `npm run dev` returned HTTP 200 for `/`; `npm start` served the prerendered HUD and 3D loading state. A Node 24 capability probe confirmed server, supported, and unsupported outcomes, including release of the temporary WebGL context. Browser GPU initialization and fallback behavior remain unverified because Computer Use permissions were unavailable.
