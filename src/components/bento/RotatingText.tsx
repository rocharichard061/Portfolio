import { useInView } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";

export function RotatingText({ items }: { items: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const [paused, setPaused] = useState(false);
  return (
    <div ref={ref} className="rotating-text" data-visible={visible && !paused}>
      <ul className="rotating-readable">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <button
        className="rotation-control icon-control"
        type="button"
        aria-label={
          paused
            ? "Retomar rotação de interesses"
            : "Pausar rotação de interesses"
        }
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
      <div className="rotating-window" aria-hidden="true">
        <div className="rotating-track">
          {[...items, items[0]].map((item, index) => (
            <div key={index}>{item}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
