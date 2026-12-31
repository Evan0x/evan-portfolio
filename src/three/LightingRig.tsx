import { cityConfig } from "@/config/city/cityConfig";
import { cinematicQualityProfiles } from "@/config/rendering/cinematicQuality";
import { useExperienceStore } from "@/state/useExperienceStore";

export function LightingRig() {
  const quality = useExperienceStore((state) => state.cinematicQuality);
  const qualityProfile = cinematicQualityProfiles[quality];
  const preset = cityConfig.lightingPresets[cityConfig.activeLightingPreset];
  const { key, ambient, accent } = preset;

  return (
    <>
      <color attach="background" args={[preset.background]} />
      <fog attach="fog" args={[preset.fog.color, qualityProfile.fogNear, qualityProfile.fogFar]} />
      <ambientLight color={ambient.color} intensity={ambient.intensity} />
      <directionalLight color={key.color} intensity={key.intensity} position={[key.position.x, key.position.y, key.position.z]} />
      <pointLight color={accent.color} intensity={accent.intensity} distance={accent.distance} position={[accent.position.x, accent.position.y, accent.position.z]} />
    </>
  );
}
