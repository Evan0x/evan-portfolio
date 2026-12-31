import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";

import { buildingRegistry, type LandmarkId } from "@/config/city/buildingRegistry";
import type { AssetReference } from "@/config/city/types";

import { AIResearchLab, CentralHQ, EngineeringTower, InnovationHub, NetworkTower } from "./Landmarks";

const proceduralLandmarks: Record<LandmarkId, () => React.JSX.Element> = {
  "central-hq": CentralHQ,
  "engineering-tower": EngineeringTower,
  "ai-research-lab": AIResearchLab,
  "innovation-hub": InnovationHub,
  "network-tower": NetworkTower,
};

function ExternalLandmarkModel({
  asset,
  position,
}: {
  asset: AssetReference;
  position: readonly [number, number, number];
}) {
  const { scene } = useGLTF(asset.uri);
  const clone = useMemo(() => scene.clone(true), [scene]);

  return (
    <group position={position}>
      {/* Keep the cached GLTF source alive; the loader owns its resources. */}
      <primitive object={clone} dispose={null} />
    </group>
  );
}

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
        ? <ExternalLandmarkModel asset={modelAsset} position={position} />
        : <group position={position}><Model /></group>}
    </group>
  );
}
