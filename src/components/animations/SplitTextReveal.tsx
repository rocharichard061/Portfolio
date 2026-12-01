import { motion, useReducedMotion } from "motion/react";
import { ease, enterDuration } from "./motionTokens";

export function SplitTextReveal({
  text,
  delay = 0,
}: {
  text: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) return text;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="split-copy" data-split-reveal>
        {text.split(" ").map((word, index) => (
          <span className="split-word" key={index}>
            <motion.span
              initial={{ y: "110%", opacity: 0, filter: "blur(5px)" }}
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              transition={{
                duration: enterDuration,
                ease,
                delay: delay + index * 0.031,
              }}
            >
              {word}
            </motion.span>
            {index < text.split(" ").length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </>
  );
}
