# Application navigation architecture

`src/state/navigationMachine.ts` is the pure transition layer. It defines the six navigation phases and accepts events for scene readiness/failure, retry, landmark focus, return, camera completion, Escape, and browser Back. Invalid events return the same state. Camera completion events are accepted only when both the expected phase and monotonically increasing revision match.

`useCameraNavigationStore` adapts the pure machine to Zustand and owns the app-wide navigation context: hovered and selected landmark IDs, scene loading/fallback status, and the current camera request. A new focus or return request increments the revision. `CameraRig` is the only scripted camera writer; it kills the previous GSAP timeline on effect cleanup and submits completion with its request revision. This makes interrupted animations harmless, even if an old completion callback runs late.

The transition flow is:

```text
Booting -> Overview -> Flying to building -> Building focused -> Returning to overview -> Overview
    |           |                 |                  |                    |
    +-----------+-----------------+------------------+--------------------+-> Fallback mode
Fallback mode -> Booting (retry)
```

A new building focus can replace an in-flight focus or return request. Escape and browser Back request a return only while a camera destination is active. The input controller adds a history entry for a building focus, so the browser Back button and Escape both return through the same camera API. Direct navigation uses `cameraNavigation.focusBuilding(id)` and registry validation.

The HUD reads a small client-side status component from Zustand while the rest of the HUD remains server-rendered. Loading state covers boot and camera movement; fallback state is reported to the user while the HUD remains visible. Portfolio panel visibility is derived from `building-focused` state, so a panel opens only after the latest camera request completes successfully and closes as soon as a return or replacement flight begins.

`npm run test:navigation` exercises boot gating, valid focus/return flows, stale completion rejection, rapid focus replacement, fallback gating, and retry. It runs the pure state machine with Node assertions and does not require a browser or WebGL.
