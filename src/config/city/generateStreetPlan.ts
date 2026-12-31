import { cityLayout } from "./generateCityLayout";
import type { Road, SkylineInstance, StreetLayer, StreetPlan, WorldCoordinates } from "./types";

type MutableBatches = Record<StreetLayer, SkylineInstance[]>;
type Crossing = { position: WorldCoordinates; other: Road };

function makeBatches(): MutableBatches {
  return {
    asphalt: [], sidewalk: [], curb: [], "lane-marking": [], crosswalk: [],
    "streetlight-pole": [], "streetlight-head": [], "signal-pole": [],
    "signal-red": [], "signal-amber": [], "signal-green": [],
    "billboard-frame": [], "billboard-panel": [], "street-prop": [],
    "walkway-deck": [], "walkway-rail": [], "walkway-support": [],
  };
}

function add(
  batches: MutableBatches,
  layer: StreetLayer,
  x: number,
  y: number,
  z: number,
  width: number,
  height: number,
  depth: number,
): void {
  batches[layer].push({
    position: { x, y, z },
    scale: { x: width, y: height, z: depth },
  });
}

function addSegments(
  batches: MutableBatches,
  road: Road,
  crossings: readonly Crossing[],
  layer: StreetLayer,
  y: number,
  height: number,
  lateralOffset: number,
  lateralSize: number,
  gapPadding = 0,
): void {
  const half = road.length / 2;
  const gaps = crossings
    .map((crossing) => {
      const along = road.axis === "x" ? crossing.position.x - road.position.x : crossing.position.z - road.position.z;
      const halfGap = crossing.other.width / 2 + gapPadding;
      return [along - halfGap, along + halfGap] as const;
    })
    .sort((a, b) => a[0] - b[0]);
  const intervals: [number, number][] = [];
  let cursor = -half;
  for (const [start, end] of gaps) {
    if (start > cursor) intervals.push([cursor, start]);
    cursor = Math.max(cursor, end);
  }
  if (cursor < half) intervals.push([cursor, half]);

  for (const [start, end] of intervals) {
    const length = end - start;
    if (length <= 0.2) continue;
    const along = (start + end) / 2;
    const x = road.position.x + (road.axis === "x" ? along : lateralOffset);
    const z = road.position.z + (road.axis === "z" ? along : lateralOffset);
    const width = road.axis === "x" ? length : lateralSize;
    const depth = road.axis === "z" ? length : lateralSize;
    add(batches, layer, x, y, z, width, height, depth);
  }
}

function crossingMap(roads: readonly Road[]): Map<string, Crossing[]> {
  const map = new Map(roads.map((road) => [road.id, [] as Crossing[]]));
  for (const first of roads) {
    for (const second of roads) {
      if (first.axis === second.axis) continue;
      const position = first.axis === "x"
        ? { x: second.position.x, y: Math.max(first.position.y, second.position.y) + 0.025, z: first.position.z }
        : { x: first.position.x, y: Math.max(first.position.y, second.position.y) + 0.025, z: second.position.z };
      map.get(first.id)?.push({ position, other: second });
    }
  }
  return map;
}

function addRoadSurface(batches: MutableBatches, road: Road, crossings: readonly Crossing[]): void {
  const half = road.length / 2;
  const gaps = crossings.map(({ position, other }) => {
    const along = road.axis === "x" ? position.x - road.position.x : position.z - road.position.z;
    return [along - other.width / 2, along + other.width / 2] as const;
  }).sort((a, b) => a[0] - b[0]);
  let cursor = -half;
  for (const [start, end] of gaps) {
    if (start > cursor) {
      const length = start - cursor;
      add(batches, "asphalt", road.position.x + (road.axis === "x" ? (cursor + start) / 2 : 0), road.position.y - 0.02, road.position.z + (road.axis === "z" ? (cursor + start) / 2 : 0), road.axis === "x" ? length : road.width, 0.04, road.axis === "z" ? length : road.width);
    }
    cursor = Math.max(cursor, end);
  }
  if (cursor < half) {
    const length = half - cursor;
    add(batches, "asphalt", road.position.x + (road.axis === "x" ? (cursor + half) / 2 : 0), road.position.y - 0.02, road.position.z + (road.axis === "z" ? (cursor + half) / 2 : 0), road.axis === "x" ? length : road.width, 0.04, road.axis === "z" ? length : road.width);
  }

  for (const crossing of road.axis === "x" ? crossings : []) {
    const other = crossing.other;
    add(batches, "asphalt", crossing.position.x, road.position.y - 0.02, crossing.position.z,
      road.axis === "x" ? road.width : other.width, 0.04,
      road.axis === "z" ? road.width : other.width);
  }
}

