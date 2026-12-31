import { BoxPart, LandmarkShell, NeonStrip, Ring, RoundTower, Signage, WindowGrid } from "./ArchitectureParts";

export function CentralHQ() {
  return (
    <LandmarkShell>
      <BoxPart position={[0, 1.45, 0]} dimensions={[11.5, 2.9, 10.5]} color="#14253a" />
      <BoxPart position={[0, 10, 0]} dimensions={[7.2, 14.2, 7.4]} color="#1d3550" />
      <BoxPart position={[-4.35, 8, 0]} dimensions={[2.1, 10.2, 7.2]} color="#182b42" />
      <BoxPart position={[4.35, 8, 0]} dimensions={[2.1, 10.2, 7.2]} color="#182b42" />
      <BoxPart position={[0, 19.2, 0]} dimensions={[8.6, 3.4, 8.4]} color="#233d59" />
      <BoxPart position={[0, 21.25, 0]} dimensions={[5.2, 0.7, 5.2]} color="#304f70" />
      {[-5.1, -3.5, 3.5, 5.1].map((x) => (
        <BoxPart key={`hq-pilaster-${x}`} position={[x, 9.4, 5.31]} dimensions={[0.22, 13.3, 0.25]} color="#54789e" />
      ))}
      <NeonStrip position={[0, 3.02, 5.28]} dimensions={[10.8, 0.09, 0.08]} color="#3987ff" />
      <NeonStrip position={[0, 17.35, 3.77]} dimensions={[7, 0.11, 0.08]} color="#3987ff" />
      <NeonStrip position={[-3.72, 10, 3.8]} dimensions={[0.12, 13.6, 0.1]} color="#3987ff" />
      <NeonStrip position={[3.72, 10, 3.8]} dimensions={[0.12, 13.6, 0.1]} color="#3987ff" />
      <WindowGrid position={[0, 10.2, 3.76]} columns={6} rows={9} width={6.3} height={11.4} color="#83baff" />
      <WindowGrid position={[0, 10.2, -3.76]} columns={6} rows={9} width={6.3} height={11.4} color="#83baff" />
      <WindowGrid position={[-3.72, 10.2, 0]} columns={4} rows={9} width={6.2} height={11.4} color="#83baff" direction="side" />
      <WindowGrid position={[3.72, 10.2, 0]} columns={4} rows={9} width={6.2} height={11.4} color="#83baff" direction="side" />
      <Signage label="CENTRAL HQ" position={[0, 1.6, 5.34]} width={5.2} color="#91c7ff" fontSize={0.72} />
    </LandmarkShell>
  );
}

export function EngineeringTower() {
  const braceLevels = [5, 9.5, 14, 18.5, 23, 27];
  return (
    <LandmarkShell>
      <BoxPart position={[0, 1.1, 0]} dimensions={[8, 2.2, 8]} color="#172636" />
      <RoundTower position={[0, 15.5, 0]} radius={2.65} height={28.6} color="#1a2a3a" radialSegments={10} />
      {[-3.15, 3.15].flatMap((x) => [-3.15, 3.15].map((z) => (
        <BoxPart key={`eng-column-${x}-${z}`} position={[x, 15.5, z]} dimensions={[0.35, 29, 0.35]} color="#40556a" />
      )))}
      {braceLevels.flatMap((y) => [-1, 1].map((side) => (
        <BoxPart key={`eng-truss-${y}-${side}`} position={[side * 1.65, y, 3.3]} dimensions={[0.16, 4.1, 0.16]} color="#5b7288" rotation={[0, 0, side * 0.75]} />
      )))}
      {braceLevels.map((y) => <BoxPart key={`eng-girder-${y}`} position={[0, y, 3.28]} dimensions={[6.2, 0.2, 0.2]} color="#526c84" />)}
      <NeonStrip position={[-3.38, 15.5, 3.32]} dimensions={[0.1, 28.8, 0.1]} color="#68e8ed" />
      <NeonStrip position={[3.38, 15.5, 3.32]} dimensions={[0.1, 28.8, 0.1]} color="#68e8ed" />
      <WindowGrid position={[0, 16, 2.68]} columns={4} rows={20} width={4.3} height={26} color="#5dd9e4" />
      <BoxPart position={[0, 30.5, 0]} dimensions={[4.8, 1.2, 4.8]} color="#233b51" />
      <RoundTower position={[0, 33, 0]} radius={0.28} height={4} color="#7188a1" radialSegments={8} />
      <NeonStrip position={[0, 34.95, 0]} dimensions={[0.6, 0.12, 0.6]} color="#68e8ed" />
      <Signage label="ENG / SYSTEMS" position={[0, 1.4, 4.12]} width={5.8} color="#68e8ed" fontSize={0.62} />
    </LandmarkShell>
  );
}

