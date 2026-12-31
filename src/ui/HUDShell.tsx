import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";

import { GlassPanel } from "./GlassPanel";
import { HUDLabel } from "./HUDLabel";
import { NeonButton } from "./NeonButton";
import { SectionHeading } from "./SectionHeading";
import { StatusIndicator } from "./StatusIndicator";

export function HUDShell({ background }: { background?: ReactNode }) {
  return (
    <main className="hud-shell">
      <div className="scene-layer">{background}</div>
      <div className="hud-frame">
        <header className="hud-topbar">
          <div className="hud-brand" aria-label="NEO CITY">NEO<span>{"//"}</span>CITY</div>
          <HUDLabel>Portfolio interface / Phase 03</HUDLabel>
          <StatusIndicator status="standby" label="System standby" />
        </header>

        <div className="hud-main">
          <section className="hud-hero" aria-labelledby="site-title">
            <HUDLabel>Constructing a digital world</HUDLabel>
            <h1 id="site-title" className="hud-title">NEO<span className="slash">{"//"}</span>CITY</h1>
            <p className="hud-tagline">{siteConfig.tagline}</p>
            <p className="hud-support">A portfolio interface taking shape. The city experience is still in development.</p>
            <div className="hud-actions">
              <NeonButton disabled title="The city experience is not available yet">Enter city / soon</NeonButton>
            </div>
          </section>

          <GlassPanel id="system-status" className="system-panel" role="region" aria-labelledby="system-heading">
            <div className="system-panel__header">
              <HUDLabel>System overview</HUDLabel>
              <span className="system-panel__code">NC / 03</span>
            </div>
            <SectionHeading
              id="system-heading"
              eyebrow="Current phase"
              title="Interface active. World pending."
              description="The visual system is ready for the next stage of the experience."
            />
            <div className="system-row">
              <span className="system-row__name">World status</span>
              <StatusIndicator status="standby" label="In development" />
            </div>
            <div className="system-row">
              <span className="system-row__name">Navigation</span>
              <span className="system-row__value">Coming soon</span>
            </div>
            <div className="system-row">
              <span className="system-row__name">Sound</span>
              <button className="sound-placeholder" type="button" disabled title="Audio is not available yet">Off / unavailable</button>
            </div>
          </GlassPanel>
        </div>

        <footer className="hud-footer">
          <span className="hud-footer__text">Navigation / pending</span>
          <span className="hud-footer__text">A digital world built by an engineer.</span>
        </footer>
      </div>
    </main>
  );
}
