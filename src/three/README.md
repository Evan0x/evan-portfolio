# 3D rendering

`SceneMount` is the client-only entry point. It checks WebGL 2, dynamically imports `SceneCanvas` without SSR, and renders a DOM fallback when 3D is unavailable. `SceneCanvas` owns the R3F renderer, perspective camera, resize behavior, scene loading boundary, context-loss listener, and development-only Drei Stats panel.

`Scene` composes `LightingRig` and `CityGeometry`. `CityGeometry` renders the configured roads, landmarks, and procedural buildings as temporary boxes, plus a ground plane. No city assets or building interactions exist yet. The scene is static, so production uses `frameloop="demand"`. R3F disposes declarative geometry and materials and its owned renderer on unmount; `ContextLifecycle` removes its canvas event listener.

The pure data model and seeded generator live in `src/config/city`. See `docs/CITY_ARCHITECTURE.md` for the coordinate system, registry contract, and scene hierarchy.
