"use client";

import { useThree, useFrame } from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { Vector2 } from "three";

import {
  cinematicQualityProfiles,
  type CinematicQuality,
} from "@/config/rendering/cinematicQuality";

const vignetteShader = {
  uniforms: {
    tDiffuse: { value: null },
    vignetteStrength: { value: 0.2 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float vignetteStrength;
    varying vec2 vUv;
    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      vec2 centered = vUv - vec2(0.5);
      float falloff = smoothstep(0.18, 0.74, dot(centered, centered) * 1.55);
      color.rgb *= 1.0 - falloff * vignetteStrength;
      gl_FragColor = color;
    }
  `,
};

export function CinematicPostprocessing({ quality }: { readonly quality: CinematicQuality }) {
  const profile = cinematicQualityProfiles[quality];
  const composerRef = useRef<EffectComposer | null>(null);
  const { camera, gl, scene, size, invalidate } = useThree();

  useLayoutEffect(() => {
    if (!profile.postprocessing) {
      composerRef.current?.dispose();
      composerRef.current = null;
      invalidate();
      return;
    }

    const composer = new EffectComposer(gl);
    composer.setPixelRatio(profile.effectPixelRatio);
    composer.setSize(size.width, size.height);
    composer.addPass(new RenderPass(scene, camera));
    if (profile.bloom) {
      composer.addPass(new UnrealBloomPass(
        new Vector2(size.width, size.height),
        profile.bloomStrength,
        profile.bloomRadius,
        profile.bloomThreshold,
      ));
    }
    const vignette = new ShaderPass(vignetteShader);
    vignette.uniforms.vignetteStrength.value = profile.vignetteStrength;
    composer.addPass(vignette);
    composer.addPass(new OutputPass());
    composerRef.current = composer;
    invalidate();

    return () => {
      composer.passes.forEach((pass) => pass.dispose());
      composer.dispose();
      if (composerRef.current === composer) composerRef.current = null;
    };
  }, [camera, gl, invalidate, profile, scene, size.height, size.width]);

  useFrame(() => composerRef.current?.render(), profile.postprocessing ? 1 : 0);
  return null;
}
