"use client";

import { useEffect } from "react";

import { landmarkIds } from "@/config/city/buildingRegistry";
import { preloadCityAssets } from "@/three/assets/preloadCityAssets";

import { LandmarkGeometry } from "./LandmarkGeometry";

export function LandmarkDistrict() {
  useEffect(() => preloadCityAssets(), []);

  return (
    <group name="landmarks">
      {landmarkIds.map((id) => <LandmarkGeometry key={id} id={id} />)}
    </group>
  );
}
