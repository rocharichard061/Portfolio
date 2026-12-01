import { SplitTextReveal } from "./SplitTextReveal";

export function AnimatedText({
  lines,
  className,
}: {
  lines: readonly string[];
  className?: string;
}) {
  return (
    <h1 className={className}>
      {lines.map((line, index) => (
        <span className="title-line" key={line}>
          <SplitTextReveal text={line} delay={index * 0.18} />
        </span>
      ))}
    </h1>
  );
}
