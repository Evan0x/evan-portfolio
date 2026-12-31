"use client";

import { Component, type ReactNode } from "react";

import { SceneFallback } from "./SceneFallback";

type Props = { children: ReactNode };
type State = { failed: boolean };

export class SceneErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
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
