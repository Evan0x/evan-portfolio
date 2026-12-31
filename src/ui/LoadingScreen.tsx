import { HUDLabel } from "./HUDLabel";

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message = "Preparing interface" }: LoadingScreenProps) {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div>
        <p className="loading-screen__mark">NEO<span>{"//"}</span>CITY</p>
        <HUDLabel>{message}</HUDLabel>
        <div aria-hidden="true" className="loading-screen__line" />
      </div>
    </div>
  );
}
