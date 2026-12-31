import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";

import { GlassPanel } from "./GlassPanel";
import { HUDLabel } from "./HUDLabel";
import { SectionHeading } from "./SectionHeading";
import { StatusIndicator } from "./StatusIndicator";
import { NavigationStatus } from "./NavigationStatus";

export function HUDShell({ background }: { background?: ReactNode }) {
  return (
    <main className="hud-shell">
      <div className="scene-layer">{background}</div>
      <div className="hud-frame">
        <header className="hud-topbar">
          <div className="hud-brand" aria-label="NEO CITY">NEO<span>{"//"}</span>CITY</div>
          <HUDLabel>Portfolio interface / Phase 12</HUDLabel>
          <StatusIndicator status="online" label="City preview active" />
        </header>

        <div className="hud-main">
          <section className="hud-hero" aria-labelledby="site-title">
            <HUDLabel>Constructing a digital world</HUDLabel>
            <h1 id="site-title" className="hud-title">NEO<span className="slash">{"//"}</span>CITY</h1>
            <p className="hud-tagline">{siteConfig.tagline}</p>
            <p className="hud-support">Hover a landmark to identify it. Select one to move the camera into focus.</p>
          </section>

          <GlassPanel id="system-status" className="system-panel" role="region" aria-labelledby="system-heading">
            <div className="system-panel__header">
              <HUDLabel>System overview</HUDLabel>
              <span className="system-panel__code">NC / 12</span>
            </div>
            <SectionHeading
              id="system-heading"
              eyebrow="Current phase"
              title="Landmark navigation ready."
              description="Navigation, camera, loading, and fallback states are coordinated by the application state machine."
            />
            <div className="system-row">
              <span className="system-row__name">World status</span>
              <StatusIndicator status="online" label="Navigation active" />
            </div>
            <div className="system-row">
              <span className="system-row__name">Navigation</span>
              <span className="system-row__value">Hover / select landmark</span>
            </div>
            <div className="system-row">
              <span className="system-row__name">Sound</span>
              <button className="sound-placeholder" type="button" disabled title="Audio is not available yet">Off / unavailable</button>
            </div>
          </GlassPanel>
        </div>

        <footer className="hud-footer">
          <NavigationStatus />
          <span className="hud-footer__text">A digital world built by an engineer.</span>
        </footer>
      </div>
    </main>
  );
}
