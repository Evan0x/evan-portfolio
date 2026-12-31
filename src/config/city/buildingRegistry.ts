import type { LandmarkDefinition } from "./types";

/** Landmark keys are the canonical IDs. No other maintained landmark list exists. */
export const buildingRegistry = {
  "central-hq": {
    displayName: "Central HQ",
    districtId: "core",
    position: { x: 0, y: 0, z: 0 },
    dimensions: { width: 5, height: 18, depth: 5 },
    silhouette: "setback",
    cameraDestination: { position: { x: 8, y: 22, z: 12 }, target: { x: 0, y: 9, z: 0 }, fov: 48 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark" },
  },
  "engineering-tower": {
    displayName: "Engineering Tower",
    districtId: "engineering",
    position: { x: -18, y: 0, z: -18 },
    dimensions: { width: 4, height: 26, depth: 4 },
    silhouette: "spire",
    cameraDestination: { position: { x: -10, y: 30, z: -7 }, target: { x: -18, y: 13, z: -18 }, fov: 45 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark" },
  },
  "ai-research-lab": {
    displayName: "AI Research Lab",
    districtId: "research",
    position: { x: 18, y: 0, z: -18 },
    dimensions: { width: 6, height: 16, depth: 4 },
    silhouette: "slab",
    cameraDestination: { position: { x: 8, y: 20, z: -7 }, target: { x: 18, y: 8, z: -18 }, fov: 48 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark" },
  },
  "innovation-hub": {
    displayName: "Innovation Hub",
    districtId: "innovation",
    position: { x: -18, y: 0, z: 18 },
    dimensions: { width: 5, height: 19, depth: 6 },
    silhouette: "stepped",
    cameraDestination: { position: { x: -8, y: 23, z: 27 }, target: { x: -18, y: 9.5, z: 18 }, fov: 48 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark" },
  },
  "network-tower": {
    displayName: "Network Tower",
    districtId: "network",
    position: { x: 18, y: 0, z: 18 },
    dimensions: { width: 3, height: 30, depth: 3 },
    silhouette: "spire",
    cameraDestination: { position: { x: 8, y: 34, z: 27 }, target: { x: 18, y: 15, z: 18 }, fov: 44 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark" },
  },
} as const satisfies Record<string, LandmarkDefinition>;

export type LandmarkId = keyof typeof buildingRegistry;

export const landmarkIds: readonly LandmarkId[] = Object.freeze(Object.keys(buildingRegistry) as LandmarkId[]);

export function getLandmark(id: LandmarkId): LandmarkDefinition {
  return buildingRegistry[id];
}
