# NEO//CITY

**A DIGITAL WORLD BUILT BY AN ENGINEER.**

An immersive cyberpunk personal portfolio in progress. This first milestone contains a responsive, dark landing page and the foundation for a future 3D experience. The city itself has not been implemented.

## Getting started

Requires Node.js 20.9 or newer and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```

`npm start` serves a production build.

## Structure

| Path | Responsibility |
| --- | --- |
| `src/app` | App Router routes, metadata, and global styles |
| `src/ui` | Accessible HTML interface and visual presentation |
| `src/three` | Future R3F canvas and 3D scene modules |
| `src/state` | Shared Zustand state for experience-level interactions |
| `src/config` | Site-wide metadata and settings |
| `src/hooks` | Reusable browser and interaction hooks |
| `src/data` | Typed portfolio content, separate from presentation |
| `docs` | Roadmap and milestone progress |

## Architecture decisions

- Next.js App Router serves the static landing page as a server-rendered route. Browser-only 3D code will live behind a client boundary when introduced.
- Tailwind CSS handles layout and typography; a small global stylesheet defines the dark base and decorative grid.
- Three.js, React Three Fiber, Drei, GSAP, and Zustand are installed for upcoming milestones. The landing page does not initialize WebGL or an animation loop.
- Strict TypeScript and exact dependency versions plus `package-lock.json` make local and CI installs reproducible.
- Portfolio entries stay in `src/data` so real project details can be added without coupling content to scene geometry.

See [docs/ROADMAP.md](docs/ROADMAP.md) for planned phases and [docs/PROGRESS.md](docs/PROGRESS.md) for current status and open decisions.
