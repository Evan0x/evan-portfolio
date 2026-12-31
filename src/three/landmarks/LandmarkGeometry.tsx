import { buildingRegistry, type LandmarkId } from "@/config/city/buildingRegistry";
import type { AssetReference } from "@/config/city/types";
import { AssetFallback } from "@/three/assets/AssetFallback";
import { ModelAsset } from "@/three/assets/ModelAsset";

import { AIResearchLab, CentralHQ, EngineeringTower, InnovationHub, NetworkTower } from "./Landmarks";
import { LandmarkHighlight, LandmarkInteractionTarget } from "./LandmarkInteraction";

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
    <group name={`landmark-${id}`} position={position}>
      {modelAsset?.kind === "model"
        ? <ModelAsset
            asset={modelAsset}
            position={[0, 0, 0]}
            dimensions={definition.dimensions}
            fallback={<AssetFallback dimensions={definition.dimensions} />}
          />
        : <Model />}
      <LandmarkHighlight id={id} />
      <LandmarkInteractionTarget id={id} />
    </group>
  );
}
