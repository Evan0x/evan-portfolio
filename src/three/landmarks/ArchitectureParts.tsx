"use client";

import { Text } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Object3D, type InstancedMesh } from "three";

export type Vec3 = readonly [number, number, number];

interface BoxPartProps {
  position: Vec3;
  dimensions: Vec3;
  color: string;
  emissive?: string;
  emissiveIntensity?: number;
  metalness?: number;
  roughness?: number;
  rotation?: Vec3;
}

export function BoxPart({
  position,
  dimensions,
  color,
  emissive = "#000000",
  emissiveIntensity = 0,
  metalness = 0.48,
  roughness = 0.44,
  rotation = [0, 0, 0],
}: BoxPartProps) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={dimensions} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        metalness={metalness}
        roughness={roughness}
      />
    </mesh>
  );
}

export function NeonStrip({
  position,
  dimensions,
  color = "#68e8ed",
  rotation = [0, 0, 0],
}: {
  position: Vec3;
  dimensions: Vec3;
  color?: string;
  rotation?: Vec3;
}) {
  return <BoxPart position={position} dimensions={dimensions} color={color} emissive={color} emissiveIntensity={2.1} metalness={0} roughness={0.25} rotation={rotation} />;
}

export function RoundTower({
  position,
  radius,
  height,
  color,
  radialSegments = 12,
}: {
  position: Vec3;
  radius: number;
  height: number;
  color: string;
  radialSegments?: number;
}) {
  return (
    <mesh position={position}>
      <cylinderGeometry args={[radius, radius, height, radialSegments]} />
      <meshStandardMaterial color={color} metalness={0.52} roughness={0.42} />
    </mesh>
  );
}

export function Ring({ position, radius, tube, color }: { position: Vec3; radius: number; tube: number; color: string }) {
  return (
    <mesh position={position} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, tube, 6, 32]} />
      <meshStandardMaterial color="#24213b" emissive={color} emissiveIntensity={1.55} metalness={0.04} roughness={0.35} />
    </mesh>
  );
}

export function WindowGrid({
  position,
  columns,
  rows,
  width,
  height,
  color,
  direction = "front",
}: {
  position: Vec3;
  columns: number;
  rows: number;
  width: number;
  height: number;
  color: string;
  direction?: "front" | "side";
}) {
  const meshRef = useRef<InstancedMesh>(null);
  const invalidate = useThree((state) => state.invalidate);
  const windowWidth = width / columns;
  const windowHeight = height / rows;
  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const transform = new Object3D();
    let index = 0;
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        if ((row * 7 + column * 3) % 5 === 0) continue;
        transform.position.set(
          direction === "front" ? -width / 2 + windowWidth * (column + 0.5) : 0,
          -height / 2 + windowHeight * (row + 0.5),
          direction === "front" ? 0 : -width / 2 + windowWidth * (column + 0.5),
        );
        if (direction === "front") transform.scale.set(windowWidth * 0.42, windowHeight * 0.38, 0.055);
        else transform.scale.set(0.055, windowHeight * 0.38, windowWidth * 0.42);
        transform.updateMatrix();
        mesh.setMatrixAt(index, transform.matrix);
        index += 1;
      }
    }
    mesh.count = index;
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    invalidate();
  }, [columns, direction, height, invalidate, rows, width, windowHeight, windowWidth]);

  return (
    <group position={position}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, columns * rows]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#263447" emissive={color} emissiveIntensity={1.4} metalness={0.02} roughness={0.4} />
      </instancedMesh>
    </group>
  );
}

export function Signage({
  label,
  position,
  width,
  color = "#68e8ed",
  fontSize = 0.72,
}: {
  label: string;
  position: Vec3;
  width: number;
  color?: string;
  fontSize?: number;
}) {
  return (
    <group position={position}>
      <BoxPart position={[0, 0, -0.025]} dimensions={[width + 0.4, 1.05, 0.16]} color="#07111e" metalness={0.64} />
      <NeonStrip position={[-width / 2 - 0.16, 0, 0.07]} dimensions={[0.06, 0.82, 0.05]} color={color} />
      <Text
        font="/fonts/space-grotesk-latin-700-normal.woff2"
        color={color}
        fontSize={fontSize}
        letterSpacing={0.035}
        anchorX="center"
        anchorY="middle"
        maxWidth={width}
        position={[0, 0, 0.08]}
      >
        {label}
        <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={1.8} metalness={0} roughness={0.35} />
      </Text>
    </group>
  );
}

export function LandmarkShell({ children }: { children: ReactNode }) {
  return <group>{children}</group>;
}
