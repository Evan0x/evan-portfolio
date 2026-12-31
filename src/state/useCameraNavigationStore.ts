import { create } from "zustand";

import { buildingRegistry, type LandmarkId } from "@/config/city/buildingRegistry";
import { initialNavigationState, navigationInputEvent, transitionNavigation, type NavigationMachineState } from "@/state/navigationMachine";

export type CameraNavigationState = "overview" | "transitioning" | "building-focus" | "returning";
export interface CameraTransitionOptions { readonly duration?: number; readonly ease?: string }
export interface CameraNavigationRequest {
  readonly revision: number;
  readonly kind: "focus" | "return";
  readonly landmarkId?: LandmarkId;
  readonly options: CameraTransitionOptions;
}

interface NavigationStore extends NavigationMachineState {
  readonly hoveredLandmarkId: LandmarkId | null;
  readonly request: CameraNavigationRequest | null;
  readonly sceneStatus: "loading" | "ready" | "fallback";
  setHoveredLandmark: (id: LandmarkId | null) => void;
  clearHoveredLandmark: (id: LandmarkId) => void;
  sceneReady: () => void;
  setFallback: (reason: string) => void;
  retry: () => void;
  focusBuilding: (id: LandmarkId, options?: CameraTransitionOptions) => void;
  returnToOverview: (options?: CameraTransitionOptions) => void;
  completeRequest: (revision: number) => void;
  escape: () => void;
  back: () => void;
}

export const useCameraNavigationStore = create<NavigationStore>((set, get) => ({
  ...initialNavigationState,
  hoveredLandmarkId: null,
  request: null,
  sceneStatus: "loading",
  setHoveredLandmark: (hoveredLandmarkId) => set({ hoveredLandmarkId }),
  clearHoveredLandmark: (id) => set((current) => current.hoveredLandmarkId === id ? { hoveredLandmarkId: null } : current),
  sceneReady: () => set((current) => ({ ...transitionNavigation(current, { type: "SCENE_READY" }), sceneStatus: "ready" })),
  setFallback: (reason) => set((current) => ({ ...transitionNavigation(current, { type: "SCENE_FALLBACK", reason }), sceneStatus: "fallback", hoveredLandmarkId: null, request: null })),
  retry: () => set((current) => ({ ...transitionNavigation(current, { type: "RETRY" }), sceneStatus: "loading", request: null })),
  focusBuilding: (id, options = {}) => set((current) => {
    if (!buildingRegistry[id] || current.phase === "booting" || current.phase === "fallback-mode") return current;
    if (current.phase === "building-focused" && current.selectedLandmarkId === id) return current;
    const revision = current.revision + 1;
    return {
      ...transitionNavigation(current, { type: "FOCUS_BUILDING", landmarkId: id, revision }),
      request: { revision, kind: "focus", landmarkId: id, options },
    };
  }),
  returnToOverview: (options = {}) => set((current) => {
    if (!["flying-to-building", "building-focused", "returning-to-overview"].includes(current.phase)) return current;
    const revision = current.revision + 1;
    return { ...transitionNavigation(current, { type: "RETURN_TO_OVERVIEW", revision }), request: { revision, kind: "return", options } };
  }),
  completeRequest: (revision) => set((current) => {
    const request = current.request;
    if (!request || request.revision !== revision) return current;
    const phase = request.kind === "focus" ? "flying-to-building" : "returning-to-overview";
    const next = transitionNavigation({ ...current, phase }, request.kind === "focus"
      ? { type: "CAMERA_ARRIVED", revision }
      : { type: "CAMERA_RETURNED", revision });
    return { ...next, request: null };
  }),
  escape: () => { const s = get(); const e = navigationInputEvent(s, "ESCAPE", s.revision + 1); if (e.type === "RETURN_TO_OVERVIEW") get().returnToOverview(); },
  back: () => { const s = get(); const e = navigationInputEvent(s, "BACK", s.revision + 1); if (e.type === "RETURN_TO_OVERVIEW") get().returnToOverview(); },
}));

export type AppNavigationState = NavigationPhase;
import type { NavigationPhase } from "@/state/navigationMachine";
export type { NavigationPhase };

export const cameraNavigation = {
  focusBuilding: (id: LandmarkId, options?: CameraTransitionOptions) => useCameraNavigationStore.getState().focusBuilding(id, options),
  returnToOverview: (options?: CameraTransitionOptions) => useCameraNavigationStore.getState().returnToOverview(options),
  cancelTransition: () => useCameraNavigationStore.getState().returnToOverview({ duration: 1.25, ease: "power2.inOut" }),
  getState: (): NavigationPhase => useCameraNavigationStore.getState().phase,
};
