"use client";

import type { BuildingDimensions } from "@/config/city/types";

export function AssetFallback({ dimensions }: { readonly dimensions: BuildingDimensions }) {
  return (
    <mesh position={[0, dimensions.height / 2, 0]} castShadow={false} receiveShadow={false}>
      <boxGeometry args={[dimensions.width * 0.84, dimensions.height * 0.94, dimensions.depth * 0.84]} />
      <meshStandardMaterial color="#101b2b" emissive="#176cff" emissiveIntensity={0.18} metalness={0.65} roughness={0.42} />
    </mesh>
  );
}