function addRoadMarkings(batches: MutableBatches, road: Road, crossings: readonly Crossing[]): void {
  const half = road.length / 2;
  for (let along = -half + 2.2; along < half - 1; along += 3.8) {
    if (crossings.some(({ position, other }) => {
      const crossingAlong = road.axis === "x" ? position.x - road.position.x : position.z - road.position.z;
      return Math.abs(along - crossingAlong) < other.width / 2 + 1.1;
    })) continue;
    add(batches, "lane-marking", road.position.x + (road.axis === "x" ? along : 0), road.position.y + 0.012, road.position.z + (road.axis === "z" ? along : 0), road.axis === "x" ? 1.15 : 0.095, 0.025, road.axis === "z" ? 1.15 : 0.095);
  }

  for (const { position, other } of crossings) {
    for (const side of [-1, 1]) {
      for (let stripe = -2; stripe <= 2; stripe += 1) {
        const approach = (other.width / 2 + 0.38) * side;
        const offset = stripe * 0.42;
        const alongRoad = road.axis === "x" ? position.x + approach : position.z + approach;
        const across = road.axis === "x" ? position.z + offset : position.x + offset;
        add(batches, "crosswalk", road.axis === "x" ? alongRoad : across, road.position.y + 0.018, road.axis === "z" ? alongRoad : across,
          road.axis === "x" ? 0.13 : road.width - 0.25, 0.025,
          road.axis === "z" ? 0.13 : road.width - 0.25);
      }
    }
  }
}

function addRoadsideDetails(batches: MutableBatches, road: Road, crossings: readonly Crossing[]): void {
  const sidewalkOffset = road.width / 2 + road.sidewalkWidth / 2;
  const sidewalkY = road.position.y + 0.09;
  const curbOffset = road.width / 2 + 0.06;
  for (const side of [-1, 1]) {
    const lateral = side * sidewalkOffset;
    addSegments(batches, road, crossings, "sidewalk", sidewalkY, 0.14, lateral, road.sidewalkWidth, 0.08);
    addSegments(batches, road, crossings, "curb", road.position.y + 0.07, 0.14, side * curbOffset, 0.12, 0.08);

    const streetlightOffset = side * sidewalkOffset;
    for (let along = -road.length / 2 + 4; along <= road.length / 2 - 4; along += 8) {
      if (crossings.some(({ position, other }) => {
        const point = road.axis === "x" ? position.x - road.position.x : position.z - road.position.z;
        return Math.abs(along - point) < other.width / 2 + 2.2;
      })) continue;
      const x = road.position.x + (road.axis === "x" ? along : streetlightOffset);
      const z = road.position.z + (road.axis === "z" ? along : streetlightOffset);
      add(batches, "streetlight-pole", x, 1.65, z, 0.11, 3.3, 0.11);
      add(batches, "streetlight-head", x - (road.axis === "z" ? side * 0.42 : 0), 3.25, z - (road.axis === "x" ? side * 0.42 : 0), road.axis === "z" ? 0.85 : 0.16, 0.12, road.axis === "x" ? 0.85 : 0.16);
    }

    // Low seated modules provide repeated street furniture without unique React nodes.
    for (const along of [-18, 18]) {
      const x = road.position.x + (road.axis === "x" ? along : streetlightOffset);
      const z = road.position.z + (road.axis === "z" ? along : streetlightOffset);
      add(batches, "street-prop", x, 0.48, z, road.axis === "x" ? 0.75 : 0.34, 0.16, road.axis === "z" ? 0.75 : 0.34);
      add(batches, "street-prop", x, 0.75, z - (road.axis === "x" ? side * 0.31 : 0), road.axis === "x" ? 0.75 : 0.08, 0.52, road.axis === "z" ? 0.08 : 0.75);
    }

    for (const along of [-20, 20]) {
      if (crossings.some(({ position, other }) => {
        const point = road.axis === "x" ? position.x - road.position.x : position.z - road.position.z;
        return Math.abs(along - point) < other.width / 2 + 1;
      })) continue;
      const x = road.position.x + (road.axis === "x" ? along : side * (road.width / 2 + road.sidewalkWidth * 0.72));
      const z = road.position.z + (road.axis === "z" ? along : side * (road.width / 2 + road.sidewalkWidth * 0.72));
      add(batches, "billboard-frame", x, 2.35, z, road.axis === "z" ? 0.12 : 2.1, 2.9, road.axis === "x" ? 0.12 : 2.1);
      add(batches, "billboard-panel", x, 3.45, z, road.axis === "z" ? 0.09 : 1.8, 1.1, road.axis === "x" ? 0.09 : 1.8);
    }
  }
}

