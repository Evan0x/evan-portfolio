# 3D rendering

`SceneMount` is the client-only entry point. It checks WebGL 2, dynamically imports `SceneCanvas` without SSR, and renders a DOM fallback when 3D is unavailable. `SceneCanvas` owns the R3F renderer, perspective camera, resize behavior, scene loading boundary, context-loss listener, and development-only Drei Stats panel.

`Scene` composes `LightingRig` and `CityGeometry`. `CityGeometry` renders the configured roads and procedural skyline through `InstancedLayer` batches, a ground plane, and `LandmarkDistrict`. The five landmarks use distinct authored forms assembled from shared parts. Background windows and landmark facade windows use instanced meshes; there is no component per window. Signage uses the bundled Space Grotesk font. No building click behavior exists. The scene is static, so production uses `frameloop="demand"`. R3F disposes declarative geometry, materials, and instance buffers on unmount; `ContextLifecycle` removes its canvas event listener.

The pure data model and seeded generator live in `src/config/city`. Landmark visual forms live in `src/three/landmarks`; an optional `modelAsset` can replace a procedural form with a GLB authored in the landmark's registry dimensions. See `docs/CITY_ARCHITECTURE.md` for the coordinate system, registry contract, and scene hierarchy.
