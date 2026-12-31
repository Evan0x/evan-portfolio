import type { LandmarkDefinition } from "./types";

/** Landmark keys are the canonical IDs. No other maintained landmark list exists. */
export const buildingRegistry = {
  "central-hq": {
    displayName: "Central HQ",
    districtId: "core",
    position: { x: 0, y: 0, z: 0 },
    dimensions: { width: 12, height: 22, depth: 12 },
    silhouette: "setback",
    architecture: "monumental",
    cameraDestination: { position: { x: 11, y: 25, z: 15 }, target: { x: 0, y: 10, z: 0 }, fov: 48 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark", bounds: { center: { x: 0, y: 11, z: 0 }, dimensions: { width: 12, height: 27, depth: 12 } } },
  },
  "engineering-tower": {
    displayName: "Engineering Tower",
    districtId: "engineering",
    position: { x: -18, y: 0, z: -18 },
    dimensions: { width: 8, height: 35, depth: 8 },
    silhouette: "spire",
    architecture: "exoskeleton",
    cameraDestination: { position: { x: -9, y: 34, z: -6 }, target: { x: -18, y: 15, z: -18 }, fov: 45 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark", bounds: { center: { x: -18, y: 17, z: -18 }, dimensions: { width: 10, height: 40, depth: 10 } } },
  },
  "ai-research-lab": {
    displayName: "AI Research Lab",
    districtId: "research",
    position: { x: 18, y: 0, z: -18 },
    dimensions: { width: 10, height: 20, depth: 8 },
    silhouette: "slab",
    architecture: "energy-core",
    cameraDestination: { position: { x: 9, y: 24, z: -6 }, target: { x: 18, y: 10, z: -18 }, fov: 48 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark", bounds: { center: { x: 18, y: 10, z: -18 }, dimensions: { width: 12, height: 25, depth: 10 } } },
  },
  "innovation-hub": {
    displayName: "Innovation Hub",
    districtId: "innovation",
    position: { x: -18, y: 0, z: 18 },
    dimensions: { width: 12, height: 23, depth: 11 },
    silhouette: "stepped",
    architecture: "asymmetric",
    cameraDestination: { position: { x: -7, y: 26, z: 29 }, target: { x: -18, y: 11, z: 18 }, fov: 48 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark", bounds: { center: { x: -18, y: 11.5, z: 18 }, dimensions: { width: 14, height: 28, depth: 13 } } },
  },
  "network-tower": {
    displayName: "Network Tower",
    districtId: "network",
    position: { x: 18, y: 0, z: 18 },
    dimensions: { width: 6, height: 38, depth: 6 },
    silhouette: "spire",
    architecture: "transmission-mast",
    cameraDestination: { position: { x: 8, y: 39, z: 28 }, target: { x: 18, y: 17, z: 18 }, fov: 44 },
    assets: [],
    futureInteraction: { enabled: false, intent: "focus-landmark", bounds: { center: { x: 18, y: 18, z: 18 }, dimensions: { width: 8, height: 44, depth: 8 } } },
  },
} as const satisfies Record<string, LandmarkDefinition>;

export type LandmarkId = keyof typeof buildingRegistry;

export const landmarkIds: readonly LandmarkId[] = Object.freeze(Object.keys(buildingRegistry) as LandmarkId[]);

export function getLandmark(id: LandmarkId): LandmarkDefinition {
  return buildingRegistry[id];
}
