"use client";

import { useEffect, useState } from "react";

import { canUseWebGL2 } from "@/three/capabilities";

export function useWebGL2Support(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) setSupported(canUseWebGL2());
    });
    return () => { active = false; };
  }, []);

  return supported;
}
