import { GroundPlane } from "./GroundPlane";

/** Temporary primitives only; the city is a later milestone. */
export function Scene() {
  return (
    <>
      <color attach="background" args={["#05070d"]} />
      <fog attach="fog" args={["#05070d", 10, 32]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 7, 5]} intensity={2.2} color="#a8c8ff" />
      <pointLight position={[-3, 2, 1]} intensity={18} distance={8} color="#a275f7" />
      <GroundPlane />
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[1.4, 1.4, 1.4]} />
        <meshStandardMaterial color="#3987ff" metalness={0.35} roughness={0.3} />
      </mesh>
    </>
  );
}
