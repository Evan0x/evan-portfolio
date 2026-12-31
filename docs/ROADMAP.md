# NEO//CITY roadmap

## Phase 01 — Foundation (complete)

- Initialize the Next.js App Router project and install the requested stack.
- Establish strict typing, linting, reproducible package installs, and clear module boundaries.
- Ship a responsive, dark landing page with NEO//CITY and its tagline.

## Phase 02 — Cinematic design system and HUD (current)

- Define reusable color, typography, spacing, border, glow, motion, and layer tokens.
- Build the responsive full-screen HUD and reusable UI primitives.
- Mark unavailable city, navigation, and sound controls clearly.

## Phase 03 — 3D rendering foundation (current)

- Add a client-only, full-screen React Three Fiber canvas behind the HUD.
- Establish camera, lighting, ground, temporary geometry, loading and error handling, WebGL detection, and a non-WebGL fallback.
- Validate scene lifecycle, disposal, responsive sizing, and development-only performance visibility.

## Phase 04 — Portfolio content and experience design

- Gather real biography, project details, links, and visual references.
- Define site navigation, scene narrative, interaction model, and mobile behavior.
- Set a performance budget and accessibility targets before scene work begins.

## Phase 05 — 3D city prototype

- Add a client-only React Three Fiber canvas and a non-WebGL fallback.
- Prototype city blocks, lighting, camera movement, and project discovery.
- Keep scene modules, assets, and rendering controls inside `src/three`.

## Phase 06 — Motion and polish

- Connect GSAP transitions to UI and camera behavior.
- Honor reduced-motion preferences and add keyboard and touch controls.
- Profile load time, frame rate, memory, and mobile GPU behavior.

## Phase 07 — Release readiness

- Add verified content, SEO metadata, social preview assets, and analytics only if requested.
- Test across browsers, screen sizes, input methods, and WebGL availability.
- Complete accessibility and performance reviews before deployment.
