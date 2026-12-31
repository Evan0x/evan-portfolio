"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

type ContextLifecycleProps = { onContextLost: () => void };

export function ContextLifecycle({ onContextLost }: ContextLifecycleProps) {
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    const handleLost = (event: Event) => {
      event.preventDefault();
      onContextLost();
    };

    canvas.addEventListener("webglcontextlost", handleLost);
    return () => canvas.removeEventListener("webglcontextlost", handleLost);
  }, [canvas, onContextLost]);

  return null;
}
