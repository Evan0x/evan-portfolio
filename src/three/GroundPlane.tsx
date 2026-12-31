import { cityConfig } from "@/config/city/cityConfig";

export function GroundPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]}>
      <planeGeometry args={[cityConfig.ground.width, cityConfig.ground.depth]} />
      <meshStandardMaterial color="#0a111e" metalness={0.24} roughness={0.62} />
    </mesh>
  );
}
