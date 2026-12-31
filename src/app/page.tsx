import { SceneMount } from "@/three/SceneMount";
import { HUDShell } from "@/ui/HUDShell";

export default function HomePage() {
  return <HUDShell background={<SceneMount />} />;
}
