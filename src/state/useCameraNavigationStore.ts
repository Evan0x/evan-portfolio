import { create } from "zustand";

import { buildingRegistry, type LandmarkId } from "@/config/city/buildingRegistry";

export type CameraNavigationState = "overview" | "transitioning" | "building-focus" | "returning";

export interface CameraTransitionOptions {
  readonly duration?: number;
  /** Any GSAP ease string, for example `power2.inOut` or `sine.inOut`. */
  readonly ease?: string;
}

export interface CameraNavigationRequest {
  readonly revision: number;
  readonly kind: "focus" | "return";
  readonly landmarkId?: LandmarkId;
  readonly options: CameraTransitionOptions;
}

interface CameraNavigationStore {
  readonly state: CameraNavigationState;
  readonly focusedLandmarkId: LandmarkId | null;
  readonly request: CameraNavigationRequest | null;
  focusBuilding: (id: LandmarkId, options?: CameraTransitionOptions) => void;
  returnToOverview: (options?: CameraTransitionOptions) => void;
  completeRequest: (revision: number) => void;
}

export const useCameraNavigationStore = create<CameraNavigationStore>((set) => ({
  state: "overview",
  focusedLandmarkId: null,
  request: null,
  focusBuilding: (id, options = {}) => set((current) => ({
    state: "transitioning",
    focusedLandmarkId: id,
    request: { revision: (current.request?.revision ?? 0) + 1, kind: "focus", landmarkId: id, options },
  })),
  returnToOverview: (options = {}) => set((current) => ({
    state: "returning",
    request: { revision: (current.request?.revision ?? 0) + 1, kind: "return", options },
  })),
  completeRequest: (revision) => set((current) => {
    if (current.request?.revision !== revision) return current;
    return current.request.kind === "focus"
      ? { ...current, state: "building-focus", focusedLandmarkId: current.request.landmarkId ?? null }
      : { ...current, state: "overview", focusedLandmarkId: null };
  }),
}));

/** Framework-independent entry point for HUD controls and future interaction handlers. */
export const cameraNavigation = {
  focusBuilding(id: LandmarkId, options?: CameraTransitionOptions): void {
    if (!buildingRegistry[id]) return;
    useCameraNavigationStore.getState().focusBuilding(id, options);
  },
  returnToOverview(options?: CameraTransitionOptions): void {
    useCameraNavigationStore.getState().returnToOverview(options);
  },
  /** Cancels an active route by taking a new safe route back to overview. */
  cancelTransition(): void {
    useCameraNavigationStore.getState().returnToOverview({ duration: 1.25, ease: "power2.inOut" });
  },
  getState(): CameraNavigationState {
    return useCameraNavigationStore.getState().state;
  },
};
