import { buildingRegistry, type LandmarkId } from "@/config/city/buildingRegistry";
import type { AssetReference } from "@/config/city/types";
import { AssetFallback } from "@/three/assets/AssetFallback";
import { ModelAsset } from "@/three/assets/ModelAsset";

import { AIResearchLab, CentralHQ, EngineeringTower, InnovationHub, NetworkTower } from "./Landmarks";

const proceduralLandmarks: Record<LandmarkId, () => React.JSX.Element> = {
  "central-hq": CentralHQ,
  "engineering-tower": EngineeringTower,
  "ai-research-lab": AIResearchLab,
  "innovation-hub": InnovationHub,
  "network-tower": NetworkTower,
};

export function LandmarkGeometry({ id }: { id: LandmarkId }) {
  const definition = buildingRegistry[id];
  const position = [definition.position.x, definition.position.y, definition.position.z] as const;
  const Model = proceduralLandmarks[id];
  const modelAsset = "modelAsset" in definition
    ? definition.modelAsset as AssetReference | undefined
    : undefined;

  return (
    <group name={`landmark-${id}`}>
      {modelAsset?.kind === "model"
        ? <ModelAsset
            asset={modelAsset}
            position={position}
            dimensions={definition.dimensions}
            fallback={<group position={position}><AssetFallback dimensions={definition.dimensions} /></group>}
          />
        : <group position={position}><Model /></group>}
    </group>
  );
}
