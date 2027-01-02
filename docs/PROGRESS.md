# Progress

Updated: 2027-01-02

## Current milestone

### Phase 15 — Central HQ personnel dossier

- [x] Add Evan Yibole’s owner-supplied professional identity to the typed Central HQ profile.
- [x] Add the six owner-supplied technical interests.
- [x] List George Mason University and Augustana College; preserve resume-sourced GMU details and leave Augustana program/date/credential unspecified.
- [x] Add sections for introduction, education, technical interests, engineering philosophy, career direction, and personal background.
- [x] Style Central HQ as an accessible futuristic dossier without changing the city, camera, or building interactions.
- [x] Mark engineering philosophy and personal background as missing owner input.

### Phase 14.5 — Portfolio content preparation

- [x] Read the supplied one-page resume as primary and compare supplementary `reference/portfolio.md`; the requested `portfolio-info.md` is absent.
- [x] Extract and categorize resume-sourced education, projects, experience, award, skills, activities, and network links into a typed five-building data model.
- [x] Keep supplementary-only career/research claims in a review-only module that the UI does not import.
- [x] Exclude the resume PDF, phone number, and location from public assets/routes; leave resume download disabled.
- [x] Ignore the full `reference/` directory and add a content audit with missing/conflicting items and owner approvals.
- [ ] Obtain owner approval for public contact details, time-sensitive education facts, the 48% Syllapin metric, and supplementary research claims.

### Phase 14 — Portfolio panel system

- [x] Add typed, per-landmark portfolio content separate from rendering components.
- [x] Provide reusable project cards with image/caption, technology tags, external link, and resume download support.
- [x] Render research summaries and timeline entries with semantic HTML and clearly labeled placeholders.
- [x] Open the matching panel only after its landmark camera transition completes; hide it on return or replacement flight.
- [x] Move focus to the panel heading on open and restore it to the initiating or visible landmark control on close.
- [x] Support Escape, visible close/back, scrollable desktop/mobile layouts, and automated full exploration cycles for all five landmarks.
- [ ] Replace placeholder portfolio claims, links, dates, and image assets when verified content is supplied.

### Phase 13 — Interactive city HUD

- [x] Replace the oversized landing overlay with a compact cinematic HUD that leaves the center viewport open.
- [x] Add direct district/landmark DOM controls, live location and selected-building labels, exploration guidance, and Back to city.
- [x] Add shared-state sound preference and graphics quality controls.
- [x] Add an expandable mobile destination menu and the `R` keyboard shortcut for returning to overview.
- [x] Preserve visible focus indicators and live announcements for navigation/loading transitions.
- [ ] Add audio playback when approved local sound assets and desired behavior are supplied; the current sound control stores the user preference only.

### Phase 12 — Application navigation state machine

- [x] Add typed Booting, Overview, Flying to building, Building focused, Returning to overview, and Fallback mode states with explicit allowed destination phases.
- [x] Coordinate selected/hovered landmarks, versioned camera requests, scene loading, and fallback in one Zustand store.
- [x] Reject focus while booting/fallback and ignore stale camera completion callbacks by revision and expected phase.
- [x] Route direct landmark navigation, Escape, and browser Back through the camera navigation API; rapid focus input replaces the prior request.
- [x] Keep the HUD status synchronized with navigation and announce loading status; portfolio panel visibility is now driven by the completed building-focus state.
- [x] Add Node-based automated transition checks and document the state architecture in `docs/NAVIGATION_ARCHITECTURE.md`.

### Phase 11 — Landmark building interaction

- [x] Add shared hovered and selected landmark IDs to the city interaction store.
- [x] Raycast only simplified future-interaction bounds for stable registry landmark IDs.
- [x] Show a registered building name and cyan emissive wireframe highlight on hover/selection.
- [x] Change the canvas cursor over landmarks and restore it on pointer exit.
- [x] Select landmarks on mouse/touch click and invoke the cinematic camera focus API.
- [x] Stop pointer propagation and reject clicks with more than 8 px pointer travel.
- [x] Ignore repeated clicks on the landmark already focused or transitioning into focus.
- [x] Keep decorative buildings and facade geometry without handlers; leave portfolio panels unimplemented.

### Phase 10 — Cinematic camera controller

