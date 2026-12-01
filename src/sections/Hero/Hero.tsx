import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Database,
  Layers3,
} from "lucide-react";
import { AnimatedText } from "../../components/animations/AnimatedText";
import { ParallaxLayer } from "../../components/animations/ParallaxLayer";
import { copy } from "../../config/pt-BR";
import { profile } from "../../config/profile";

function EngineeringFigure() {
  return (
    <div
      className="engineering-figure"
      role="img"
      aria-label="Ilustração de um sistema back-end em três camadas: API REST, domínio e persistência"
    >
      <div className="figure-index" aria-hidden="true">
        <span>java / spring</span>
        <span>back-end</span>
      </div>
      <div className="figure-diagram">
        <div className="node node-top">
          <Braces size={24} />
          <span>API REST</span>
        </div>
        <div className="node-connector" />
        <div className="node node-center">
          <Layers3 size={24} />
          <span>Domínio</span>
        </div>
        <div className="node-connector" />
        <div className="node node-bottom">
          <Database size={21} />
          <span>Persistência</span>
        </div>
      </div>
      <div className="figure-footer" aria-hidden="true">
        <span>{profile.name}</span>
        <span>Java Back-end</span>
      </div>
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
        <EngineeringFigure />
      </ParallaxLayer>
    </section>
  );
}
