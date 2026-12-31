"use client";

import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import { Color, Object3D, type InstancedMesh } from "three";

import { streetPlan } from "@/config/city/generateStreetPlan";
import type { SkylineInstance, StreetLayer } from "@/config/city/types";

const layers: readonly StreetLayer[] = [
  "asphalt", "sidewalk", "curb", "lane-marking", "crosswalk",
  "streetlight-pole", "streetlight-head", "signal-pole", "signal-red", "signal-amber", "signal-green",
  "billboard-frame", "billboard-panel", "street-prop", "walkway-deck", "walkway-rail", "walkway-support",
];

const colors: Record<StreetLayer, string> = {
  asphalt: "#111a28",
  sidewalk: "#1b293b",
  curb: "#3d536a",
  "lane-marking": "#4ecad6",
  crosswalk: "#a2f5f5",
  "streetlight-pole": "#617a91",
  "streetlight-head": "#6cf0f2",
  "signal-pole": "#40556b",
  "signal-red": "#ff4668",
  "signal-amber": "#ffbd5b",
  "signal-green": "#65f0c2",
  "billboard-frame": "#9658db",
  "billboard-panel": "#43c7de",
  "street-prop": "#71869b",
  "walkway-deck": "#1d2c3d",
  "walkway-rail": "#46cddd",
  "walkway-support": "#526a83",
};

function StreetMaterial({ layer }: { readonly layer: StreetLayer }) {
  if (layer === "asphalt") {
    return <meshStandardMaterial color={colors[layer]} metalness={0.58} roughness={0.24} />;
  }
  if (["lane-marking", "crosswalk", "streetlight-head", "signal-red", "signal-amber", "signal-green", "billboard-panel"].includes(layer)) {
    const intensity = layer === "crosswalk" ? 0.65 : layer === "lane-marking" ? 1.1 : layer === "billboard-panel" ? 1.8 : 1.35;
    return (
      <meshStandardMaterial
        color="#1b2534"
        emissive={colors[layer]}
        emissiveIntensity={intensity}
        metalness={0.08}
        roughness={0.4}
      />
    );
  }
  return <meshStandardMaterial color={colors[layer]} metalness={0.62} roughness={layer === "sidewalk" ? 0.72 : 0.4} />;
}

function StreetBatch({ layer, instances }: { readonly layer: StreetLayer; readonly instances: readonly SkylineInstance[] }) {
  const meshRef = useRef<InstancedMesh>(null);
  const invalidate = useThree((state) => state.invalidate);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const transform = new Object3D();
    const colorCache = new Map<string, Color>();
    instances.forEach((instance, index) => {
      transform.position.set(instance.position.x, instance.position.y, instance.position.z);
      transform.scale.set(instance.scale.x, instance.scale.y, instance.scale.z);
      transform.updateMatrix();
      mesh.setMatrixAt(index, transform.matrix);
      if (instance.color) {
        let color = colorCache.get(instance.color);
        if (!color) {
          color = new Color(instance.color);
          colorCache.set(instance.color, color);
        }
        mesh.setColorAt(index, color);
      }
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    invalidate();
  }, [instances, invalidate]);

  if (instances.length === 0) return null;
  return (
    <instancedMesh ref={meshRef} name={`street-${layer}`} args={[undefined, undefined, instances.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <StreetMaterial layer={layer} />
    </instancedMesh>
  );
}

export function StreetEnvironment() {
  return (
    <group name="urban-infrastructure">
      {layers.map((layer) => <StreetBatch key={layer} layer={layer} instances={streetPlan.batches[layer]} />)}
    </group>
  );
}
