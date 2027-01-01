# Interactive city HUD

`src/ui/CityHUD.tsx` is a client-side DOM layer over the full-screen 3D scene. It reads the canonical landmark and district records from `buildingRegistry` and `cityConfig`, so all five destinations use stable registry IDs. Every destination button calls the existing Zustand camera navigation action; it does not depend on scene raycasting.

The HUD displays the selected building and its district as the current location, and reports the city overview when no building is selected. The Back to city button, Escape, browser Back, and `R` shortcut all return through the same camera navigation state machine. Keyboard shortcuts ignore repeated presses, modified shortcuts, and editable form controls.

Graphics quality reads and writes `useExperienceStore.cinematicQuality`, which already controls canvas pixel ratio and postprocessing quality. The sound toggle writes `soundEnabled` in the same store. It currently represents the visitor preference only: audio playback is deferred until licensed local audio and an audio behavior are supplied.

The top bar contains brand, district destinations, sound, and quality controls. The lower location panel sits in the foreground corner while the center viewport stays open. Below 600 px, the district list collapses behind an Explore button and expands into an accessible destination menu. Controls use native buttons/selects, `aria-current`, `aria-pressed`, expanded state, live status, and visible keyboard focus.
