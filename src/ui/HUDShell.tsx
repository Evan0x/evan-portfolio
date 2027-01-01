import type { ReactNode } from "react";

import { CityHUD } from "./CityHUD";

export function HUDShell({ background }: { background?: ReactNode }) {
  return (
    <main id="city" className="hud-shell">
      <div className="scene-layer">{background}</div>
      <CityHUD />
    </main>
  );
}
