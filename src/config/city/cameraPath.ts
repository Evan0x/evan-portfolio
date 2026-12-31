import type { Building, WorldCoordinates } from "./types";

export type CameraPosition = readonly [number, number, number];

const CAMERA_CLEARANCE = 1.5;
const ROOFTOP_CLEARANCE = 6;
const TRANSIT_CLEARANCE = 10;

/** Conservative point test against building footprints, rooftop equipment, and the camera body. */
export function isCameraPositionClear(
  position: WorldCoordinates,
  buildings: readonly Building[],
): boolean {
  return buildings.every((building) => {
    const halfWidth = building.dimensions.width / 2 + CAMERA_CLEARANCE;
    const halfDepth = building.dimensions.depth / 2 + CAMERA_CLEARANCE;
    const insideFootprint = Math.abs(position.x - building.position.x) <= halfWidth
      && Math.abs(position.z - building.position.z) <= halfDepth;
    const belowRoof = position.y <= building.position.y + building.dimensions.height + ROOFTOP_CLEARANCE;
    const aboveStreet = position.y >= building.position.y - CAMERA_CLEARANCE;
    return !(insideFootprint && belowRoof && aboveStreet);
  });
}

/**
 * Makes a three-leg camera route: lift, cruise above every roof, then descend.
 * Safe endpoints plus the shared roof-clear transit plane keep camera position
 * out of building volumes, including when a previous transition is interrupted.
 */
export function createSafeCameraWaypoints(
  start: CameraPosition,
  destination: CameraPosition,
  buildings: readonly Building[],
): readonly [CameraPosition, CameraPosition, CameraPosition] {
  const startPoint = { x: start[0], y: start[1], z: start[2] };
  const destinationPoint = { x: destination[0], y: destination[1], z: destination[2] };
  if (!isCameraPositionClear(startPoint, buildings)) {
    throw new Error("Camera transition started inside a building clearance volume.");
  }
  if (!isCameraPositionClear(destinationPoint, buildings)) {
    throw new Error("Camera destination intersects a building clearance volume.");
  }

  const highestRoof = buildings.reduce(
    (highest, building) => Math.max(highest, building.position.y + building.dimensions.height + ROOFTOP_CLEARANCE),
    0,
  );
  const transitY = Math.max(start[1], destination[1], highestRoof + TRANSIT_CLEARANCE);
  const lifted: CameraPosition = [start[0], transitY, start[2]];
  const cruise: CameraPosition = [destination[0], transitY, destination[2]];
  return [lifted, cruise, destination];
}

export function coordinatesToCameraPosition(position: WorldCoordinates): CameraPosition {
  return [position.x, position.y, position.z];
}
