"use client";

import { Canvas } from "@react-three/fiber";
import { Html, Stats } from "@react-three/drei";
import { Suspense } from "react";
import { ACESFilmicToneMapping } from "three";

import { cityConfig } from "@/config/city/cityConfig";
import { cinematicQualityProfiles } from "@/config/rendering/cinematicQuality";
import { useExperienceStore } from "@/state/useExperienceStore";

import { CameraRig } from "./CameraRig";
import { CinematicPostprocessing } from "./CinematicPostprocessing";
import { ContextLifecycle } from "./ContextLifecycle";
import { Scene } from "./Scene";
import { SceneFallback } from "./SceneFallback";

const isDevelopment = process.env.NODE_ENV === "development";
const overview = cityConfig.camera.overview;
const camera = {
  position: [overview.position.x, overview.position.y, overview.position.z] as [number, number, number],
  fov: overview.fov,
  near: 0.1,
  far: 180,
};

type SceneCanvasProps = { onContextLost: () => void };

function SceneAssetLoading() {
  return (
    <Html center>
      <span className="scene-asset-loading" role="status">Loading 3D preview</span>
    </Html>
  );
}

export default function SceneCanvas({ onContextLost }: SceneCanvasProps) {
  const quality = useExperienceStore((state) => state.cinematicQuality);
  const qualityProfile = cinematicQualityProfiles[quality];

  return (
    <Canvas
      camera={camera}
      dpr={qualityProfile.pixelRatio}
      frameloop={isDevelopment ? "always" : "demand"}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 0.9,
      }}
      fallback={<SceneFallback />}
    >
      <ContextLifecycle onContextLost={onContextLost} />
      <CameraRig />
      <CinematicPostprocessing quality={quality} />
      <Suspense fallback={<SceneAssetLoading />}>
        <Scene />
      </Suspense>
      {isDevelopment && <Stats showPanel={0} className="scene-stats" />}
    </Canvas>
  );
}
