import { skylinePlan } from "@/config/city/generateSkyline";
import type { SkylineLayer } from "@/config/city/types";

import { GroundPlane } from "../GroundPlane";
import { LandmarkDistrict } from "../landmarks/LandmarkDistrict";
import { InstancedLayer } from "./InstancedLayer";
import { StreetEnvironment } from "./StreetEnvironment";

const layers: readonly SkylineLayer[] = [
  "shell", "facade", "roof", "antenna",
  "window-cyan", "window-violet", "window-amber", "accent-cyan", "accent-violet",
];

export function CityGeometry() {
  return (
    <group name="city-layout">
      <GroundPlane />
      {layers.map((layer) => (
        <InstancedLayer key={layer} layer={layer} instances={skylinePlan.batches[layer]} />
      ))}
      <StreetEnvironment />
      <LandmarkDistrict />
    </group>
  );
}
