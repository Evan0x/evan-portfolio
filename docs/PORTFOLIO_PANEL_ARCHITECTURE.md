# Portfolio panel architecture

`src/data/portfolio.ts` contains a typed `LandmarkPortfolioContent` entry for every registry landmark. The data contract supports project cards, technology tags, images and captions, external links, timeline entries, research summaries, and resume downloads. Missing content is labeled as pending or placeholder; no biography, project claims, dates, links, or assets are invented.

`src/ui/PortfolioPanel.tsx` is the reusable semantic renderer. It uses an `aside` landmark with labeled sections, project `article` elements, image `figure`/`figcaption`, ordered timeline entries, native links, and a close button. Local images can be supplied through Next Image. External links open with `rel="noreferrer"`; resume links receive the download attribute.

`CityHUD` passes the selected registry ID to the panel. Visibility comes from `navigationVisibility`: it turns on only in `building-focused`, after `CameraRig` reports completion for the active revision. A replacement flight or return closes the panel immediately, so an interrupted animation cannot display stale content.

When a panel opens, focus moves to its title. When it closes, focus returns to the control that opened it, or to the visible landmark destination control when the scene pointer initiated navigation. Escape and the visible close control use the same camera return action. The panel is not modal and does not trap focus; its controls remain in the normal keyboard order. Its content area scrolls independently and uses a compact mobile layout.

`npm run test:navigation` exercises the full focus, panel-open, return, and panel-close cycle for all five landmarks and checks that each data record supports the content schema. It also verifies rapid destination changes, stale animation completion rejection, and fallback behavior.
