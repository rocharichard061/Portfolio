import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

export function InfiniteMarquee({
  items,
  paused = false,
  speed = 50,
}: {
  items: readonly ReactNode[];
  paused?: boolean;
  speed?: number;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLUListElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; time: number } | null>(null);
  const visible = useInView(viewport);
  const reduced = useReducedMotion();

  useEffect(() => {
    const first = group.current;
    const node = track.current;
    if (!first || !node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry)
        node.style.setProperty(
          "--marquee-time",
          `${entry.borderBoxSize[0]!.inlineSize / speed}s`,
        );
    });
    observer.observe(first);
    return () => observer.disconnect();
  }, [speed]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch") return;
    const animation = track.current?.getAnimations()[0];
    if (typeof animation?.currentTime !== "number") return;
    const element = event.currentTarget;
    element.setPointerCapture(event.pointerId);
    element.dataset.dragging = "true";
    drag.current = { x: event.clientX, time: animation.currentTime };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const animation = track.current?.getAnimations()[0];
    const duration = animation?.effect?.getComputedTiming().duration;
    if (!animation || typeof duration !== "number" || duration <= 0) return;
    const next =
      drag.current.time + ((drag.current.x - event.clientX) / speed) * 1000;
    animation.currentTime = ((next % duration) + duration) % duration;
  }

  function stopDrag(event: PointerEvent<HTMLDivElement>) {
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
  }

  return (
    <div
      className="marquee"
      ref={viewport}
      aria-label="Tecnologias em uso"
      role="region"
      tabIndex={reduced ? 0 : undefined}
      data-running={visible && !paused}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      onLostPointerCapture={stopDrag}
    >
      <div className="marquee-track" ref={track} data-marquee-track>
        <ul ref={group} className="marquee-group">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <ul className="marquee-group" aria-hidden="true">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
