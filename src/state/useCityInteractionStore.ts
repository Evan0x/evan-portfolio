import { create } from "zustand";

import type { LandmarkId } from "@/config/city/buildingRegistry";

interface CityInteractionState {
  readonly hoveredLandmarkId: LandmarkId | null;
  readonly selectedLandmarkId: LandmarkId | null;
  setHoveredLandmark: (id: LandmarkId | null) => void;
  clearHoveredLandmark: (id: LandmarkId) => void;
  selectLandmark: (id: LandmarkId) => void;
  clearSelection: () => void;
}

export const useCityInteractionStore = create<CityInteractionState>((set) => ({
  hoveredLandmarkId: null,
  selectedLandmarkId: null,
  setHoveredLandmark: (hoveredLandmarkId) => set({ hoveredLandmarkId }),
  clearHoveredLandmark: (id) => set((state) => state.hoveredLandmarkId === id ? { hoveredLandmarkId: null } : state),
  selectLandmark: (selectedLandmarkId) => set({ selectedLandmarkId }),
  clearSelection: () => set({ selectedLandmarkId: null }),
}));
