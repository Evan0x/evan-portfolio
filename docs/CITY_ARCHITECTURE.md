# City architecture

## Coordinate system

The city uses Three.js world coordinates with **+Y up**. The origin `(0, 0, 0)` is the ground-level center of `central-hq`. For planning, **+X is east**, **-X west**, **-Z north**, and **+Z south**. One world unit is an abstract layout unit, not a meter.

| Entity | Position meaning | Dimensions |
| --- | --- | --- |
| Building | Center of its ground-level footprint; its mesh center is lifted by half its height | Width on X, height on Y, depth on Z |
| District | Center of a rectangular X/Z placement area | Width on X, depth on Z |
| Road | Center of its top surface; `axis` sets its long direction | `length` on its axis, `width` across asphalt, `sidewalkWidth` at each side |
| Camera destination | Absolute camera position and look-at target | Field of view in degrees |

The ground plane sits at `Y = -0.06`. Road surfaces sit at `Y = 0.01` or `0.02` so crossings do not flicker. Buildings start at `Y = 0`. The current plan spans a 60 × 60 ground plane.

## Registry and configuration

`src/config/city/buildingRegistry.ts` is the single source of truth for the five landmark keys, display names, district memberships, positions, dimensions, silhouette types, future camera destinations, asset references, and disabled interaction metadata. A landmark ID is derived from the registry key; it is never maintained as a second literal list.

| Landmark ID | District | Ground position (X, Z) |
| --- | --- | --- |
| `central-hq` | core | (0, 0) |
| `engineering-tower` | engineering | (-18, -18) |
| `ai-research-lab` | research | (18, -18) |
| `innovation-hub` | innovation | (-18, 18) |
| `network-tower` | network | (18, 18) |

`src/config/city/types.ts` defines the contracts for districts, buildings, roads, dimensions, coordinates, camera destinations, lighting presets, asset references, and the generated layout. `cityConfig.ts` holds the seed, district bounds and colors, road corridors, overview cameras, and selectable lighting presets. Each road defines a 3-unit asphalt width and 1.1-unit sidewalks at both sides. Building placement reserves that whole right-of-way plus clearance, so street furniture and paving do not consume building footprints. All asset arrays are empty until real files are supplied.

## Deterministic layout

`generateCityLayout.ts` places registry landmarks first. It derives a separate pseudorandom stream for each district from the city seed and district ID, then places procedural buildings inside that district. Candidate footprints are rejected if they overlap buildings or roads. Placement attempts are bounded; an impossible configuration throws an explicit error instead of silently dropping buildings.

The layout generator runs once at module load, outside React rendering. The current seed `42024` yields five landmarks, forty procedural background buildings, and four roads. The central district is reserved for Central HQ, while the four surrounding districts hold ten generated buildings each. Changing the seed changes procedural placement; registry landmarks stay fixed. `generateSkyline.ts` uses a separate stream keyed by each background building ID, so adding another building does not reshuffle existing facades. `generateStreetPlan.ts` derives intersection tiles, road segments, walkways, and repeated details directly from configured roads. Run `npm run validate:city` to check determinism, IDs, expected counts, footprint and right-of-way overlap, asphalt overlap, silhouettes, instance budgets, and facade stability.

## Urban infrastructure

`src/config/city/generateStreetPlan.ts` turns the four configured corridors into an asphalt network split at four intersections. Intersection asphalt is one tile per crossing; corridor segments stop at tile edges to prevent coplanar road overlaps. Sidewalk and curb strips stop at perpendicular crossings. Dashed center markings are omitted through junctions, and crosswalk stripes sit slightly above the asphalt. The street plan is pure, deterministic data.

Repeated streetlights, signal poles and lamps, billboard frames and panels, bench modules, and skywalk rails/supports are grouped into 17 shared instanced layers. Four elevated pedestrian spans cross the configured roads at the midpoints between junctions to connect the central block to outer districts. Road asphalt uses a low-roughness metallic material for a wet reflective look; there is no environment map or planar reflection pass, so this is a material highlight rather than true mirror reflection. Existing skyline roof, antenna, and beacon batches provide rooftop equipment without another per-building React tree.

Depth comes from close street furniture and foreground road markings, the midground procedural buildings and authored landmarks, and distant silhouette/fog falloff in the existing city. No separate unmanaged background structure population is added.

