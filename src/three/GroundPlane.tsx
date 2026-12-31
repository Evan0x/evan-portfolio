export function GroundPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
      <planeGeometry args={[80, 80]} />
      <meshStandardMaterial color="#0b1422" roughness={1} />
    </mesh>
  );
}
