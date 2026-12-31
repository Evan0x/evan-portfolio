export interface WorldCoordinates {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface BuildingDimensions {
  readonly width: number;
  readonly height: number;
  readonly depth: number;
}

export type BuildingSilhouette = "slab" | "setback" | "stepped" | "spire";
export type LandmarkArchitecture = "monumental" | "exoskeleton" | "energy-core" | "asymmetric" | "transmission-mast";

export type DistrictId = "core" | "engineering" | "research" | "innovation" | "network";

export interface CityDistrict {
  readonly id: DistrictId;
  readonly displayName: string;
  readonly center: WorldCoordinates;
  readonly bounds: { readonly width: number; readonly depth: number };
  readonly proceduralBuildingCount: number;
  readonly buildingColor: string;
}

export interface Road {
  readonly id: string;
  readonly axis: "x" | "z";
  /** Center of the road surface; y is its top elevation. */
  readonly position: WorldCoordinates;
  readonly length: number;
  readonly width: number;
  /** Paved pedestrian width on each road side. Also reserved during building placement. */
  readonly sidewalkWidth: number;
}

export interface CameraDestination {
  readonly position: WorldCoordinates;
  readonly target: WorldCoordinates;
  readonly fov: number;
}

export interface LightingPreset {
  readonly id: string;
  readonly background: string;
  readonly fog: { readonly color: string; readonly near: number; readonly far: number };
  readonly ambient: { readonly color: string; readonly intensity: number };
  readonly key: { readonly color: string; readonly intensity: number; readonly position: WorldCoordinates };
  readonly accent: { readonly color: string; readonly intensity: number; readonly distance: number; readonly position: WorldCoordinates };
}

export interface AssetReference {
  readonly kind: "model" | "texture" | "audio";
  readonly uri: string;
  readonly label: string;
  /** Optional multiplicative scale applied after normalization. */
  readonly scale?: number | readonly [number, number, number];
  /** Euler rotation in radians. */
  readonly rotation?: readonly [number, number, number];
  readonly normalization?: "fit-building" | "none";
}

export interface FutureInteractionMetadata {
  readonly enabled: boolean;
  readonly intent: "focus-landmark" | "open-content";
  readonly contentSlug?: string;
  readonly bounds: InteractionBounds;
}

export interface InteractionBounds {
  /** World-space center of the future picking volume. */
  readonly center: WorldCoordinates;
  readonly dimensions: BuildingDimensions;
}

export interface LandmarkDefinition {
  readonly displayName: string;
  readonly districtId: DistrictId;
  /** Ground-level footprint center. */
  readonly position: WorldCoordinates;
  readonly dimensions: BuildingDimensions;
  readonly silhouette: BuildingSilhouette;
  readonly architecture: LandmarkArchitecture;
  readonly cameraDestination: CameraDestination;
  readonly assets: readonly AssetReference[];
  readonly modelAsset?: AssetReference;
  readonly futureInteraction: FutureInteractionMetadata;
}

export interface Building {
  readonly id: string;
  readonly districtId: DistrictId;
  readonly kind: "landmark" | "procedural";
  /** Ground-level footprint center. */
  readonly position: WorldCoordinates;
  readonly dimensions: BuildingDimensions;
}

export interface CityConfig {
  readonly seed: number;
  readonly ground: { readonly width: number; readonly depth: number };
  readonly districts: readonly CityDistrict[];
  readonly roads: readonly Road[];
  readonly camera: { readonly overview: CameraDestination; readonly compact: CameraDestination };
  readonly lightingPresets: Readonly<Record<string, LightingPreset>>;
  readonly activeLightingPreset: string;
}

export interface CityLayout {
  readonly seed: number;
  readonly districts: readonly CityDistrict[];
  readonly roads: readonly Road[];
  readonly buildings: readonly Building[];
}

export type SkylineLayer =
  | "shell"
  | "facade"
  | "roof"
  | "antenna"
  | "window-cyan"
  | "window-violet"
  | "window-amber"
  | "accent-cyan"
  | "accent-violet";

export interface SkylineInstance {
  readonly position: WorldCoordinates;
  readonly scale: WorldCoordinates;
  readonly color?: string;
}

export interface SkylineProfile {
  readonly buildingId: string;
  readonly silhouette: BuildingSilhouette;
  readonly sectionCount: number;
}

export interface SkylinePlan {
  readonly profiles: readonly SkylineProfile[];
  readonly batches: Readonly<Record<SkylineLayer, readonly SkylineInstance[]>>;
}

export type StreetLayer =
  | "asphalt" | "sidewalk" | "curb" | "lane-marking" | "crosswalk"
  | "streetlight-pole" | "streetlight-head"
  | "signal-pole" | "signal-red" | "signal-amber" | "signal-green"
  | "billboard-frame" | "billboard-panel" | "street-prop"
  | "walkway-deck" | "walkway-rail" | "walkway-support";

export interface StreetPlan {
  readonly intersections: readonly WorldCoordinates[];
  readonly batches: Readonly<Record<StreetLayer, readonly SkylineInstance[]>>;
}
