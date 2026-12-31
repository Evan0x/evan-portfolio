import { CityGeometry } from "./city/CityGeometry";
import { LightingRig } from "./LightingRig";

/** Configured layout rendered as temporary primitives; no interaction handlers. */
export function Scene() {
  return (
    <>
      <LightingRig />
      <CityGeometry />
    </>
  );
}
