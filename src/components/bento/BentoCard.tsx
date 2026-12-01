import type { ReactNode } from "react";

export function BentoCard({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return <article className={`bento-card ${className}`}>{children}</article>;
}
