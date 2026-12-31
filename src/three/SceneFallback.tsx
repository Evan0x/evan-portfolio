type SceneFallbackProps = {
  reason?: "unsupported" | "error";
};

export function SceneFallback({ reason = "unsupported" }: SceneFallbackProps) {
  const message = reason === "error"
    ? "3D preview could not start. The portfolio remains available."
    : "3D preview is unavailable on this device. The portfolio remains available.";

  return (
    <div className="scene-fallback" role="status">
      <span className="scene-fallback__message">{message}</span>
    </div>
  );
}
