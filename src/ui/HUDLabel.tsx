import type { HTMLAttributes } from "react";

export function HUDLabel({ className = "", ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={`hud-label ${className}`.trim()} {...props} />;
}
