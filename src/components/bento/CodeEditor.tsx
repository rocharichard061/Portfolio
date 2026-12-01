import { useInView } from "motion/react";
import { useRef, type CSSProperties } from "react";

const javaToken =
  /("(?:[^"\\]|\\.)*"|\b(?:public|class|return|void|if|new|throw|this)\b|\b[A-Z][A-Za-z]+\b|\b\d+\b)/g;
const keywords = new Set([
  "public",
  "class",
  "return",
  "void",
  "if",
  "new",
  "throw",
  "this",
]);

function highlight(line: string) {
  return line.split(javaToken).map((fragment, index) => {
    if (!fragment) return null;
    if (index % 2 === 0) return fragment;
    const token = fragment.startsWith('"')
      ? "string"
      : keywords.has(fragment)
        ? "keyword"
        : /^\d/.test(fragment)
          ? "number"
          : "type";
    return (
      <span key={index} className={`token-${token}`}>
        {fragment}
      </span>
    );
  });
}

export function CodeEditor({
  source,
  filename,
  animate = false,
}: {
  source: string;
  filename: string;
  animate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.35 });
  let delay = 120;
  return (
    <div
      ref={ref}
      className="code-editor"
      data-typing={animate ? (visible ? "true" : "waiting") : undefined}
    >
      <div className="editor-chrome">
        <span className="editor-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{filename}</span>
        <span className="editor-language">Java</span>
      </div>
      <pre aria-label={`Código em ${filename}`} tabIndex={0}>
        <code>
          {source.split("\n").map((line, index) => {
            const style = {
              "--typing-delay": `${delay}ms`,
              "--steps": Math.max(1, line.length),
              "--typing-time": `${line.length * 21}ms`,
            } as CSSProperties;
            delay += Math.max(100, line.length * 21);
            return (
              <span className="code-line" style={style} key={index}>
                <span aria-hidden="true" className="line-number">
                  {index + 1}
                </span>
                <span className="line-source">{highlight(line) || " "}</span>
                {"\n"}
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
