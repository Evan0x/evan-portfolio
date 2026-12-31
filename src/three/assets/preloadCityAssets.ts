"use client";

import { buildingRegistry, landmarkIds } from "@/config/city/buildingRegistry";
import type { AssetReference } from "@/config/city/types";

import { preloadModelAssets } from "./ModelAsset";

/** Explicit opt-in preload entry for route/scene transitions. Empty until approved local models are assigned. */
export function preloadCityAssets(): void {
  preloadModelAssets(landmarkIds.flatMap((id) => {
    const definition = buildingRegistry[id];
    const asset = "modelAsset" in definition ? definition.modelAsset as AssetReference | undefined : undefined;
    return asset?.kind === "model" ? [asset] : [];
  }));
}
