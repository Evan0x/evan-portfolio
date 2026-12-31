# Progress

Updated: 2026-12-30

## Current milestone

- [x] Scaffold App Router, React, strict TypeScript, Tailwind CSS, and ESLint.
- [x] Add Three.js, React Three Fiber, Drei, GSAP, and Zustand dependencies.
- [x] Separate route, UI, scene, state, hooks, configuration, and content directories.
- [x] Build the minimal responsive NEO//CITY landing page.
- [x] Add project guidance, roadmap, and ignore rules.
- [x] Finish dependency installation and run typecheck, lint, and production build.

## Architectural decisions

- Landing content is server-rendered and intentionally avoids a WebGL canvas.
- Future scene code belongs in `src/three` behind a client boundary.
- Shared interaction state uses Zustand; portfolio facts live in typed data modules.
- Dependencies use exact versions in `package.json` and a committed npm lockfile.

## Unresolved decisions

- Real project descriptions, biography, contact links, and visual assets need to be supplied or confirmed.
- The city interaction model, mobile fallback, and visual references need design decisions before Phase 2.
- Performance and accessibility targets for the 3D experience need to be set before implementation.
- Next's current lint dependency chain has peer ranges capped at ESLint 9. The project uses ESLint 9.39.5 for a valid dependency tree; revisit ESLint 10 after those plugins add support. npm marks ESLint 9 as deprecated.

## Validation

- `npm ci` — passed; 0 reported vulnerabilities.
- `npm ls --all --parseable` — passed; dependency tree resolves.
- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm run build` — passed; `/` prerendered statically.
- `npm start` plus an HTTP smoke check — passed; the response contains the title and tagline.