export function AIResearchLab() {
  return (
    <LandmarkShell>
      <BoxPart position={[0, 1.4, 0]} dimensions={[9.4, 2.8, 7.8]} color="#1a2039" />
      <BoxPart position={[0, 9.5, 0]} dimensions={[7.6, 14.2, 6.4]} color="#201d3d" />
      <BoxPart position={[0, 18.1, 0]} dimensions={[6.2, 2.4, 5.8]} color="#302550" />
      <mesh position={[0, 10, 0]}>
        <cylinderGeometry args={[2.15, 2.15, 14.8, 20]} />
        <meshStandardMaterial color="#552a91" emissive="#9a54ff" emissiveIntensity={2.4} metalness={0.18} roughness={0.22} transparent opacity={0.78} />
      </mesh>
      {[4.2, 8.2, 12.2, 16].map((y, index) => (
        <Ring key={`ai-core-ring-${y}`} position={[0, y, 0]} radius={2.38 - index * 0.12} tube={0.055} color={index % 2 === 0 ? "#c18aff" : "#7c56ff"} />
      ))}
      {[-3.5, 3.5].map((x) => (
        <BoxPart key={`ai-frame-${x}`} position={[x, 10, 3.25]} dimensions={[0.22, 14, 0.22]} color="#57497d" />
      ))}
      <NeonStrip position={[-3.9, 10, 3.3]} dimensions={[0.12, 13.8, 0.12]} color="#a275f7" />
      <NeonStrip position={[3.9, 10, 3.3]} dimensions={[0.12, 13.8, 0.12]} color="#a275f7" />
      <WindowGrid position={[0, 10, 3.22]} columns={6} rows={10} width={6.4} height={12.4} color="#c49aff" />
      <WindowGrid position={[0, 10, -3.22]} columns={6} rows={10} width={6.4} height={12.4} color="#c49aff" />
      <Signage label="AI / RESEARCH" position={[0, 1.6, 3.96]} width={5.8} color="#c79aff" fontSize={0.62} />
      <NeonStrip position={[0, 19.45, 0]} dimensions={[5.6, 0.1, 5.2]} color="#a275f7" />
    </LandmarkShell>
  );
}

export function InnovationHub() {
  return (
    <LandmarkShell>
      <BoxPart position={[0, 1.2, 0]} dimensions={[11, 2.4, 10]} color="#18263a" />
      <BoxPart position={[-0.8, 10.2, 0]} dimensions={[6.2, 15.6, 6.4]} color="#21354d" rotation={[0, 0, -0.08]} />
      <BoxPart position={[2.5, 13.4, 0.15]} dimensions={[4.2, 12.2, 5.4]} color="#29364f" rotation={[0, 0, 0.2]} />
      <BoxPart position={[-1.4, 18, 0]} dimensions={[7.2, 2.2, 7.2]} color="#32425c" rotation={[0, 0, -0.12]} />
      <BoxPart position={[0.2, 5.8, 3.4]} dimensions={[8.8, 0.26, 0.24]} color="#536c89" rotation={[0, 0, 0.16]} />
      <BoxPart position={[-0.2, 8.6, 3.35]} dimensions={[8.2, 0.24, 0.24]} color="#536c89" rotation={[0, 0, -0.22]} />
      <NeonStrip position={[-3.95, 11, 3.25]} dimensions={[0.13, 14.8, 0.12]} color="#68e8ed" rotation={[0, 0, -0.08]} />
      <NeonStrip position={[4.1, 13.7, 2.85]} dimensions={[0.13, 11.5, 0.12]} color="#a275f7" rotation={[0, 0, 0.2]} />
      <WindowGrid position={[-0.8, 10, 3.24]} columns={4} rows={10} width={5.2} height={12.8} color="#7de9ed" />
      <WindowGrid position={[2.5, 13.5, 2.86]} columns={3} rows={8} width={3.4} height={9.8} color="#d3a5ff" />
      <BoxPart position={[-3.9, 21, 0]} dimensions={[2.8, 0.7, 2.8]} color="#3d506b" rotation={[0, 0, -0.13]} />
      <Signage label="INNOVATION" position={[0, 1.6, 5.08]} width={5.1} color="#8ce8f2" fontSize={0.65} />
    </LandmarkShell>
  );
}

export function NetworkTower() {
  const levels = [8, 14, 20, 26, 31];
  return (
    <LandmarkShell>
      <BoxPart position={[0, 1.3, 0]} dimensions={[6.2, 2.6, 6.2]} color="#14243a" />
      <BoxPart position={[0, 17.6, 0]} dimensions={[1.65, 31, 1.65]} color="#294363" />
      <RoundTower position={[0, 31, 0]} radius={0.42} height={7} color="#657e9b" radialSegments={8} />
      <RoundTower position={[0, 36, 0]} radius={0.18} height={4} color="#8197b2" radialSegments={8} />
      {levels.map((y, index) => (
        <group key={`network-level-${y}`}>
          <BoxPart position={[0, y, 0]} dimensions={[6.1 - index * 0.45, 0.3, 0.38]} color="#3d5877" />
          {[-1, 1].map((side) => (
            <BoxPart key={`network-arm-${side}`} position={[side * (2.4 - index * 0.18), y + 0.55, 0]} dimensions={[0.2, 1.1, 0.2]} color="#506a88" />
          ))}
          <NeonStrip position={[-2.95 + index * 0.22, y, 0.24]} dimensions={[0.12, 0.12, 0.1]} color={index % 2 === 0 ? "#68e8ed" : "#a275f7"} />
          <NeonStrip position={[2.95 - index * 0.22, y, 0.24]} dimensions={[0.12, 0.12, 0.1]} color={index % 2 === 0 ? "#ff536d" : "#68e8ed"} />
        </group>
      ))}
      {[-1, 1].map((side) => (
        <group key={`network-dish-${side}`} position={[side * 2.25, 23.6, 0]} rotation={[0, 0, side * 0.22]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <sphereGeometry args={[0.95, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#9aacc1" metalness={0.7} roughness={0.32} side={2} />
          </mesh>
          <RoundTower position={[0, -0.75, 0]} radius={0.07} height={1.5} color="#8195aa" radialSegments={6} />
        </group>
      ))}
      <WindowGrid position={[0, 4.2, 0.84]} columns={2} rows={5} width={1.25} height={6.5} color="#72c8ef" />
      <Signage label="NETWORK" position={[0, 1.5, 3.2]} width={4.2} color="#7bdcf4" fontSize={0.68} />
    </LandmarkShell>
  );
}
