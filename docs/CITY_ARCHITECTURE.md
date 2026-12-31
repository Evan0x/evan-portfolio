# City architecture

## Coordinate system

The city uses Three.js world coordinates with **+Y up**. The origin `(0, 0, 0)` is the ground-level center of `central-hq`. For planning, **+X is east**, **-X west**, **-Z north**, and **+Z south**. One world unit is an abstract layout unit, not a meter.

| Entity | Position meaning | Dimensions |
| --- | --- | --- |
| Building | Center of its ground-level footprint; its mesh center is lifted by half its height | Width on X, height on Y, depth on Z |
| District | Center of a rectangular X/Z placement area | Width on X, depth on Z |
| Road | Center of its top surface; `axis` sets its long direction | `length` on its axis, `width` across it |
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

`src/config/city/types.ts` defines the contracts for districts, buildings, roads, dimensions, coordinates, camera destinations, lighting presets, asset references, and the generated layout. `cityConfig.ts` holds the seed, district bounds and colors, road corridors, overview cameras, and selectable lighting presets. All asset arrays are empty until real files are supplied.

## Deterministic layout

`generateCityLayout.ts` places registry landmarks first. It derives a separate pseudorandom stream for each district from the city seed and district ID, then places procedural buildings inside that district. Candidate footprints are rejected if they overlap buildings or roads. Placement attempts are bounded; an impossible configuration throws an explicit error instead of silently dropping buildings.

The layout generator runs once at module load, outside React rendering. The current seed `42024` yields five landmarks, fifty-eight procedural background buildings, and four roads. Changing the seed changes procedural placement; registry landmarks stay fixed. `generateSkyline.ts` uses a separate stream keyed by each building ID, so adding another building does not reshuffle existing facades. Run `npm run validate:city` to check determinism, IDs, expected counts, footprint overlap, silhouettes, instance budgets, and facade stability.

## Procedural skyscrapers

Four silhouette families—slab, setback, stepped, and spire—use three or four vertically stacked massing sections. A projecting podium and narrower shaft or crown create real depth rather than a single scaled box. Belt courses and corner ribs repeat as facade modules. Seeded window grids skip regular mechanical floors and illuminate only a subset of cells. Rooftop equipment and antennas vary by building; landmarks always receive a restrained neon edge or crown accent.

Landmark silhouette choices are stored in the registry. Background heights, widths, silhouettes, window patterns, equipment, and accents derive from the city seed. Geometry remains noninteractive.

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
        │       └── InstancedLayer × 10
        │           ├── roads, shells, facade details, roof equipment, antennas
        │           ├── three window colors
        │           └── two restrained neon accent colors
        └── Drei Stats (development only)
```

The canvas is a background layer and has no building event handlers. R3F owns declarative mesh resources; the city layout and skyline plan are pure data. The existing loading, error, WebGL, and context-loss fallbacks remain outside the scene data model.

## Performance considerations

- The current plan has **63 buildings, 1,520 lit window instances, and 2,554 total instances in 10 instanced batches**. The ground plane is one additional mesh. These are geometry counts, not measured browser draw calls.
- Each batch shares one unit geometry and one material; per-instance matrices encode position and scale. Shell colors use instance colors. No React tree node or draw call is created for each window.
- Matrices and bounding spheres are uploaded once when a batch mounts, then production uses R3F demand rendering. DPR remains capped at 1.5; no shadow maps, bloom pass, animated windows, or per-building lights are allocated.
- Whole-city batches have broad bounding spheres. They reduce draw calls but limit fine-grained frustum culling. Spatially chunk the batches if the city grows substantially or mobile GPU profiling shows a cost.
- `npm run validate:city` enforces fewer than 5,000 instances and no more than 10 active skyline batches. Real frame time, GPU memory, and visual density still need device profiling.

## Current limits

- Roads and footprints are axis-aligned rectangles. Rotated buildings and curved roads need a more capable collision model.
- Procedural massing is still an art-direction placeholder; authored models, textures, and interaction behavior are not implemented.
- Browser GPU behavior and mobile framing still require visual verification on real devices.
