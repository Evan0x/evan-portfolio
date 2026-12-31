import { cityLayout } from "@/config/city/generateCityLayout";
import type { Building, CityDistrict, Road } from "@/config/city/types";

import { GroundPlane } from "../GroundPlane";

const districtColors = new Map(cityLayout.districts.map((district: CityDistrict) => [district.id, district.buildingColor]));

function RoadGeometry({ road }: { road: Road }) {
  const width = road.axis === "x" ? road.length : road.width;
  const depth = road.axis === "z" ? road.length : road.width;

  return (
    <mesh position={[road.position.x, road.position.y - 0.02, road.position.z]}>
      <boxGeometry args={[width, 0.04, depth]} />
      <meshStandardMaterial color="#111b2a" roughness={1} />
    </mesh>
  );
}

function BuildingGeometry({ building }: { building: Building }) {
  const { width, height, depth } = building.dimensions;
  const color = building.kind === "landmark"
    ? "#3987ff"
    : (districtColors.get(building.districtId) ?? "#243c5b");

  return (
    <mesh position={[building.position.x, building.position.y + height / 2, building.position.z]}>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color={color} metalness={0.28} roughness={0.55} />
    </mesh>
  );
}

export function CityGeometry() {
  return (
    <group name="city-layout">
      <GroundPlane />
      <group name="roads">
        {cityLayout.roads.map((road) => <RoadGeometry key={road.id} road={road} />)}
      </group>
      <group name="buildings">
        {cityLayout.buildings.map((building) => <BuildingGeometry key={building.id} building={building} />)}
      </group>
    </group>
  );
}
