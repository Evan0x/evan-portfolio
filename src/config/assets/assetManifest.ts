import type { AssetReference } from "@/config/city/types";

export type AssetOptimizationStatus = "placeholder" | "needs-review" | "optimized";

export interface AssetManifestEntry {
  readonly id: string;
  readonly kind: AssetReference["kind"];
  /** Public URL path or path relative to `public/`. */
  readonly path: string;
  readonly source: string;
  readonly license: string;
  readonly attribution: string;
  readonly optimizationStatus: AssetOptimizationStatus;
}

/** Reserved local slots only; no third-party asset source is implied. */
export const assetManifest = [
  { id: "building-models", kind: "model", path: "public/assets/buildings/", source: "Not supplied", license: "Not supplied", attribution: "Not supplied", optimizationStatus: "placeholder" },
  { id: "vehicle-models", kind: "model", path: "public/assets/vehicles/", source: "Not supplied", license: "Not supplied", attribution: "Not supplied", optimizationStatus: "placeholder" },
  { id: "street-props", kind: "model", path: "public/assets/street-props/", source: "Not supplied", license: "Not supplied", attribution: "Not supplied", optimizationStatus: "placeholder" },
  { id: "textures", kind: "texture", path: "public/assets/textures/", source: "Not supplied", license: "Not supplied", attribution: "Not supplied", optimizationStatus: "placeholder" },
  { id: "audio", kind: "audio", path: "public/assets/audio/", source: "Not supplied", license: "Not supplied", attribution: "Not supplied", optimizationStatus: "placeholder" },
] as const satisfies readonly AssetManifestEntry[];
