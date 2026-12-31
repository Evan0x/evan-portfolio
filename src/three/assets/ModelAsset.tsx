"use client";

import { Component, Suspense, useMemo, type ReactNode } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Vector3 } from "three";

import type { AssetReference, BuildingDimensions } from "@/config/city/types";

interface ModelAssetProps {
  readonly asset: AssetReference;
  readonly position: readonly [number, number, number];
  readonly dimensions: BuildingDimensions;
  readonly fallback: ReactNode;
}

function normalizeScale(size: Vector3, dimensions: BuildingDimensions): number {
  const xScale = dimensions.width / Math.max(size.x, 0.001);
  const yScale = dimensions.height / Math.max(size.y, 0.001);
  const zScale = dimensions.depth / Math.max(size.z, 0.001);
  return Math.min(xScale, yScale, zScale);
}

function LoadedModel({ asset, position, dimensions }: Omit<ModelAssetProps, "fallback">) {
  const { scene } = useGLTF(asset.uri);
  const { width, height, depth } = dimensions;
  const { clone, offset, fitScale } = useMemo(() => {
    const clone = scene.clone(true);
    const bounds = new Box3().setFromObject(clone);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const fitScale = asset.normalization === "none" ? 1 : normalizeScale(size, { width, height, depth });
    return {
      clone,
      offset: asset.normalization === "none"
        ? new Vector3(0, 0, 0)
        : new Vector3(-center.x * fitScale, -bounds.min.y * fitScale, -center.z * fitScale),
      fitScale,
    };
  }, [asset.normalization, depth, height, scene, width]);
  const scale = asset.scale ?? 1;
  const rotation = asset.rotation ?? [0, 0, 0];

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group position={offset} scale={fitScale}>
        {/* Loader-cached source geometries and materials are not disposed by this clone. */}
        <primitive object={clone} dispose={null} />
      </group>
    </group>
  );
}

class AssetErrorBoundary extends Component<{ readonly fallback: ReactNode; readonly children: ReactNode }, { readonly failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error("3D asset failed to load; using procedural fallback.", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function ModelAsset({ asset, position, dimensions, fallback }: ModelAssetProps) {
  return (
    <AssetErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <LoadedModel asset={asset} position={position} dimensions={dimensions} />
      </Suspense>
    </AssetErrorBoundary>
  );
}

/** Call from client scene setup for known local model URLs when preloading is useful. */
export function preloadModelAssets(assets: readonly AssetReference[]): void {
  for (const asset of assets) {
    if (asset.kind === "model") useGLTF.preload(asset.uri);
  }
}
