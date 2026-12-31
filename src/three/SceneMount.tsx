"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

import { useWebGL2Support } from "@/hooks/useWebGL2Support";
import { useCameraNavigationStore } from "@/state/useCameraNavigationStore";

import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { SceneFallback } from "./SceneFallback";
import { SceneLoading } from "./SceneLoading";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: SceneLoading,
});

export function SceneMount() {
  const capability = useWebGL2Support();
  const [contextLost, setContextLost] = useState(false);
  const setFallback = useCameraNavigationStore((state) => state.setFallback);
  const handleContextLost = useCallback(() => { setContextLost(true); setFallback("WebGL context lost"); }, [setFallback]);
  useEffect(() => { if (capability === false) setFallback("WebGL 2 is unavailable"); }, [capability, setFallback]);

  if (capability === null) return <SceneLoading />;
  if (!capability) return <SceneFallback />;
  if (contextLost) return <SceneFallback reason="error" />;

  return (
    <SceneErrorBoundary>
      <SceneCanvas onContextLost={handleContextLost} />
    </SceneErrorBoundary>
  );
}
