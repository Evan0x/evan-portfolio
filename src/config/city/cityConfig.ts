import type { CityConfig } from "./types";

export const cityConfig = {
  seed: 42024,
  ground: { width: 60, depth: 60 },
  districts: [
    { id: "core", displayName: "Core", center: { x: 0, y: 0, z: 0 }, bounds: { width: 18, depth: 18 }, proceduralBuildingCount: 0, buildingColor: "#1b3554" },
    { id: "engineering", displayName: "Engineering", center: { x: -20, y: 0, z: -20 }, bounds: { width: 18, depth: 18 }, proceduralBuildingCount: 10, buildingColor: "#234469" },
    { id: "research", displayName: "Research", center: { x: 20, y: 0, z: -20 }, bounds: { width: 18, depth: 18 }, proceduralBuildingCount: 10, buildingColor: "#2e315f" },
    { id: "innovation", displayName: "Innovation", center: { x: -20, y: 0, z: 20 }, bounds: { width: 18, depth: 18 }, proceduralBuildingCount: 10, buildingColor: "#304365" },
    { id: "network", displayName: "Network", center: { x: 20, y: 0, z: 20 }, bounds: { width: 18, depth: 18 }, proceduralBuildingCount: 10, buildingColor: "#233c62" },
  ],
  roads: [
    { id: "west-corridor", axis: "z", position: { x: -9, y: 0.01, z: 0 }, length: 56, width: 3, sidewalkWidth: 1.1 },
    { id: "east-corridor", axis: "z", position: { x: 9, y: 0.01, z: 0 }, length: 56, width: 3, sidewalkWidth: 1.1 },
    { id: "north-corridor", axis: "x", position: { x: 0, y: 0.02, z: -9 }, length: 56, width: 3, sidewalkWidth: 1.1 },
    { id: "south-corridor", axis: "x", position: { x: 0, y: 0.02, z: 9 }, length: 56, width: 3, sidewalkWidth: 1.1 },
  ],
  camera: {
    overview: { position: { x: 0, y: 38, z: 54 }, target: { x: 0, y: 0, z: 0 }, fov: 55 },
    compact: { position: { x: 0, y: 62, z: 82 }, target: { x: 0, y: 0, z: 0 }, fov: 55 },
  },
  lightingPresets: {
    nocturne: {
      id: "nocturne",
      background: "#05070d",
      fog: { color: "#05070d", near: 38, far: 108 },
      ambient: { color: "#7087bd", intensity: 0.48 },
      key: { color: "#93aadb", intensity: 1.15, position: { x: 18, y: 38, z: 14 } },
      accent: { color: "#a275f7", intensity: 9, distance: 46, position: { x: -17, y: 19, z: 4 } },
    },
    violet: {
      id: "violet",
      background: "#080711",
      fog: { color: "#080711", near: 38, far: 104 },
      ambient: { color: "#8074b8", intensity: 0.42 },
      key: { color: "#9a91d0", intensity: 1.05, position: { x: -12, y: 35, z: 18 } },
      accent: { color: "#68e8ed", intensity: 8, distance: 42, position: { x: 18, y: 18, z: -8 } },
    },
  },
  activeLightingPreset: "nocturne",
} as const satisfies CityConfig;
