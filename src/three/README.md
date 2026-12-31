# 3D rendering

`SceneMount` is the client-only entry point. It checks WebGL 2, dynamically imports `SceneCanvas` without SSR, and renders a DOM fallback when 3D is unavailable. `SceneCanvas` owns the R3F renderer, perspective camera, resize behavior, scene loading boundary, context-loss listener, and development-only Drei Stats panel.

`Scene` contains only temporary primitives, lights, and a ground plane. No city assets or project geometry exist yet. The scene is static, so production uses `frameloop="demand"`. R3F disposes declarative geometry and materials and its owned renderer on unmount; `ContextLifecycle` removes its canvas event listener.
