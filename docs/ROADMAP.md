# NEO//CITY roadmap

## Phase 01 — Foundation (complete)

- Initialize the Next.js App Router project and install the requested stack.
- Establish strict typing, linting, reproducible package installs, and clear module boundaries.
- Ship a responsive, dark landing page with NEO//CITY and its tagline.

## Phase 02 — Cinematic design system and HUD (complete)

- Define reusable color, typography, spacing, border, glow, motion, and layer tokens.
- Build the responsive full-screen HUD and reusable UI primitives.
- Mark unavailable city, navigation, and sound controls clearly.

## Phase 03 — 3D rendering foundation (complete)

- Add a client-only, full-screen React Three Fiber canvas behind the HUD.
- Establish camera, lighting, ground, temporary geometry, loading and error handling, WebGL detection, and a non-WebGL fallback.
- Validate scene lifecycle, disposal, responsive sizing, and development-only performance visibility.

## Phase 04 — Configurable city architecture (complete)

- Define typed districts, roads, buildings, coordinates, camera destinations, lighting presets, and asset references.
- Establish the five-landmark building registry and deterministic seeded generation.
- Render a noninteractive city layout with temporary geometry and document its coordinate system and scene hierarchy.

## Phase 05 — Procedural skyscraper skyline (complete)

- Add distinct seeded silhouettes, tiered massing, modular facades, illuminated windows, and rooftop details.
- Batch repeated geometry and materials with instancing and record a performance budget.
- Increase background density around landmark districts without adding interactions.

## Phase 06 — Distinct landmark buildings (complete)

- Create five unique forms with reusable architectural parts and recognizable signage.
- Preserve registry IDs, future interaction bounds, and camera destinations.
- Keep authored geometry replaceable with GLB assets and leave click behavior disabled.

## Phase 07 — Production-oriented 3D asset pipeline (complete)

- Add a provenance-tracked local GLB/glTF asset pipeline with normalization, preloading, and procedural fallback.

## Phase 08 — Urban environment and street network (complete)

- Connect the configured roads with sidewalks, intersections, lane markings, and crosswalks.
- Add elevated pedestrian pathways, repeated streetlights, traffic signals, billboards, and street furniture with instancing.
- Build visual depth from foreground street elements through the existing district skyline and landmarks.
- Reserve road and sidewalk right-of-way during deterministic building placement.

## Phase 09 — Cinematic nighttime environment (complete)

- Set restrained night lighting, blue/purple emissive materials, and configurable atmospheric fog.
- Add selective bloom, filmic tone mapping, subtle vignette, and wet-look surfaces.
- Provide quality profiles that reduce or disable postprocessing costs.

## Phase 10 — Cinematic camera controller (complete)

- Add overview, transition, building-focus, and return states with a reusable navigation API.
- Animate camera position and look target with configurable GSAP duration/easing and reduced-motion handling.
- Constrain orbit and route camera transitions above building bounds.
- Add temporary development controls for every landmark destination.

## Phase 11 — Landmark interaction (current)

- Highlight landmark hover and selection, display registered names, and focus landmarks with the camera controller.
- Support mouse and touch while suppressing selection after camera drags.
- Keep interaction targets limited to registered landmarks; defer portfolio panels and project content.

## Phase 12 — Application navigation state machine (complete)

- Coordinate boot, overview, building flight/focus, return, and fallback with explicit typed transitions.
- Route selection, camera completion, HUD status, loading, Escape, and browser Back through Zustand.
- Reject invalid navigation and stale camera completion callbacks; verify interrupted and rapid requests with automated tests.

## Phase 13 — Interactive city HUD (complete)

- Add direct DOM navigation for each district and landmark.
- Show live current location, selected building, and exploration instructions.
- Add return-to-city, sound preference, graphics quality, and keyboard resume controls.
- Adapt navigation to compact mobile layouts without covering the center city view.

## Phase 14 — Portfolio panels and content model (complete)

- Open the selected landmark panel only after its camera transition completes.
- Keep project cards, images, technologies, external links, research summaries, and resume links in typed portfolio data.
- Provide semantic DOM sections, keyboard close behavior, focus management, and responsive reading layouts.
- Clearly mark all unsupplied content as placeholder until verified details and assets are supplied.
- Gather real biography, project details, links, and visual references to replace placeholders.

## Phase 14.5 — Portfolio content preparation (complete)

- Extract primary resume facts into typed content assigned to the five landmarks.
- Keep supplementary-only claims in owner-review drafts and document missing/conflicting facts.
- Keep reference documents private and withhold the resume download pending public-version approval.

## Phase 15 — Central HQ personnel dossier (current)

- Add the supplied professional identity and interests to the typed Central HQ record.
- Include George Mason University and Augustana College without filling unknown program or date details.
- Present an accessible futuristic personnel dossier; flag missing philosophy and background content for owner review.

## Phase 16 — Release readiness

- Add verified content, SEO metadata, social preview assets, and analytics only if requested.
- Test across browsers, screen sizes, input methods, and WebGL availability.
- Complete accessibility and performance reviews before deployment.
