"use client";

import { Canvas } from "@react-three/fiber";
import { Html, Stats } from "@react-three/drei";
import { Suspense } from "react";

import { ContextLifecycle } from "./ContextLifecycle";
import { Scene } from "./Scene";
import { SceneFallback } from "./SceneFallback";

const isDevelopment = process.env.NODE_ENV === "development";
const camera = { position: [0, 2.7, 8] as [number, number, number], fov: 48, near: 0.1, far: 80 };

type SceneCanvasProps = { onContextLost: () => void };

function SceneAssetLoading() {
  return (
    <Html center>
      <span className="scene-asset-loading" role="status">Loading 3D preview</span>
    </Html>
  );
}

export default function SceneCanvas({ onContextLost }: SceneCanvasProps) {
  return (
    <Canvas
      camera={camera}
      dpr={[1, 1.5]}
      frameloop={isDevelopment ? "always" : "demand"}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      fallback={<SceneFallback />}
    >
      <ContextLifecycle onContextLost={onContextLost} />
      <Suspense fallback={<SceneAssetLoading />}>
        <Scene />
      </Suspense>
      {isDevelopment && <Stats showPanel={0} className="scene-stats" />}
    </Canvas>
  );
}
