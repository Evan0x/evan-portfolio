# 3D asset pipeline

## Asset locations and manifest

Put local web assets under `public/assets/`:

- `buildings/` — landmark and skyline models
- `vehicles/` — vehicle models
- `street-props/` — street furniture and props
- `textures/` — image textures
- `audio/` — sound and music files

`src/config/assets/assetManifest.ts` is the asset inventory. Each entry records a stable ID, local path, source, license, attribution, and optimization status. New third-party assets must have their license and attribution checked before they are used. `Not supplied` and `placeholder` mean no real asset has been approved or added. Do not point a registry item at a placeholder path.

For a local GLB, add an `AssetReference` to the owning registry entry with a public URL such as `/assets/buildings/central-hq.glb`. `.gltf` is also supported; keep all referenced buffers and images beside the `.gltf` file using relative paths. The project does not fetch third-party models at runtime.

## Runtime contract

`ModelAsset` loads GLB and glTF through Drei `useGLTF`. `LandmarkDistrict` preloads model references in the registry. The model boundary uses Suspense and shows a procedural fallback while loading; a local error boundary keeps the fallback if parsing or fetching fails. Models are cloned from the loader cache while their geometry and material resources remain shared. R3F owns only the clone's scene nodes; `dispose={null}` preserves cached resources.

By default, models are uniformly fitted inside their registry building dimensions, centered on X/Z, and placed on the ground at Y=0. Set `normalization: "none"` to preserve authored size/origin. `scale` applies an optional uniform or per-axis multiplier after normalization. `rotation` is an Euler tuple in radians and applies at the registry position. Keep the registry origin at the building footprint center.

Shared GLTF material references are preserved when the cached scene is cloned. Avoid mutating a loaded material per instance; clone a material only when an asset needs an intentional unique treatment. Prefer authored material variants or texture atlases over many unique materials.

## Blender authoring and import

1. Model with the building footprint center at X/Z `(0, 0)` and the ground plane at Y `0`. Use real dimensions that roughly match the registry's world-unit dimensions.
2. Apply object transforms (`Ctrl+A` → Rotation & Scale). Keep the model's forward direction consistent; use `rotation` in the registry only for a deliberate asset orientation correction.
3. Remove hidden/internal faces, merge redundant geometry, use bevels sparingly, and use weighted normals where needed. Keep repeated windows and facade details in a small number of material groups or instanced geometry.
4. Use UVs with packed, non-overlapping islands. Prefer a small number of atlases and material slots. Avoid embedding unused cameras, lights, animation, and source-only objects.
5. In Blender, choose **File → Export → glTF 2.0**. Use **glTF Binary (.glb)** for a self-contained model; use **glTF Separate (.gltf)** only when its sidecar files are kept together at the same relative paths.
6. Export selected renderable objects only, include mesh data and materials, and omit cameras/lights unless the scene explicitly needs them. Use meters as the authoring convention, then rely on the configured normalization to fit project world units.
7. Place the export in the matching `public/assets` directory, update the typed manifest with source/license/attribution and optimization status, then add the local public URL to the appropriate registry entry.
8. Check the resulting silhouette and material appearance in the scene. The generated city validator checks registry and layout invariants; it does not visually inspect model files.

## Suggested budgets

These are starting targets for one desktop/mobile web scene, not hard format limits. Profile approved assets in context and lower them for mobile.

| Asset class | Suggested triangles | Texture guidance |
| --- | ---: | --- |
| Landmark hero building | 30k–80k | 1–2 atlases at 2048 px; 4096 px only for a measured close-up need |
| Background building | 2k–12k | 512–1024 px atlas, or vertex/material color where practical |
| Vehicle | 5k–20k | 512–1024 px atlas |
| Street prop | 300–3k | 256–512 px; reuse shared atlases |

Use power-of-two textures when mipmaps or compression workflows benefit from them, keep maps at the resolution their projected screen size needs, and avoid many unique 4K maps. Prefer baked ambient occlusion in restrained use over real-time shadow maps for static city assets.

For compression, use meshopt or Draco geometry compression where the asset pipeline has been verified with the runtime decoder. Use KTX2/Basis Universal for GPU texture compression when transcoder setup and target-device coverage have been tested. Compression is not currently configured in this project; keep ordinary glTF-compatible geometry and PNG/JPEG textures until a decoder/transcoder path is added. Quantify visual loss and loading time before marking an asset `optimized`.

Recommended export: glTF 2.0, binary GLB, applied transforms, +Y up, meters, PBR materials, no unused scene objects, no external network references, and textures embedded in the GLB (or locally adjacent to a `.gltf`). Keep filenames stable and use the asset manifest as the provenance record.

## Current limits

No real building, vehicle, street prop, texture, or audio assets have been supplied. The city therefore uses procedural geometry. The runtime currently uses Drei's default GLTF loader configuration; no project-specific Draco, Meshopt, or KTX2 decoder pipeline is wired yet.
