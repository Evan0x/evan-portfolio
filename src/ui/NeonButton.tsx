import type { ButtonHTMLAttributes } from "react";

type NeonButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "electric" | "quiet";
};

export function NeonButton({
  variant = "electric",
  className = "",
  type = "button",
  ...props
}: NeonButtonProps) {
  return (
    <button
      type={type}
      className={`neon-button ${variant === "quiet" ? "neon-button--quiet" : ""} ${className}`.trim()}
      {...props}
    />
  );
}
