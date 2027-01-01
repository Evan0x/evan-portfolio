"use client";

import { useState } from "react";

import { buildingRegistry, landmarkIds } from "@/config/city/buildingRegistry";
import { cityConfig } from "@/config/city/cityConfig";
import { useCameraNavigationStore } from "@/state/useCameraNavigationStore";
import { useExperienceStore } from "@/state/useExperienceStore";
import { navigationVisibility } from "@/state/navigationMachine";
import { PortfolioPanel } from "@/ui/PortfolioPanel";

const qualityOptions = [
  { value: "low", label: "Low" },
  { value: "balanced", label: "Balanced" },
  { value: "cinematic", label: "Cinematic" },
] as const;

export function CityHUD() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const phase = useCameraNavigationStore((state) => state.phase);
  const selectedId = useCameraNavigationStore((state) => state.selectedLandmarkId);
  const focusBuilding = useCameraNavigationStore((state) => state.focusBuilding);
  const returnToOverview = useCameraNavigationStore((state) => state.returnToOverview);
  const quality = useExperienceStore((state) => state.cinematicQuality);
  const setQuality = useExperienceStore((state) => state.setCinematicQuality);
  const soundEnabled = useExperienceStore((state) => state.soundEnabled);
  const toggleSound = useExperienceStore((state) => state.toggleSound);

  const selectedBuilding = selectedId ? buildingRegistry[selectedId] : null;
  const activeDistrict = cityConfig.districts.find((district) => district.id === selectedBuilding?.districtId)
    ?? cityConfig.districts[0];
  const isOverview = phase === "overview";
  const canNavigate = phase !== "booting" && phase !== "fallback-mode";
  const location = isOverview ? "City overview" : selectedBuilding?.displayName ?? "City overview";
  const showPortfolioPanel = navigationVisibility(phase).portfolioPanelVisible && selectedId !== null;

  const navigate = (id: typeof landmarkIds[number]) => {
    focusBuilding(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="city-hud" data-navigation-phase={phase}>
      <header className="city-hud__topbar">
        <a className="city-hud__brand" href="#city" aria-label="NEO//CITY home">NEO<span>{"//"}</span>CITY</a>
        <nav className="city-hud__districts" aria-label="Navigate to a city district">
          {landmarkIds.map((id) => {
            const building = buildingRegistry[id];
            const district = cityConfig.districts.find((item) => item.id === building.districtId);
            return (
              <button
                key={id}
                type="button"
                className="city-hud__district"
                data-landmark-trigger={id}
                aria-current={selectedId === id ? "location" : undefined}
                disabled={!canNavigate}
                onClick={() => navigate(id)}
              >
                {district?.displayName ?? building.displayName}
              </button>
            );
          })}
        </nav>
        <div className="city-hud__settings">
          <button
            className="city-hud__sound"
            type="button"
            aria-pressed={soundEnabled}
            aria-label={`Sound ${soundEnabled ? "on" : "off"}`}
            onClick={toggleSound}
          >
            <span aria-hidden="true">{soundEnabled ? "◖))" : "◖×"}</span>
            <span>{soundEnabled ? "Sound on" : "Sound off"}</span>
          </button>
          <label className="city-hud__quality">
            <span>Graphics</span>
            <select value={quality} onChange={(event) => setQuality(event.target.value as typeof quality)}>
              {qualityOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
          <button
            type="button"
            className="city-hud__menu-toggle"
            data-nav-menu-toggle
            aria-expanded={mobileMenuOpen}
            aria-controls="city-mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? "Close" : "Explore"}
          </button>
        </div>
      </header>

      <section className="city-hud__location glass-panel" aria-label="Current city location" hidden={showPortfolioPanel}>
        <span className="city-hud__eyebrow">Current location / {activeDistrict.displayName}</span>
        <h1 className="city-hud__location-name" aria-live="polite">{location}</h1>
        <p className="city-hud__instructions">
          {phase === "fallback-mode"
            ? "3D navigation is unavailable. Use the district controls when the city is ready."
            : isOverview
              ? "Choose a district or select a landmark in the city to begin exploring."
              : "Press Escape or R to return to the city overview."}
        </p>
        <div className="city-hud__location-actions">
          <button className="city-hud__back" type="button" disabled={isOverview} onClick={() => returnToOverview()}>
            <span aria-hidden="true">←</span> Back to city
          </button>
          <span className="city-hud__selected" aria-live="polite">
            {selectedBuilding ? `Selected / ${selectedBuilding.displayName}` : "No building selected"}
          </span>
        </div>
        <span className="sr-only" role="status" aria-live="polite">
          {phase === "flying-to-building" ? `Flying to ${selectedBuilding?.displayName ?? "building"}`
            : phase === "returning-to-overview" ? "Returning to city overview"
              : phase === "booting" ? "Loading city" : ""}
        </span>
      </section>

      <nav
        id="city-mobile-navigation"
        className={`city-hud__mobile-nav${mobileMenuOpen ? " is-open" : ""}`}
        aria-label="Mobile district navigation"
        hidden={!mobileMenuOpen}
      >
        <span className="city-hud__eyebrow">Select destination</span>
        {landmarkIds.map((id) => (
          <button key={id} type="button" data-landmark-trigger={id} disabled={!canNavigate} aria-current={selectedId === id ? "location" : undefined} onClick={() => navigate(id)}>
            <span>{cityConfig.districts.find((district) => district.id === buildingRegistry[id].districtId)?.displayName}</span>
            <span>{buildingRegistry[id].displayName} ↗</span>
          </button>
        ))}
      </nav>

      <PortfolioPanel landmarkId={selectedId} open={showPortfolioPanel} />

      <div className="city-hud__shortcut" aria-hidden="true">R / RESUME CITY</div>
    </div>
  );
}
