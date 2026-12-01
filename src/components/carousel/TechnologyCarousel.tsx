import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { technologies, marqueeIds } from "../../data/technologies";
import { TechnologyIcon } from "../ui/TechnologyIcon";
import { InfiniteMarquee } from "./InfiniteMarquee";

const items = marqueeIds.map((id) => {
  const tech = technologies.find((technology) => technology.id === id)!;
  return (
    <span className="marquee-icon" title={tech.name}>
      <TechnologyIcon technology={tech} eager />
      <span className="sr-only">{tech.name}</span>
    </span>
  );
});

export function TechnologyCarousel() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="technology-carousel">
      <div className="technology-carousel-header">
        <span className="technical-label">Minha stack</span>
        <button
          type="button"
          className="marquee-control icon-control"
          aria-label={
            paused ? "Retomar animação da stack" : "Pausar animação da stack"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>
      <InfiniteMarquee items={items} paused={paused} />
    </div>
  );
}
