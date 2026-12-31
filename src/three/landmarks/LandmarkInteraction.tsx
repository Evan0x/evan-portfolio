"use client";

import { Html } from "@react-three/drei";
import { useEffect } from "react";

import { buildingRegistry, type LandmarkId } from "@/config/city/buildingRegistry";
import { cameraNavigation } from "@/state/useCameraNavigationStore";
import { useCameraNavigationStore } from "@/state/useCameraNavigationStore";
import { useCityInteractionStore } from "@/state/useCityInteractionStore";

const MAX_CLICK_DRAG_DISTANCE = 8;

export function LandmarkInteractionTarget({ id }: { readonly id: LandmarkId }) {
  const definition = buildingRegistry[id];
  const bounds = definition.futureInteraction.bounds;
  const localCenter: [number, number, number] = [
    bounds.center.x - definition.position.x,
    bounds.center.y - definition.position.y,
    bounds.center.z - definition.position.z,
  ];
  const isHovered = useCityInteractionStore((state) => state.hoveredLandmarkId === id);
  const isSelected = useCityInteractionStore((state) => state.selectedLandmarkId === id);
  const setHovered = useCityInteractionStore((state) => state.setHoveredLandmark);
  const clearHovered = useCityInteractionStore((state) => state.clearHoveredLandmark);
  const selectLandmark = useCityInteractionStore((state) => state.selectLandmark);
  useEffect(() => {
    const previousCursor = document.body.style.cursor;
    document.body.style.cursor = isHovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = previousCursor;
    };
  }, [isHovered]);

  return (
    <>
      <mesh
        name={`landmark-hit-${id}`}
        position={localCenter}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(id);
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          clearHovered(id);
        }}
        onClick={(event) => {
          event.stopPropagation();
          if (event.delta > MAX_CLICK_DRAG_DISTANCE) return;

          const navigation = useCameraNavigationStore.getState();
          if (navigation.focusedLandmarkId === id
            && (navigation.state === "transitioning" || navigation.state === "building-focus")) return;

          selectLandmark(id);
          cameraNavigation.focusBuilding(id);
        }}
      >
        <boxGeometry args={[bounds.dimensions.width, bounds.dimensions.height, bounds.dimensions.depth]} />
        <meshBasicMaterial transparent opacity={0} colorWrite={false} depthWrite={false} />
      </mesh>
      {(isHovered || isSelected) && (
        <Html
          center
          position={[localCenter[0], localCenter[1] + bounds.dimensions.height / 2 + 1.2, localCenter[2]]}
          style={{ pointerEvents: "none" }}
        >
          <span className="landmark-hover-label">{definition.displayName}</span>
        </Html>
      )}
    </>
  );
}

export function LandmarkHighlight({ id }: { readonly id: LandmarkId }) {
  const definition = buildingRegistry[id];
  const isHovered = useCityInteractionStore((state) => state.hoveredLandmarkId === id);
  const isSelected = useCityInteractionStore((state) => state.selectedLandmarkId === id);
  if (!isHovered && !isSelected) return null;

  return (
    <mesh
      name={`landmark-highlight-${id}`}
      position={[0, definition.dimensions.height / 2, 0]}
      renderOrder={3}
    >
      <boxGeometry args={[
        definition.dimensions.width + 0.48,
        definition.dimensions.height + 0.48,
        definition.dimensions.depth + 0.48,
      ]} />
      <meshStandardMaterial
        color="#1f3b5d"
        emissive="#64ddff"
        emissiveIntensity={isSelected ? 3.2 : 2.35}
        wireframe
        transparent
        opacity={isSelected ? 0.72 : 0.52}
        depthWrite={false}
      />
    </mesh>
  );
}
