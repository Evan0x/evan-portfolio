"use client";

import { Component, type ReactNode } from "react";

import { SceneFallback } from "./SceneFallback";
import { useCameraNavigationStore } from "@/state/useCameraNavigationStore";

type Props = { children: ReactNode };
type State = { failed: boolean };

export class SceneErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    useCameraNavigationStore.getState().setFallback("3D scene failed to render");
    if (process.env.NODE_ENV === "development") {
      console.error("NEO//CITY 3D scene failed:", error);
    }
  }

  render() {
    return this.state.failed
      ? <SceneFallback reason="error" />
      : this.props.children;
  }
}
