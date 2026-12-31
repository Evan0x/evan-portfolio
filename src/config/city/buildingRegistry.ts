import type { LandmarkDefinition } from "./types";

/** Landmark keys are the canonical IDs. No other maintained landmark list exists. */
export const buildingRegistry = {
  "central-hq": {
    displayName: "Central HQ",
    districtId: "core",
    position: { x: 0, y: 0, z: 0 },
    dimensions: { width: 5, height: 8, depth: 5 },
    cameraDestination: { position: { x: 8, y: 10, z: 12 }, target: { x: 0, y: 4, z: 0 }, fov: 48 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark" },
  },
  "engineering-tower": {
    displayName: "Engineering Tower",
    districtId: "engineering",
    position: { x: -18, y: 0, z: -18 },
    dimensions: { width: 4, height: 13, depth: 4 },
    cameraDestination: { position: { x: -10, y: 15, z: -7 }, target: { x: -18, y: 6, z: -18 }, fov: 45 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark" },
  },
  "ai-research-lab": {
    displayName: "AI Research Lab",
    districtId: "research",
    position: { x: 18, y: 0, z: -18 },
    dimensions: { width: 6, height: 7, depth: 4 },
    cameraDestination: { position: { x: 8, y: 10, z: -7 }, target: { x: 18, y: 3.5, z: -18 }, fov: 48 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark" },
  },
  "innovation-hub": {
    displayName: "Innovation Hub",
    districtId: "innovation",
    position: { x: -18, y: 0, z: 18 },
    dimensions: { width: 5, height: 9, depth: 6 },
    cameraDestination: { position: { x: -8, y: 11, z: 27 }, target: { x: -18, y: 4.5, z: 18 }, fov: 48 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark" },
  },
  "network-tower": {
    displayName: "Network Tower",
    districtId: "network",
    position: { x: 18, y: 0, z: 18 },
    dimensions: { width: 3, height: 16, depth: 3 },
    cameraDestination: { position: { x: 8, y: 18, z: 27 }, target: { x: 18, y: 8, z: 18 }, fov: 44 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark" },
  },
} as const satisfies Record<string, LandmarkDefinition>;

export type LandmarkId = keyof typeof buildingRegistry;

export const landmarkIds: readonly LandmarkId[] = Object.freeze(Object.keys(buildingRegistry) as LandmarkId[]);

export function getLandmark(id: LandmarkId): LandmarkDefinition {
  return buildingRegistry[id];
}
