import type { ReactNode } from "react";
import { AnimatedText } from "../animations/AnimatedText";

export function PageIntro({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <header className="page-intro shell">
      <div className="page-emblem" aria-hidden="true">
        {icon}
      </div>
      <AnimatedText lines={[title]} className="display-title" />
      <p>{description}</p>
    </header>
  );
}