function addSignals(batches: MutableBatches, crossings: readonly WorldCoordinates[]): void {
  for (const intersection of crossings) {
    for (const xSide of [-1, 1]) {
      for (const zSide of [-1, 1]) {
        const x = intersection.x + xSide * 1.9;
        const z = intersection.z + zSide * 1.9;
        add(batches, "signal-pole", x, 1.4, z, 0.12, 2.8, 0.12);
        add(batches, "signal-pole", x - xSide * 0.2, 2.6, z - zSide * 0.2, 0.42, 0.9, 0.28);
        add(batches, "signal-red", x - xSide * 0.2, 2.86, z - zSide * 0.2, 0.17, 0.17, 0.1);
        add(batches, "signal-amber", x - xSide * 0.2, 2.6, z - zSide * 0.2, 0.17, 0.17, 0.1);
        add(batches, "signal-green", x - xSide * 0.2, 2.34, z - zSide * 0.2, 0.17, 0.17, 0.1);
      }
    }
  }
}

function addElevatedWalkways(batches: MutableBatches, roads: readonly Road[]): void {
  for (const road of roads) {
    if (road.axis === "z") {
      const span = road.width + road.sidewalkWidth * 2 + 1.2;
      const y = 5.1;
      add(batches, "walkway-deck", road.position.x, y, 0, span, 0.28, 1.35);
      for (const side of [-1, 1]) {
        add(batches, "walkway-rail", road.position.x, y + 0.42, side * 0.61, span, 0.55, 0.09);
        add(batches, "walkway-support", road.position.x + side * (road.width / 2 + road.sidewalkWidth), y / 2, 0, 0.16, y, 0.16);
      }
    } else {
      const span = road.width + road.sidewalkWidth * 2 + 1.2;
      const y = 5.1;
      add(batches, "walkway-deck", 0, y, road.position.z, 1.35, 0.28, span);
      for (const side of [-1, 1]) {
        add(batches, "walkway-rail", side * 0.61, y + 0.42, road.position.z, 0.09, 0.55, span);
        add(batches, "walkway-support", 0, y / 2, road.position.z + side * (road.width / 2 + road.sidewalkWidth), 0.16, y, 0.16);
      }
    }
  }
}

export function generateStreetPlan(roads = cityLayout.roads): StreetPlan {
  const batches = makeBatches();
  const byRoad = crossingMap(roads);
  const intersections = roads.flatMap((road) => (byRoad.get(road.id) ?? [])
    .filter(() => road.axis === "x")
    .map(({ position }) => position));

  for (const road of roads) {
    const crossings = byRoad.get(road.id) ?? [];
    addRoadSurface(batches, road, crossings);
    addRoadMarkings(batches, road, crossings);
    addRoadsideDetails(batches, road, crossings);
  }
  addSignals(batches, intersections);
  addElevatedWalkways(batches, roads);
  return { intersections, batches };
}

export const streetPlan = generateStreetPlan();
