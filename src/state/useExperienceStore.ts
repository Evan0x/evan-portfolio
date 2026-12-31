import { create } from "zustand";
import type { CinematicQuality } from "@/config/rendering/cinematicQuality";

type ExperienceMode = "landing" | "exploring";

interface ExperienceState {
  mode: ExperienceMode;
  setMode: (mode: ExperienceMode) => void;
  cinematicQuality: CinematicQuality;
  setCinematicQuality: (quality: CinematicQuality) => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  mode: "landing",
  setMode: (mode) => set({ mode }),
  cinematicQuality: "balanced",
  setCinematicQuality: (cinematicQuality) => set({ cinematicQuality }),
}));
