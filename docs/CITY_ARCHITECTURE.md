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

`src/config/city/buildingRegistry.ts` is the single source of truth for the five landmark keys, display names, district memberships, positions, dimensions, future camera destinations, asset references, and disabled interaction metadata. A landmark ID is derived from the registry key; it is never maintained as a second literal list.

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

The generator runs once at module load, outside React rendering. The current seed `42024` yields five landmarks, forty procedural buildings, and four roads. Changing the seed changes only procedural placement; registry landmarks stay fixed. Run `npm run validate:city` to check determinism, IDs, expected counts, and footprint overlap.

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
        │       ├── roads (temporary boxes)
        │       └── buildings (temporary boxes)
        └── Drei Stats (development only)
```

The canvas is a background layer and has no building event handlers. R3F owns declarative mesh resources; the city layout is pure data. The existing loading, error, WebGL, and context-loss fallbacks remain outside the scene data model.

## Current limits

- Roads and footprints are axis-aligned rectangles. Rotated buildings and curved roads need a more capable collision model.
- Box meshes are placeholders; district art direction, models, textures, and interaction behavior are not implemented.
- Browser GPU behavior and mobile framing still require visual verification on real devices.
