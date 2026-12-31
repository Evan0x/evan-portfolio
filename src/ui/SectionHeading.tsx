import type { ReactNode } from "react";

import { HUDLabel } from "./HUDLabel";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  id?: string;
}

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <HUDLabel>{eyebrow}</HUDLabel>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
