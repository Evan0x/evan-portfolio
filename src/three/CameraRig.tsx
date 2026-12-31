"use client";

import { useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";

import { cityConfig } from "@/config/city/cityConfig";

/** Only responds when the viewport crosses the compact breakpoint. */
export function CameraRig() {
  const isCompact = useThree((state) => state.size.width < 640);
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);

  useLayoutEffect(() => {
    const destination = isCompact ? cityConfig.camera.compact : cityConfig.camera.overview;
    camera.position.set(destination.position.x, destination.position.y, destination.position.z);
    camera.lookAt(destination.target.x, destination.target.y, destination.target.z);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, invalidate, isCompact]);

  return null;
}
