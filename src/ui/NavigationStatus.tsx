"use client";

import { useCameraNavigationStore } from "@/state/useCameraNavigationStore";
import { navigationVisibility } from "@/state/navigationMachine";

const labels = {
  booting: "Initializing city systems…",
  overview: "Overview / select a landmark",
  "flying-to-building": "Camera in transit / Escape to return",
  "building-focused": "Building focus / Escape to return",
  "returning-to-overview": "Returning to overview…",
  "fallback-mode": "3D unavailable / portfolio remains accessible",
} as const;

export function NavigationStatus() {
  const phase = useCameraNavigationStore((state) => state.phase);
  const view = navigationVisibility(phase);
  return (
    <>
      <span className="hud-footer__text" aria-live="polite">{labels[phase]}</span>
      {view.loading && <span className="sr-only" role="status">{labels[phase]}</span>}
    </>
  );
}
