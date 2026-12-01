import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { ease } from "./motionTokens";

export function PageTransition({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0.65, y: 7 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.26, ease }}
    >
      {children}
    </motion.div>
  );
}
