import { ArrowUpRight, GraduationCap, Shapes } from "lucide-react";
import { Link } from "react-router";
import { BentoCard } from "../../components/bento/BentoCard";
import { CodeEditor } from "../../components/bento/CodeEditor";
import { RotatingText } from "../../components/bento/RotatingText";
import { ParallaxLayer } from "../../components/animations/ParallaxLayer";
import { ProfileMark } from "../../components/ui/ProfileMark";
import { TechnologyCarousel } from "../../components/carousel/TechnologyCarousel";
import { profile } from "../../config/profile";
import { copy } from "../../config/pt-BR";
import { snippets } from "../../data/projects";

export function BentoGrid() {
  return (
    <section className="bento shell" aria-label="Sobre Richard">
      <BentoCard className="bento-profile">
        <div>
          <h2>{copy.bento.introduction}</h2>
          <Link to="/about" className="text-link">
            Sobre mim <ArrowUpRight size={17} />
          </Link>
        </div>
        <ParallaxLayer className="profile-orbits" distance={32}>
          <ProfileMark />
        </ParallaxLayer>
      </BentoCard>
      <BentoCard className="bento-education">
        <div>
          <p className="technical-label">Formação</p>
          <h3>{profile.education}</h3>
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
          <h3>{copy.bento.inspiration}</h3>
        </div>
        <CodeEditor source={snippets.profile} filename="Richard.java" animate />
      </BentoCard>
      <BentoCard className="bento-focus">
        <TechnologyCarousel />
        <h3>{copy.bento.focus}</h3>
      </BentoCard>
      <BentoCard className="bento-interests">
        <div>
          <h3>Também gosto de...</h3>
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
