/** Three.js WebGLRenderer requires WebGL 2. Run this only in the browser. */
export function canUseWebGL2(): boolean {
  if (typeof document === "undefined") return false;

  try {
    const probe = document.createElement("canvas");
    const context = probe.getContext("webgl2");
    if (!context) return false;

    // Release the throwaway context before R3F creates its own canvas.
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}
