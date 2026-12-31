import { buildingRegistry, landmarkIds } from "./buildingRegistry";
import { cityConfig } from "./cityConfig";
import type { Building, BuildingDimensions, CityConfig, CityDistrict, CityLayout, Road, WorldCoordinates } from "./types";

const PLACEMENT_ATTEMPTS = 160;
const BUILDING_CLEARANCE = 0.65;
const ROAD_CLEARANCE = 0.25;

type Footprint = { position: WorldCoordinates; width: number; depth: number };

function isPositive(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

function seededRandom(seed: number, key: string): () => number {
  let state = 2166136261 ^ seed;
  for (let index = 0; index < key.length; index += 1) {
    state = Math.imul(state ^ key.charCodeAt(index), 16777619);
  }

  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

function footprintOf(building: Building): Footprint {
  return {
    position: building.position,
    width: building.dimensions.width,
    depth: building.dimensions.depth,
  };
}

function footprintOfRoad(road: Road): Footprint {
  return {
    position: road.position,
    width: road.axis === "x" ? road.length : road.width,
    depth: road.axis === "z" ? road.length : road.width,
  };
}

function overlaps(a: Footprint, b: Footprint, clearance: number): boolean {
  return Math.abs(a.position.x - b.position.x) < (a.width + b.width) / 2 + clearance
    && Math.abs(a.position.z - b.position.z) < (a.depth + b.depth) / 2 + clearance;
}

function withinDistrict(building: Building, district: CityDistrict): boolean {
  const halfWidth = district.bounds.width / 2;
  const halfDepth = district.bounds.depth / 2;
  return Math.abs(building.position.x - district.center.x) + building.dimensions.width / 2 <= halfWidth
    && Math.abs(building.position.z - district.center.z) + building.dimensions.depth / 2 <= halfDepth;
}

function validateConfig(config: CityConfig, landmarks: readonly Building[]): void {
  if (!Number.isSafeInteger(config.seed)) throw new Error("City seed must be a safe integer.");
  if (!isPositive(config.ground.width) || !isPositive(config.ground.depth)) throw new Error("City ground dimensions must be positive.");
  if (!config.lightingPresets[config.activeLightingPreset]) throw new Error("Active lighting preset is missing.");

  const districtIds = new Set<string>();
  for (const district of config.districts) {
    if (districtIds.has(district.id)) throw new Error(`Duplicate district ID: ${district.id}`);
    districtIds.add(district.id);
    if (!isPositive(district.bounds.width) || !isPositive(district.bounds.depth)) throw new Error(`Invalid district bounds: ${district.id}`);
    if (!Number.isInteger(district.proceduralBuildingCount) || district.proceduralBuildingCount < 0) {
      throw new Error(`Invalid building count: ${district.id}`);
    }
  }

  const roadIds = new Set<string>();
  for (const road of config.roads) {
    if (roadIds.has(road.id)) throw new Error(`Duplicate road ID: ${road.id}`);
    roadIds.add(road.id);
    if (!isPositive(road.length) || !isPositive(road.width)) throw new Error(`Invalid road dimensions: ${road.id}`);
  }

  for (const landmark of landmarks) {
    if (!isPositive(landmark.dimensions.width) || !isPositive(landmark.dimensions.height) || !isPositive(landmark.dimensions.depth)) {
      throw new Error(`Invalid landmark dimensions: ${landmark.id}`);
    }
    const district = config.districts.find((candidate) => candidate.id === landmark.districtId);
    if (!district || !withinDistrict(landmark, district)) throw new Error(`Landmark outside its district: ${landmark.id}`);
    if (config.roads.some((road) => overlaps(footprintOf(landmark), footprintOfRoad(road), ROAD_CLEARANCE))) {
      throw new Error(`Landmark overlaps a road: ${landmark.id}`);
    }
    if (landmarks.some((other) => other.id !== landmark.id && overlaps(footprintOf(landmark), footprintOf(other), BUILDING_CLEARANCE))) {
      throw new Error(`Landmark overlaps another landmark: ${landmark.id}`);
    }
  }
}

function makeCandidate(
  district: CityDistrict,
  index: number,
  random: () => number,
): Building {
  const dimensions: BuildingDimensions = {
    width: round(1.5 + random() * 1.4),
    height: round(2.5 + random() * 6.5),
    depth: round(1.5 + random() * 1.4),
  };
  const xRange = district.bounds.width / 2 - dimensions.width / 2 - 0.35;
  const zRange = district.bounds.depth / 2 - dimensions.depth / 2 - 0.35;

  return {
    id: `generated-${district.id}-${String(index + 1).padStart(2, "0")}`,
    districtId: district.id,
    kind: "procedural",
    position: {
      x: round(district.center.x + (random() * 2 - 1) * xRange),
      y: district.center.y,
      z: round(district.center.z + (random() * 2 - 1) * zRange),
    },
    dimensions,
  };
}

export function generateCityLayout(config: CityConfig = cityConfig): CityLayout {
  const landmarks: Building[] = landmarkIds.map((id) => {
    const definition = buildingRegistry[id];
    return {
      id,
      districtId: definition.districtId,
      kind: "landmark",
      position: definition.position,
      dimensions: definition.dimensions,
    };
  });

  validateConfig(config, landmarks);
  const buildings = [...landmarks];
  const roadFootprints = config.roads.map(footprintOfRoad);

  for (const district of config.districts) {
    const random = seededRandom(config.seed, district.id);
    for (let index = 0; index < district.proceduralBuildingCount; index += 1) {
      let placed = false;
      for (let attempt = 0; attempt < PLACEMENT_ATTEMPTS; attempt += 1) {
        const candidate = makeCandidate(district, index, random);
        const footprint = footprintOf(candidate);
        if (!withinDistrict(candidate, district)) continue;
        if (buildings.some((building) => overlaps(footprint, footprintOf(building), BUILDING_CLEARANCE))) continue;
        if (roadFootprints.some((road) => overlaps(footprint, road, ROAD_CLEARANCE))) continue;
        buildings.push(candidate);
        placed = true;
        break;
      }
      if (!placed) throw new Error(`Could not place building ${index + 1} in district ${district.id}.`);
    }
  }

  return {
    seed: config.seed,
    districts: config.districts,
    roads: config.roads,
    buildings,
  };
}

/** Generated once, outside React render, so scene rerenders never reshuffle the city. */
export const cityLayout = generateCityLayout();