- [x] Add a reusable `cameraNavigation` API for landmark focus, overview return, and safe cancellation.
- [x] Track overview, transitioning, building-focus, and returning states in Zustand.
- [x] Animate camera position, look target, and field of view with configurable GSAP duration/easing.
- [x] Route through lift/cruise/descend waypoints above the tallest roof; validate clear endpoints.
- [x] Limit overview orbit outside building volumes and disable OrbitControls during focus/return tweens.
- [x] Honor reduced-motion preference with a direct, collision-checked camera placement.
- [x] Add development-only controls for each landmark and overview reset.
- [x] Kill interrupted GSAP timelines and clean up on unmount.

### Phase 08 — Urban environment and street network

- [x] Split the configured road corridors into asphalt segments and dedicated intersection tiles with no plan-view overlap.
- [x] Add sidewalks, curbs, lane dashes, crosswalks, and a reserved pedestrian right-of-way to building placement.
- [x] Add instanced streetlights, traffic signals, neon billboards, bench modules, and four elevated pedestrian walkways.
- [x] Keep rooftop HVAC, antennas, and beacon details in the existing skyline batches.
- [x] Use low-roughness metallic asphalt for a reflective-looking surface without adding a reflection render pass.
- [x] Validate deterministic street plans, intersection count, finite transforms, instance presence, and non-overlapping asphalt.

### Phase 09 — Cinematic nighttime environment

- [x] Reduce global night fill and use one restrained district accent light instead of adding lights to each building.
- [x] Apply ACES filmic tone mapping and atmospheric fog with quality-specific distance settings.
- [x] Convert skyline windows, neon accents, landmark windows/signs, traffic signals, and billboards to restrained emissive materials.
- [x] Add thresholded Unreal bloom and subtle vignette through the version-matched Three.js composer.
- [x] Add low, balanced, and cinematic profiles controlling DPR, effect resolution, bloom, vignette, and fog.
- [x] Keep low quality on the native render path with no composer or bloom pass.

### Phase 07 — Production-oriented 3D asset pipeline

- [x] Add Drei `useGLTF` model loading for local GLB and glTF assets with Suspense and a procedural load/error fallback.
- [x] Add per-asset normalization, scale, and Euler rotation settings; preserve loader-cached geometry/material references across scene clones.
- [x] Preload model references assigned in the landmark registry.
- [x] Add reserved directories for buildings, vehicles, street props, textures, and audio.
- [x] Add a typed provenance manifest and Blender import/performance/export guide.
- [x] Leave all model slots empty because no real licensed assets have been supplied.

### Phase 06 — Distinct landmark buildings

- [x] Add five authored landmark forms with distinct architectural signatures: monumental symmetric HQ, exposed engineering exoskeleton, purple-core research lab, asymmetric innovation hub, and transmission mast.
- [x] Build reusable `BoxPart`, `NeonStrip`, `RoundTower`, `Ring`, `WindowGrid`, and `Signage` components.
- [x] Add locally fonted signage and deterministic, batched landmark facade windows.
- [x] Keep landmark IDs stable, add architecture type, camera destinations, and disabled future interaction bounds in the registry.
- [x] Exclude landmarks from generic background shells and render them in a dedicated landmark scene branch.
- [x] Add a cached GLB replacement path through optional `modelAsset` metadata.
- [x] Leave pointer/click interaction unimplemented.

### Phase 05 — Procedural skyscraper skyline

- [x] Expand the district layout to 63 buildings while preserving the five registry landmarks and road clearances.
- [x] Generate four seeded silhouette families with tiered setbacks, modular facade ribs and belt courses, lit window grids, rooftop equipment, antennas, and neon accents.
- [x] Batch roads, shells, facade details, windows, rooftops, antennas, and accents into ten instanced mesh layers. No per-window React components are created.
- [x] Extend `npm run validate:city` to check facade determinism, silhouette coverage, instance counts, valid transforms, and a 5,000-instance budget.
- [x] Document instancing, culling, draw-call goals, and device profiling limits in `docs/CITY_ARCHITECTURE.md`.

### Phase 04 — Configurable city architecture

