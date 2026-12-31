import { create } from "zustand";

type ExperienceMode = "landing" | "exploring";

interface ExperienceState {
  mode: ExperienceMode;
  setMode: (mode: ExperienceMode) => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  mode: "landing",
  setMode: (mode) => set({ mode }),
}));
