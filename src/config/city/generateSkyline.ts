import { buildingRegistry, type LandmarkId } from "./buildingRegistry";
import { cityConfig } from "./cityConfig";
import { cityLayout } from "./generateCityLayout";
import { seededRandom } from "./random";
import type { Building, BuildingSilhouette, CityLayout, SkylineInstance, SkylineLayer, SkylinePlan, SkylineProfile } from "./types";

type MutableBatches = Record<SkylineLayer, SkylineInstance[]>;
type Tier = { bottom: number; height: number; width: number; depth: number };

const silhouetteTiers: Record<BuildingSilhouette, readonly [number, number, number][]> = {
  slab: [[0.16, 1, 1], [0.74, 0.92, 0.88], [0.1, 0.98, 0.94]],
  setback: [[0.2, 1, 1], [0.5, 0.82, 0.84], [0.3, 0.62, 0.68]],
  stepped: [[0.24, 1, 1], [0.34, 0.88, 0.9], [0.29, 0.72, 0.74], [0.13, 0.56, 0.6]],
  spire: [[0.18, 1, 1], [0.66, 0.72, 0.76], [0.16, 0.45, 0.5]],
};

function round(value: number): number {
  return Math.round(value * 1000) / 1000;
}

function box(x: number, y: number, z: number, width: number, height: number, depth: number, color?: string): SkylineInstance {
  return {
    position: { x: round(x), y: round(y), z: round(z) },
    scale: { x: round(width), y: round(height), z: round(depth) },
    ...(color ? { color } : {}),
  };
}

function isLandmarkId(id: string): id is LandmarkId {
  return Object.prototype.hasOwnProperty.call(buildingRegistry, id);
}

function chooseSilhouette(building: Building, random: () => number): BuildingSilhouette {
  if (building.kind === "landmark" && isLandmarkId(building.id)) return buildingRegistry[building.id].silhouette;
  const choice = random();
  if (building.dimensions.height > 11) return choice < 0.3 ? "spire" : choice < 0.65 ? "setback" : "stepped";
  return choice < 0.34 ? "slab" : choice < 0.67 ? "stepped" : "setback";
}

function makeTiers(building: Building, silhouette: BuildingSilhouette): Tier[] {
  const { width, height, depth } = building.dimensions;
  let bottom = building.position.y;
  return silhouetteTiers[silhouette].map(([fraction, widthRatio, depthRatio], index, parts) => {
    const sectionHeight = index === parts.length - 1 ? building.position.y + height - bottom : round(height * fraction);
    const tier = { bottom, height: sectionHeight, width: round(width * widthRatio), depth: round(depth * depthRatio) };
    bottom += sectionHeight;
    return tier;
  });
}

function windowLayer(random: () => number): SkylineLayer {
  const tone = random();
  return tone < 0.55 ? "window-cyan" : tone < 0.82 ? "window-amber" : "window-violet";
}

function addWindows(
  batches: MutableBatches,
  building: Building,
  tier: Tier,
  random: () => number,
): void {
  const rows = Math.floor((tier.height - 0.45) / 0.86);
  if (rows < 2) return;
  const litChance = building.kind === "landmark" ? 0.48 : 0.33;
  const centerX = building.position.x;
  const centerZ = building.position.z;

  for (const face of ["front", "back", "left", "right"] as const) {
    const faceWidth = face === "front" || face === "back" ? tier.width : tier.depth;
    const columns = Math.max(1, Math.floor((faceWidth - 0.25) / 0.66));
    const windowWidth = Math.min(0.28, faceWidth / (columns * 2.8));
    for (let row = 0; row < rows; row += 1) {
      if (row % 8 === 7) continue; // a dark mechanical floor gives the facade rhythm
      const y = tier.bottom + ((row + 1) / (rows + 1)) * tier.height;
      for (let column = 0; column < columns; column += 1) {
        if (random() > litChance) continue;
        const offset = ((column + 1) / (columns + 1) - 0.5) * faceWidth;
        const layer = windowLayer(random);
        if (face === "front" || face === "back") {
          const z = centerZ + (face === "front" ? 1 : -1) * (tier.depth / 2 + 0.035);
          batches[layer].push(box(centerX + offset, y, z, windowWidth, 0.27, 0.035));
        } else {
          const x = centerX + (face === "right" ? 1 : -1) * (tier.width / 2 + 0.035);
          batches[layer].push(box(x, y, centerZ + offset, 0.035, 0.27, windowWidth));
        }
      }
    }
  }
}