## Cinematic night rendering

`cityConfig.ts` defines a low-fill nocturne preset with a single directional key and one district accent point light. Windows, tower accents, signs, billboards, and signals use emissive materials; there are no per-building real-time lights. ACES filmic tone mapping is applied through the renderer and composer `OutputPass`. Distance fog follows the selected quality profile.

`src/config/rendering/cinematicQuality.ts` defines low, balanced, and cinematic profiles. Low quality uses native R3F rendering with no composer/bloom. Balanced and cinematic use a Three.js `EffectComposer` with thresholded `UnrealBloomPass`, subtle vignette shader, and `OutputPass`. Effect render resolution and Canvas pixel ratio increase by preset. The asphalt is metallic and low roughness for a wet look under the available lights; the scene has no reflection probe or planar reflection.

The React Three Fiber wrapper package was not added because its current transitive `postprocessing` peer range excludes the project's Three.js 0.188.0. Three's own bundled `examples/jsm/postprocessing` add-ons stay on the installed Three version and provide the required passes without an override.

## Procedural skyscrapers

Four silhouette families—slab, setback, stepped, and spire—use three or four vertically stacked massing sections. A projecting podium and narrower shaft or crown create real depth rather than a single scaled box. Belt courses and corner ribs repeat as facade modules. Seeded window grids skip regular mechanical floors and illuminate only a subset of cells. Rooftop equipment and antennas vary by building; landmarks always receive a restrained neon edge or crown accent.

Landmark silhouette choices are stored in the registry. Background heights, widths, silhouettes, window patterns, equipment, and accents derive from the city seed. Geometry remains noninteractive.

## Landmark architecture

`src/three/landmarks/Landmarks.tsx` defines five hand-shaped assemblies from reusable `BoxPart`, `RoundTower`, `Ring`, `NeonStrip`, `WindowGrid`, and `Signage` parts. Landmark IDs remain the keys in `buildingRegistry.ts`; `LandmarkDistrict` maps those keys to the authored modules. Landmark massing is excluded from background skyline batches to avoid overlapping duplicate shells.

| Stable ID | Architectural form | Visual cue |
| --- | --- | --- |
| `central-hq` | Symmetrical podium, central shaft, twin wings, and crown | Blue pilasters, matched window banks, and CENTRAL HQ sign |
| `engineering-tower` | Industrial round core with an exposed perimeter exoskeleton | Repeating diagonal trusses and cyan edge rails |
| `ai-research-lab` | Framed research slab around a vertical core | Purple luminous cylinder and concentric rings |
| `innovation-hub` | Offset, canted masses and crossing structural beams | Asymmetric cyan and violet spines |
| `network-tower` | Narrow mast with stacked transmission arms and dishes | Antenna cluster and red/cyan signal lights |

Every registry item carries a world-space future interaction box and camera destination. `futureInteraction.enabled` remains false and no pointer handlers are attached. If `modelAsset` is later set to a model reference, `LandmarkGeometry` loads a cloned GLB through Drei's cached loader. GLBs should use the registry landmark origin at ground center and be authored in the configured world-unit dimensions; `dispose={null}` leaves cached source resources under loader ownership.

## Scene hierarchy

```text
HUDShell (server-rendered DOM)
└── SceneMount (client-only WebGL gate)
    └── SceneCanvas (dynamic import, SSR disabled)
        ├── ContextLifecycle
        ├── CameraRig (overview or compact destination)
        ├── Scene
        │   ├── LightingRig (active preset, background, fog, lights)
        │   └── CityGeometry
        │       ├── GroundPlane
        │       ├── InstancedLayer × 9
        │       │   ├── shells, facade details, roof equipment, antennas
        │       │   ├── three window colors
        │       │   └── two restrained neon accent colors
        │       ├── StreetEnvironment
        │       │   └── 17 instanced urban infrastructure layers
        │       └── LandmarkDistrict
        │           └── LandmarkGeometry × 5
        │               ├── simplified LandmarkInteractionTarget
        │               ├── conditional LandmarkHighlight
        │               └── authored form or GLB replacement
        └── Drei Stats (development only)
```

The canvas is a background layer. Only simplified landmark bounds have event handlers; generic buildings and decorative meshes remain noninteractive. R3F owns declarative mesh resources; the city layout and skyline plan are pure data. The existing loading, error, WebGL, and context-loss fallbacks remain outside the scene data model.

