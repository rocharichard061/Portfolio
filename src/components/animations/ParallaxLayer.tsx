import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";

export function ParallaxLayer({
  children,
  distance = 24,
  className,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const target = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return (
    <div ref={target} className={className}>
      <motion.div
        className="parallax-inner"
        style={reduce ? undefined : { y }}
        data-parallax
      >
        {children}
      </motion.div>
    </div>
  );
}
