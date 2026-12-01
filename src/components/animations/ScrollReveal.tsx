import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { ease } from "./motionTokens";

export function ScrollReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0.82, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduced ? 0 : 0.45, ease }}
    >
      {children}
    </motion.div>
  );
}