- [x] Define typed models for districts, buildings, roads, dimensions, world coordinates, camera destinations, lighting presets, and asset references.
- [x] Establish the five canonical landmark IDs in `buildingRegistry.ts` with positions, names, camera destinations, and disabled future interaction metadata.
- [x] Generate a deterministic layout from seed `42024`: five landmarks, forty procedural buildings, and four roads.
- [x] Render district buildings and road corridors as temporary, noninteractive geometry.
- [x] Document the coordinate system and scene hierarchy in `docs/CITY_ARCHITECTURE.md`.
- [x] Add `npm run validate:city` for deterministic output, unique IDs, expected counts, and non-overlapping building footprints.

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
- `buildingRegistry.ts` is the single source for landmark IDs and metadata. `generateCityLayout.ts` uses one seeded stream per district and runs once outside React renders.
- Districts and roads are data in `src/config/city`; `src/three/city` only turns layout data into meshes. Camera and lighting read typed presets.
- `generateSkyline.ts` derives each building's detail from its ID and seed; `InstancedLayer` uploads matrices once and uses shared geometry/material per category.
- Registry keys still define landmark IDs. Authored landmark forms are isolated from procedural skyline batches and have larger explicit footprint and interaction bounds.
- `LandmarkGeometry` maps registry IDs to reusable procedural assemblies or the reusable normalized local GLTF loader. Future camera destinations and disabled interaction bounds stay in registry metadata.
- `src/config/assets/assetManifest.ts` is the provenance ledger; empty local placeholders do not imply third-party sourcing or licensing.
- `generateStreetPlan.ts` derives urban infrastructure from `Road` config. Road placement reserves asphalt plus both sidewalks to keep buildings outside the street right-of-way.
- Intersection asphalt uses unique tiles, while road and sidewalk segments stop at junction bounds to avoid visible coplanar overlap. Repeated street pieces are instanced in category batches.
- `CinematicPostprocessing` imports Three.js postprocessing add-ons from the installed Three version. Its composer is created only for balanced/cinematic quality and is disposed on quality changes/unmount.
- The default is balanced quality. Zustand `cinematicQuality` and `setCinematicQuality` provide a shared runtime setting for low, balanced, or cinematic profiles.
- `cameraNavigation` uses a Zustand request/state store. `CameraRig` is the only scripted camera writer; OrbitControls is overview-only and disabled for scripted moves.
- `cameraPath.ts` verifies camera endpoints against padded building volumes and creates lift/cruise/descend waypoints above all roofs and rooftop clearance. Interruptions start a new route from the current safe camera position.
- The app navigation store owns hovered/selected IDs alongside the state machine and camera request; `useCityInteractionStore` is a compatibility alias. Only one simplified invisible bounds mesh per landmark receives pointer/touch events; hover feedback uses a shared emissive wireframe overlay and Drei `Html` name tag.
- Shared interaction state uses Zustand; portfolio facts live in typed data modules.
- Dependencies use exact versions in `package.json` and an npm lockfile.
- CSS custom properties in `src/styles/tokens.css` are the design source of truth; Tailwind remains available for utility composition.
- HUD modules are server-rendered. Unavailable controls use native disabled semantics, and the route loading boundary uses `LoadingScreen`.
- Motion is subtle and reduced-motion preferences disable nonessential animation.
- `next.config.ts` disables Next's automatic edits to the project-owned `AGENTS.md`.

## Unresolved decisions

- Real project descriptions, biography, contact links, and visual assets need to be supplied or confirmed.
- Portfolio panel behavior, mobile framing, and accessible DOM equivalents still need design decisions before portfolio content work.
- Frame-time and accessibility targets for full portfolio interactions still need to be set before portfolio content work.
- Whole-city instanced batches trade fine-grained frustum culling for low draw-call count. Device profiling will determine whether spatial chunks are needed.
- Landmark details add a small number of authored mesh draws; ten facade window grids use instancing. GLBs should use the landmark origin at ground center and match configured world-unit dimensions.
- Axis-aligned box footprints are the current collision model. Rotated structures and curved roads will require a new placement strategy.
- Next's current lint dependency chain has peer ranges capped at ESLint 9. The project uses ESLint 9.39.5 for a valid dependency tree; revisit ESLint 10 after those plugins add support. npm marks ESLint 9 as deprecated.
- Bundled fonts currently include Latin glyph subsets. Additional language support will need corresponding font subsets.
- GLB/glTF loading currently uses Drei's default loader configuration. Draco, Meshopt, and KTX2/Basis decoder setup remains unresolved until real assets and target-device needs are known.
- The current `@react-three/postprocessing` release resolves to `postprocessing@6.39.6`, whose declared Three peer range is `<0.188.0`; it conflicts with the project's Three 0.188.0. No dependency was forced or downgraded. Three's bundled `EffectComposer`, `UnrealBloomPass`, `ShaderPass`, and `OutputPass` are used instead.
- Browser motion, OrbitControls input feel, and reduced-motion behavior still need a real browser/device review. Development controls are temporary and are not included in production.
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

