"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";

import { useWebGL2Support } from "@/hooks/useWebGL2Support";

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
  const handleContextLost = useCallback(() => setContextLost(true), []);

  if (capability === null) return <SceneLoading />;
  if (!capability) return <SceneFallback />;
  if (contextLost) return <SceneFallback reason="error" />;

  return (
    <SceneErrorBoundary>
      <SceneCanvas onContextLost={handleContextLost} />
    </SceneErrorBoundary>
  );
}
