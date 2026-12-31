"use client";

import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import { Color, Object3D, type InstancedMesh } from "three";

import type { SkylineInstance, SkylineLayer } from "@/config/city/types";

const layerColors: Record<SkylineLayer, string> = {
  shell: "#ffffff",
  facade: "#0d2034",
  roof: "#26374b",
  antenna: "#6c87a7",
  "window-cyan": "#68e8ed",
  "window-violet": "#a275f7",
  "window-amber": "#ffc994",
  "accent-cyan": "#42cbd9",
  "accent-violet": "#9365dd",
};

function LayerMaterial({ layer }: { layer: SkylineLayer }) {
  if (layer === "shell") {
    return <meshStandardMaterial color={layerColors.shell} metalness={0.38} roughness={0.5} />;
  }
  if (layer.startsWith("window-") || layer.startsWith("accent-")) {
    return (
      <meshStandardMaterial
        color="#273447"
        emissive={layerColors[layer]}
        emissiveIntensity={layer.startsWith("window-") ? 1.45 : 1.65}
        metalness={0.05}
        roughness={0.42}
      />
    );
  }
  return <meshStandardMaterial color={layerColors[layer]} metalness={0.22} roughness={0.72} />;
}

export function InstancedLayer({ layer, instances }: { layer: SkylineLayer; instances: readonly SkylineInstance[] }) {
  const meshRef = useRef<InstancedMesh>(null);
  const invalidate = useThree((state) => state.invalidate);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const transform = new Object3D();
    const colors = new Map<string, Color>();

    instances.forEach((instance, index) => {
      transform.position.set(instance.position.x, instance.position.y, instance.position.z);
      transform.scale.set(instance.scale.x, instance.scale.y, instance.scale.z);
      transform.updateMatrix();
      mesh.setMatrixAt(index, transform.matrix);
      if (instance.color) {
        let color = colors.get(instance.color);
        if (!color) {
          color = new Color(instance.color);
          colors.set(instance.color, color);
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
    <instancedMesh ref={meshRef} name={layer} args={[undefined, undefined, instances.length]}>
      {layer === "antenna" ? <cylinderGeometry args={[0.5, 0.5, 1, 6]} /> : <boxGeometry args={[1, 1, 1]} />}
      <LayerMaterial layer={layer} />
    </instancedMesh>
  );
}
