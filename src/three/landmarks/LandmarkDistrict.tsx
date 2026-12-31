import { landmarkIds } from "@/config/city/buildingRegistry";

import { LandmarkGeometry } from "./LandmarkGeometry";

export function LandmarkDistrict() {
  return (
    <group name="landmarks">
      {landmarkIds.map((id) => <LandmarkGeometry key={id} id={id} />)}
    </group>
  );
}
