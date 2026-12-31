"use client";

import { useEffect } from "react";

import { useCameraNavigationStore } from "@/state/useCameraNavigationStore";

/** Bridges keyboard and browser history input into the navigation state machine. */
export function NavigationInputController() {
  useEffect(() => {
    let appHistoryEntry = false;
    const unsubscribe = useCameraNavigationStore.subscribe((state, previous) => {
      if (state.phase === "flying-to-building" && previous.phase !== "flying-to-building") {
        window.history.pushState({ neoCity: "building-focus" }, "", window.location.pathname + window.location.search + "#city-focus");
        appHistoryEntry = true;
      }
      if (state.phase === "overview" && previous.phase !== "overview") appHistoryEntry = false;
    });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.repeat) return;
      const state = useCameraNavigationStore.getState();
      if (appHistoryEntry && state.phase !== "overview") window.history.back();
      else state.escape();
    };
    const onPopState = () => {
      appHistoryEntry = false;
      useCameraNavigationStore.getState().back();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
      unsubscribe();
    };
  }, []);
  return null;
}
