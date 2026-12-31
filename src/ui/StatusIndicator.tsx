import type { HTMLAttributes } from "react";

type StatusIndicatorProps = HTMLAttributes<HTMLSpanElement> & {
  status: "online" | "standby" | "offline";
  label?: string;
};

export function StatusIndicator({ status, label, className = "", ...props }: StatusIndicatorProps) {
  return (
    <span className={`status-indicator status-indicator--${status} ${className}`.trim()} {...props}>
      <span aria-hidden="true" className="status-indicator__dot" />
      <span>{label ?? status}</span>
    </span>
  );
}
