import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useInView } from "motion/react";
import { useRef, type PointerEvent } from "react";
import { AnimatedText } from "../../components/animations/AnimatedText";
import { ParallaxLayer } from "../../components/animations/ParallaxLayer";
import { copy } from "../../config/pt-BR";
import { profile } from "../../config/profile";

const orbitArtwork = {
  src: "/images/hero/technology-orbit-reference.webp",
  width: 1536,
  height: 1024,
  fadeEdges: true,
};

function TechnologyOrbit() {
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame);

  function tiltImage(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;

    const { clientX, clientY, currentTarget } = event;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;

    currentTarget.style.setProperty("--hero-orbit-rotate-x", `${-y * 4}deg`);
    currentTarget.style.setProperty("--hero-orbit-rotate-y", `${x * 4}deg`);
  }

  function resetTilt(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--hero-orbit-rotate-x");
    event.currentTarget.style.removeProperty("--hero-orbit-rotate-y");
  }

  return (
    <div
      ref={frame}
      className="hero-orbit"
      data-running={visible}
      onPointerMove={tiltImage}
      onPointerLeave={resetTilt}
    >
      <img
        className="hero-orbit-image"
        src={orbitArtwork.src}
        alt="Ilustração de engenharia de software com tecnologias de back-end em órbita"
        width={orbitArtwork.width}
        height={orbitArtwork.height}
        data-fade-edges={orbitArtwork.fadeEdges || undefined}
        fetchPriority="high"
      />
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero shell" aria-label="Apresentação">
      <div className="hero-copy">
        <p className="hero-greeting">{copy.hero.greeting}</p>
        <AnimatedText
          lines={copy.hero.title}
          className="display-title hero-title"
        />
        <p className="hero-subtitle">{copy.hero.subtitle}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projetos">
            Ver projetos <ArrowDown size={16} />
          </a>
          <a className="text-link" href={profile.github}>
            <img
              src="/icons/technologies/github.svg"
              alt=""
              width={18}
              height={18}
            />{" "}
            GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <ParallaxLayer distance={25} className="hero-visual">
        <TechnologyOrbit />
      </ParallaxLayer>
    </section>
  );
}
