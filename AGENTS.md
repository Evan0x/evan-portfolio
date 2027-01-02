# Agent guidance for NEO//CITY

## Project intent

Build an immersive 3D cyberpunk personal portfolio while keeping the experience usable without WebGL. The current milestone implements the Central HQ personnel dossier using owner-supplied identity/interests and resume-sourced education, with unknown background/philosophy fields held for review.

## Boundaries

- Use Next.js App Router, React, strict TypeScript, and Tailwind CSS.
- Keep interface components in `src/ui`, scene code in `src/three`, shared state in `src/state`, hooks in `src/hooks`, configuration in `src/config`, and portfolio content in `src/data`.
- Keep shared visual tokens in `src/styles/tokens.css`; use them in UI styles instead of duplicating color and timing values.
- Keep server-rendered routes free of browser-only Three.js imports. Preserve the client-only scene boundary in `src/three/SceneMount.tsx`.
- Keep 3D objects declarative where possible so React Three Fiber can dispose their resources on unmount. Keep the DOM HUD outside the Canvas tree.
- Keep landmark identity, position, display name, and future metadata in `src/config/city/buildingRegistry.ts`. Generate procedural buildings from the seed outside React rendering.
- Keep facade and window variation deterministic. Batch repeated geometry with instancing; do not create a React component per window.
- Derive streets and intersections from the configured road corridors. Reserve sidewalk right-of-way during building placement, split coplanar asphalt at crossings, and batch repeated street fixtures.
- Route camera motion above building bounds, disable OrbitControls during scripted transitions, and cancel the previous GSAP timeline before starting another route.
- Attach pointer handlers only to simplified registry landmark bounds. Keep hovered and selected landmark IDs in shared state; ignore clicks that exceed the camera drag threshold.
- Keep each landmark's stable ID and future bounds/camera metadata in `buildingRegistry.ts`. Compose visual forms from reusable parts, and route optional GLB replacement through `LandmarkGeometry`.
- Record every shipped or proposed asset's local path, source, license, attribution, and optimization status in `src/config/assets/assetManifest.ts`. Do not add externally hosted assets without explicit provenance.
- Do not invent personal biography, project claims, or external links. Add supplied or verified content to `src/data`. Keep `reference/` ignored and never copy private source documents into `public/` or route them through the App Router.
- Keep all HUD and portfolio-panel controls keyboard accessible, responsive on touch devices, and usable when WebGL is unavailable. Bind navigation and panel visibility to the shared Zustand application state. Keep portfolio facts in `src/data`, separate from rendering components, and label unsupplied facts as placeholders.

## Before handing off work

Run `npm run validate:city`, `npm run test:navigation`, `npm run test:portfolio`, `npm run typecheck`, `npm run lint`, and `npm run build`. Update `docs/PROGRESS.md` with what changed, validation results, and unresolved decisions. Do not commit or push unless explicitly asked.
