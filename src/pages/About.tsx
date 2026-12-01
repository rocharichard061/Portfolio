import {
  BookOpen,
  BookOpenText,
  CodeXml,
  Dumbbell,
  Focus,
  Lightbulb,
  Repeat2,
  ScanLine,
  CircleDot,
} from "lucide-react";
import { Metadata } from "../components/layout/Metadata";
import { PageIntro } from "../components/layout/PageIntro";
import { ProfileMark } from "../components/ui/ProfileMark";
import { SectionHeading } from "../components/ui/SectionHeading";
import { TechnicalContent } from "../sections/TechnicalContent/TechnicalContent";
import { copy } from "../config/pt-BR";

const interestIcons = [CircleDot, Dumbbell, CodeXml, BookOpenText];
const valueIcons = [ScanLine, Repeat2, Focus, Lightbulb];

export default function About() {
  return (
    <>
      <Metadata
        title="Sobre mim"
        description="Saiba mais sobre Richard Rocha, sua formação em Engenharia de Software, interesses e valores."
        path="/about"
      />
      <PageIntro
        title="Sobre mim"
        description="Engenharia de software, dentro e fora do código."
        icon={<BookOpen size={31} />}
      />
      <section className="shell biography">
        <ProfileMark />
        <div>
          <h2>{copy.about.greeting}</h2>
          {copy.about.biography.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      <TechnicalContent />
      <section className="shell section-block">
        <SectionHeading title="Fora do código" />
        <ul className="interest-grid">
          {copy.bento.interests.map((interest, index) => {
            const Icon = interestIcons[index]!;
            return (
              <li key={interest}>
                <Icon size={48} strokeWidth={1.25} aria-hidden="true" />
                <span>{interest.split(" ").slice(0, -1).join(" ")}</span>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="shell section-block">
        <SectionHeading title="Meus valores" />
        <ul className="value-grid">
          {copy.about.values.map(([label, description], index) => {
            const Icon = valueIcons[index]!;
            return (
              <li key={label}>
                <Icon size={27} aria-hidden="true" />
                <h3>{label}</h3>
                <p>{description}</p>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
