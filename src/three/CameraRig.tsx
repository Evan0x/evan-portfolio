"use client";

import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useLayoutEffect, useMemo, useRef, type ComponentRef } from "react";
import { PerspectiveCamera, Vector3 } from "three";

import { createSafeCameraWaypoints } from "@/config/city/cameraPath";
import { cityConfig } from "@/config/city/cityConfig";
import { cityLayout } from "@/config/city/generateCityLayout";
import { buildingRegistry, type LandmarkId } from "@/config/city/buildingRegistry";
import { useCameraNavigationStore } from "@/state/useCameraNavigationStore";

const DEFAULT_DURATION = 2.6;
const DEFAULT_EASE = "power2.inOut";

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined"
    && typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function CameraRig() {
  const renderedCamera = useThree((state) => state.camera) as PerspectiveCamera;
  const cameraRef = useRef(renderedCamera);
  const width = useThree((state) => state.size.width);
  const invalidate = useThree((state) => state.invalidate);
  const isCompact = width < 640;
  const phase = useCameraNavigationStore((state) => state.phase);
  const request = useCameraNavigationStore((state) => state.request);
  const completeRequest = useCameraNavigationStore((state) => state.completeRequest);
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const lookTarget = useRef(new Vector3());
  const didInitialize = useRef(false);
  const previousCompact = useRef(isCompact);

  useLayoutEffect(() => {
    const camera = cameraRef.current;
    const crossedBreakpoint = previousCompact.current !== isCompact;
    previousCompact.current = isCompact;
    if (didInitialize.current && (!crossedBreakpoint || phase !== "overview")) return;

    const destination = isCompact ? cityConfig.camera.compact : cityConfig.camera.overview;
    camera.position.set(destination.position.x, destination.position.y, destination.position.z);
    lookTarget.current.set(destination.target.x, destination.target.y, destination.target.z);
    if (controlsRef.current) {
      controlsRef.current.target.copy(lookTarget.current);
      controlsRef.current.update();
    }
    camera.lookAt(lookTarget.current);
    camera.fov = destination.fov;
    camera.updateProjectionMatrix();
    didInitialize.current = true;
    invalidate();
  }, [cameraRef, invalidate, isCompact, phase]);

  useLayoutEffect(() => {
    if (!request) return;
    const camera = cameraRef.current;

    const destination = request.kind === "focus" && request.landmarkId
      ? buildingRegistry[request.landmarkId as LandmarkId].cameraDestination
      : isCompact ? cityConfig.camera.compact : cityConfig.camera.overview;
    const endPosition = [destination.position.x, destination.position.y, destination.position.z] as const;
    const waypoints = createSafeCameraWaypoints(
      [camera.position.x, camera.position.y, camera.position.z],
      endPosition,
      cityLayout.buildings,
    );
    const controlTarget = controlsRef.current?.target ?? lookTarget.current;
    const endTarget = new Vector3(destination.target.x, destination.target.y, destination.target.z);
    const revision = request.revision;
    const requestedDuration = request.options.duration ?? DEFAULT_DURATION;
    const duration = Number.isFinite(requestedDuration) ? Math.max(0, requestedDuration) : DEFAULT_DURATION;

    const orient = () => {
      camera.lookAt(controlTarget);
      camera.updateProjectionMatrix();
      invalidate();
    };

    if (prefersReducedMotion() || duration === 0) {
      camera.position.set(...endPosition);
      controlTarget.copy(endTarget);
      camera.fov = destination.fov;
      orient();
      invalidate();
      completeRequest(revision);
      return;
    }

    const [lifted, cruise, finalPosition] = waypoints;
    const ease = request.options.ease ?? DEFAULT_EASE;
    const timeline = gsap.timeline({
      onComplete: () => {
        camera.position.set(...finalPosition);
        controlTarget.copy(endTarget);
        camera.fov = destination.fov;
        orient();
        invalidate();
        completeRequest(revision);
      },
    });

    timeline.to(camera.position, {
      x: lifted[0], y: lifted[1], z: lifted[2],
      duration: duration * 0.22,
      ease: "power2.out",
      onUpdate: orient,
    });
    timeline.to(camera.position, {
      x: cruise[0], y: cruise[1], z: cruise[2],
      duration: duration * 0.5,
      ease,
      onUpdate: orient,
    });
    timeline.to(controlTarget, {
      x: endTarget.x, y: endTarget.y, z: endTarget.z,
      duration: duration * 0.72,
      ease,
      onUpdate: orient,
    }, "<");
    timeline.to(camera.position, {
      x: finalPosition[0], y: finalPosition[1], z: finalPosition[2],
      duration: duration * 0.28,
      ease: "power2.inOut",
      onUpdate: orient,
    });
    timeline.to(camera, { fov: destination.fov, duration: duration * 0.8, ease, onUpdate: orient }, 0);

    return () => {
      timeline.kill();
    };
  }, [cameraRef, completeRequest, invalidate, isCompact, request]);

  const overview = isCompact ? cityConfig.camera.compact : cityConfig.camera.overview;
  const orbitTarget = useMemo(
    () => [overview.target.x, overview.target.y, overview.target.z] as const,
    [overview.target.x, overview.target.y, overview.target.z],
  );

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={phase === "overview"}
      target={orbitTarget}
      enablePan={false}
      enableZoom
      minDistance={48}
      maxDistance={108}
      minPolarAngle={0.9}
      maxPolarAngle={1.18}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.42}
      zoomSpeed={0.55}
    />
  );
}
