import type { LandmarkId } from "@/config/city/buildingRegistry";

export type NavigationPhase =
  | "booting"
  | "overview"
  | "flying-to-building"
  | "building-focused"
  | "returning-to-overview"
  | "fallback-mode";

export type NavigationEvent =
  | { readonly type: "SCENE_READY" }
  | { readonly type: "SCENE_FALLBACK"; readonly reason: string }
  | { readonly type: "RETRY" }
  | { readonly type: "FOCUS_BUILDING"; readonly landmarkId: LandmarkId; readonly revision: number }
  | { readonly type: "RETURN_TO_OVERVIEW"; readonly revision: number }
  | { readonly type: "CAMERA_ARRIVED"; readonly revision: number }
  | { readonly type: "CAMERA_RETURNED"; readonly revision: number }
  | { readonly type: "ESCAPE" }
  | { readonly type: "BACK" };

export interface NavigationMachineState {
  readonly phase: NavigationPhase;
  readonly selectedLandmarkId: LandmarkId | null;
  readonly revision: number;
  readonly fallbackReason: string | null;
}

export const validNavigationTransitions: Readonly<Record<NavigationPhase, readonly NavigationPhase[]>> = {
  booting: ["overview", "fallback-mode"],
  overview: ["flying-to-building", "fallback-mode"],
  "flying-to-building": ["flying-to-building", "building-focused", "returning-to-overview", "fallback-mode"],
  "building-focused": ["flying-to-building", "returning-to-overview", "fallback-mode"],
  "returning-to-overview": ["overview", "flying-to-building", "returning-to-overview", "fallback-mode"],
  "fallback-mode": ["booting", "fallback-mode"],
};

export const initialNavigationState: NavigationMachineState = {
  phase: "booting",
  selectedLandmarkId: null,
  revision: 0,
  fallbackReason: null,
};

const canReturn = (phase: NavigationPhase) =>
  phase === "flying-to-building" || phase === "building-focused" || phase === "returning-to-overview";

/** Pure transition function. Unknown, invalid, and stale events leave state untouched. */
export function transitionNavigation(state: NavigationMachineState, event: NavigationEvent): NavigationMachineState {
  switch (event.type) {
    case "SCENE_READY":
      return state.phase === "booting" ? { ...state, phase: "overview", fallbackReason: null } : state;
    case "SCENE_FALLBACK":
      return { ...state, phase: "fallback-mode", selectedLandmarkId: null, revision: state.revision + 1, fallbackReason: event.reason };
    case "RETRY":
      return state.phase === "fallback-mode" ? { ...initialNavigationState, revision: state.revision + 1 } : state;
    case "FOCUS_BUILDING":
      if (state.phase === "booting" || state.phase === "fallback-mode") return state;
      return { ...state, phase: "flying-to-building", selectedLandmarkId: event.landmarkId, revision: event.revision, fallbackReason: null };
    case "RETURN_TO_OVERVIEW":
      if (!canReturn(state.phase)) return state;
      return { ...state, phase: "returning-to-overview", revision: event.revision };
    case "CAMERA_ARRIVED":
      return state.phase === "flying-to-building" && state.revision === event.revision
        ? { ...state, phase: "building-focused" }
        : state;
    case "CAMERA_RETURNED":
      return state.phase === "returning-to-overview" && state.revision === event.revision
        ? { ...state, phase: "overview", selectedLandmarkId: null }
        : state;
    case "ESCAPE":
    case "BACK":
      return state;
  }
}

export function navigationInputEvent(state: NavigationMachineState, input: "ESCAPE" | "BACK", revision: number): NavigationEvent {
  return canReturn(state.phase) ? { type: "RETURN_TO_OVERVIEW", revision } : { type: input };
}

export function navigationVisibility(phase: NavigationPhase) {
  return {
    hudVisible: true,
    portfolioPanelVisible: phase === "building-focused" && false,
    loading: phase === "booting" || phase === "flying-to-building" || phase === "returning-to-overview",
    fallbackVisible: phase === "fallback-mode",
  } as const;
}
