import { GraduationCap, Shapes } from "lucide-react";
import { BentoCard } from "../../components/bento/BentoCard";
import { CodeEditor } from "../../components/bento/CodeEditor";
import { RotatingText } from "../../components/bento/RotatingText";
import { TechnologyCarousel } from "../../components/carousel/TechnologyCarousel";
import { profile } from "../../config/profile";
import { copy } from "../../config/pt-BR";
import { snippets } from "../../data/projects";

export function BentoGrid() {
  return (
    <section className="bento shell" aria-label="Sobre Richard">
      <BentoCard className="bento-education">
        <div>
          <p className="technical-label">Formação</p>
          <h2>{profile.education}</h2>
          <p>{copy.bento.education}</p>
        </div>
        <GraduationCap
          className="education-graphic"
          size={55}
          strokeWidth={1.4}
          aria-hidden="true"
        />
      </BentoCard>
      <BentoCard className="bento-code">
        <div>
          <p className="technical-label">O que me inspira?</p>
          <h2>{copy.bento.inspiration}</h2>
        </div>
        <CodeEditor source={snippets.profile} filename="Richard.java" animate />
      </BentoCard>
      <BentoCard className="bento-focus">
        <TechnologyCarousel />
        <h2>{copy.bento.focus}</h2>
      </BentoCard>
      <BentoCard className="bento-interests">
        <div>
          <h2>Também gosto de...</h2>
          <RotatingText items={copy.bento.interests} />
        </div>
        <Shapes
          size={102}
          strokeWidth={0.55}
          className="interest-graphic"
          aria-hidden="true"
        />
      </BentoCard>
    </section>
  );
}