Phase 04 validation: clean `npm ci`, `npm run validate:city`, `npm run lint`, `npm run build`, and `npm run typecheck` passed. `npm start` returned HTTP 200 for the prerendered route. The city validator confirmed 45 buildings, four roads, seed `42024`, stable same-seed output, changed procedural output for a different seed, unique IDs, and no overlapping building footprints. Browser GPU rendering and mobile framing remain unverified because Computer Use permission was unavailable.

Phase 05 validation: `npm run validate:city`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. `npm start` returned HTTP 200 for the prerendered route. The city validator reports 63 buildings, 1,520 lit windows, and 2,554 instances in ten batches; it verifies repeatable facade plans and all four silhouettes. GPU draw calls and frame time remain unmeasured because browser control is unavailable.

Phase 06 validation: `npm run validate:city`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. The layout has 45 total buildings: five landmarks and forty background buildings. The generator reports 429 background window instances across ten background batches. Authored landmark facade grids add a further 390 window instances across ten per-facade batches. Browser GPU rendering and mobile framing remain unverified because browser control is unavailable; device frame time and GPU memory have not been measured.

Phase 07 asset-pipeline validation: `npm run validate:city`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. The model loader is typechecked and production-built, but no real GLB/glTF files are present to exercise decoder, normalization, material, or rendering behavior in-browser. No third-party files were downloaded and no model references were enabled; procedural landmark forms remain active. Draco, Meshopt, and KTX2/Basis support is not configured.

Phase 08 validation: `npm run validate:city`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. The deterministic plan contains 45 buildings, four intersections, 432 street instances across 17 categories, and 980 background skyline instances across nine categories. Validation confirms no building/road-sidewalk right-of-way overlap and no asphalt plan-view overlap. Browser GPU rendering, frame time, and material reflectance remain unverified without a browser/device rendering pass; asphalt uses a metallic low-roughness material but no reflection probe or planar reflection.

Phase 09 validation: `npm run validate:city`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. The scene uses one directional key light and one district accent point light; neon emission is material-driven. The high-quality visual result still needs browser and device review because automated build validation cannot assess bloom balance, fog depth, or reflective appearance. Low quality skips postprocessing; balanced/cinematic profiles use Three.js's bundled composer add-ons.

Phase 10 validation: `npm run validate:city`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. Static city validation checks all landmark and responsive overview destinations against padded building bounds, samples the permitted overview orbit, and constructs safe routes in both directions for all landmarks. Browser animation feel and reduced-motion behavior still require manual review.

Phase 11 validation: `npm run validate:city`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. Interaction is limited to the five registry-backed landmark hitboxes; repeated same-target focus requests are ignored and R3F click travel over 8 px is discarded. Browser mouse/touch gestures, cursor styling, and raycast occlusion still need manual visual/input review.


Phase 12 validation: `npm run test:navigation`, `npm run validate:city`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. Automated navigation assertions cover boot gating, focus and return, stale completion rejection, rapid focus replacement, fallback gating, and retry. Browser Back/Escape history behavior, actual GSAP interruption timing, and screen reader announcements still need manual browser verification; browser input/render verification remains unavailable in this environment.


Phase 13 validation: `npm run test:navigation`, `npm run validate:city`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. Controls are wired to Zustand and direct landmark navigation uses the existing revision-safe camera API. The sound toggle persists only in in-memory application state because no approved audio assets or playback behavior are present. Browser-level responsive appearance and keyboard/screen-reader behavior still need manual verification.


Phase 14 validation: `npm run test:navigation`, `npm run validate:city`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. The navigation workflow test visits every landmark, verifies camera-arrival panel visibility, schema coverage, return/close behavior, interrupted request rejection, and fallback gating. Browser focus behavior and responsive panel legibility still need manual assistive-technology/device review. Real project details, verified outbound links, resume file, and image assets remain unresolved and are shown as placeholders.


Phase 14.5 validation: PDF text extraction and visual render inspection completed for the supplied one-page resume; `npm run test:portfolio`, `npm run test:navigation`, `npm run validate:city`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. Privacy checks confirm no phone, location, public resume path, or review-only module import in the portfolio panel. The resume PDF itself remains in ignored `reference/` and was not copied to `public/`. Repository claims from the supplementary Markdown were not externally verified.


Phase 15 validation: `npm run validate:city`, `npm run test:navigation`, `npm run test:portfolio`, `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed. Central HQ checks cover dossier layout, supplied identity/interests, both named institutions, resume provenance for GMU details, and missing-field flags. Augustana has no invented degree or date details. The 3D city, camera, and building-interaction modules were not changed.