## Camera navigation

`src/state/useCameraNavigationStore.ts` exports the reusable `cameraNavigation` API. `focusBuilding(id, options)` reads the landmark's registry destination; `returnToOverview(options)` resets to the responsive overview pose; `cancelTransition()` interrupts the current GSAP tween and requests a safe overview route. Options set a duration in seconds and any GSAP ease string. Store phases are `overview`, `transitioning`, `building-focus`, and `returning`.

`CameraRig` is the only scripted camera writer. A route lifts to a plane above the tallest building plus rooftop clearance, cruises horizontally, then descends to the checked destination. `cameraPath.ts` rejects endpoints inside padded building volumes. The overview OrbitControls is pan-disabled, distance- and polar-limited to remain outside the generated skyline, and disabled for all scripted transitions. New requests kill the old timeline before animating from the current camera pose. Reduced-motion users get a collision-checked direct placement without an animated route.

Development builds show temporary landmark focus buttons and an overview reset. They are omitted from production bundles' rendered interface.

## Landmark interaction

`src/state/useCityInteractionStore.ts` holds `hoveredLandmarkId` and `selectedLandmarkId`. `LandmarkGeometry` adds one invisible, simplified box based on each registry item's future interaction bounds; it is the only city object with pointer handlers. Hover changes the canvas cursor, displays the registered name in a Drei HTML tag, and mounts a cyan emissive wireframe highlight. Click selects the stable landmark ID and calls `cameraNavigation.focusBuilding`.

R3F pointer events stop propagation at the landmark hitbox. Clicks whose pointer travel exceeds 8 pixels are ignored so an OrbitControls drag does not select a building. Pointer events support touch taps as well as mouse input. Repeated clicks for the landmark already transitioning into or in focus are ignored; a click on another landmark issues a new camera request, which cancels the prior GSAP route. Portfolio panels and project content remain out of scope.

## Performance considerations

- The current plan has **45 buildings**: five authored landmarks and forty background buildings. Background geometry currently has 413 lit window instances and 980 total skyline instances in 9 instanced batches. Landmark window grids add 390 lit windows in 10 more instanced meshes. The street plan adds 432 instances in 17 instanced layers. The ground plane is one additional mesh. These are geometry counts, not measured browser draw calls.
- Each batch shares one unit geometry and one material; per-instance matrices encode position and scale. Shell colors use instance colors. No React tree node or draw call is created for each window.
- Each landmark window facade uses a small `InstancedMesh`. Other landmark parts use reusable building modules and remain a small set of authored mesh draws; the current landmark forms add more draws than a GLB or combined static mesh would.
- Matrices and bounding spheres are uploaded once when a batch mounts, then production uses R3F demand rendering. DPR remains capped at 1.5; no shadow maps, bloom pass, animated windows, or per-building lights are allocated.
- Whole-city batches have broad bounding spheres. They reduce draw calls but limit fine-grained frustum culling. Spatially chunk the batches if the city grows substantially or mobile GPU profiling shows a cost.
- Street geometry uses one instanced batch per category. The current street plan has 432 instances; its asphalt segments have been split around intersection tiles and checked for plan-view overlap.
- Camera validation checks every landmark and overview destination, routes both directions, and samples the constrained overview orbit against padded building volumes. Transit altitude clears the maximum building top plus additional roof clearance.
- Landmark raycasting uses five simplified boxes rather than the authored facade meshes and instanced windows. Only hovered/selected landmarks mount a wireframe highlight and HTML label.
- Balanced quality uses bloom at 0.8 effect pixel ratio and 1.2 Canvas pixel ratio; cinematic uses 1.0 and 1.5. Low quality skips postprocessing and caps Canvas pixel ratio at 1.0. Bloom thresholds and strength remain deliberately modest.
- `npm run validate:city` enforces fewer than 5,000 background instances and no more than 10 active background batches; it also checks the landmark identity, architecture uniqueness, future bounds, and camera targets. Real frame time, GPU memory, and visual density still need device profiling.

## Current limits

- Roads and footprints are axis-aligned rectangles. Rotated buildings and curved roads need a more capable collision model.
- Landmark forms use procedural primitives; replacement GLBs have not yet been supplied.
- Browser GPU behavior and mobile framing still require visual verification on real devices.