function addBuilding(
  batches: MutableBatches,
  profiles: SkylineProfile[],
  building: Building,
  districtColor: string,
  seed: number,
): void {
  const random = seededRandom(seed, building.id);
  const silhouette = chooseSilhouette(building, random);
  const tiers = makeTiers(building, silhouette);
  const isLandmark = building.kind === "landmark";
  const baseColor = isLandmark ? "#284b70" : districtColor;
  profiles.push({ buildingId: building.id, silhouette, sectionCount: tiers.length });

  for (const [index, tier] of tiers.entries()) {
    const centerY = tier.bottom + tier.height / 2;
    batches.shell.push(box(building.position.x, centerY, building.position.z, tier.width, tier.height, tier.depth, baseColor));

    // Recessed shaft sections sit inside a full-width podium; fine edge ribs and
    // projecting belt courses make the repeated facade sections legible.
    if (index > 0) {
      batches.facade.push(box(building.position.x, tier.bottom + 0.065, building.position.z, tier.width * 1.025, 0.13, tier.depth * 1.025));
    }
    if (tier.height > 2) {
      for (const xSide of [-1, 1]) {
        for (const zSide of [-1, 1]) {
          batches.facade.push(box(
            building.position.x + xSide * (tier.width / 2 + 0.028), centerY,
            building.position.z + zSide * (tier.depth / 2 + 0.028), 0.075, tier.height, 0.075,
          ));
        }
      }
      addWindows(batches, building, tier, random);
    }
  }

  const top = building.position.y + building.dimensions.height;
  const crown = tiers[tiers.length - 1];
  const equipmentCount = isLandmark ? 2 : 1 + Number(random() > 0.65);
  for (let index = 0; index < equipmentCount; index += 1) {
    const width = Math.min(crown.width * 0.3, 0.5);
    const depth = Math.min(crown.depth * 0.3, 0.5);
    const offsetX = (random() - 0.5) * crown.width * 0.45;
    const offsetZ = (random() - 0.5) * crown.depth * 0.45;
    batches.roof.push(box(building.position.x + offsetX, top + 0.18, building.position.z + offsetZ, width, 0.36, depth));
  }

  const accentLayer: SkylineLayer = random() < 0.5 ? "accent-cyan" : "accent-violet";
  if (isLandmark || random() < 0.28) {
    const shaft = tiers[Math.min(1, tiers.length - 1)];
    batches[accentLayer].push(box(
      building.position.x + shaft.width / 2 + 0.055,
      shaft.bottom + shaft.height / 2,
      building.position.z + shaft.depth / 2 + 0.055,
      0.075, shaft.height, 0.075,
    ));
    if (isLandmark) {
      batches[accentLayer].push(box(building.position.x, top + 0.03, building.position.z + crown.depth / 2 + 0.05, crown.width, 0.07, 0.08));
    }
  }

  if (silhouette === "spire" || (isLandmark && random() > 0.6)) {
    const antennaHeight = isLandmark ? 3.2 : 1.4 + random() * 1.4;
    batches.antenna.push(box(building.position.x, top + antennaHeight / 2, building.position.z, 0.07, antennaHeight, 0.07));
    batches[accentLayer].push(box(building.position.x, top + antennaHeight, building.position.z, 0.16, 0.16, 0.16));
  }
}

export function generateSkylinePlan(layout: CityLayout = cityLayout, seed: number = cityConfig.seed): SkylinePlan {
  const batches: MutableBatches = {
    road: [], shell: [], facade: [], roof: [], antenna: [],
    "window-cyan": [], "window-violet": [], "window-amber": [],
    "accent-cyan": [], "accent-violet": [],
  };
  const profiles: SkylineProfile[] = [];
  const districtColors = new Map(layout.districts.map((district) => [district.id, district.buildingColor]));

  for (const building of layout.buildings) {
    if (building.kind === "landmark") continue;
    addBuilding(batches, profiles, building, districtColors.get(building.districtId) ?? "#213b58", seed);
  }

  for (const road of layout.roads) {
    batches.road.push(box(
      road.position.x,
      road.position.y - 0.02,
      road.position.z,
      road.axis === "x" ? road.length : road.width,
      0.04,
      road.axis === "z" ? road.length : road.width,
    ));
  }

  return { profiles, batches };
}

/** Stable static instance data; no seeded work runs during React rendering. */
export const skylinePlan = generateSkylinePlan();
