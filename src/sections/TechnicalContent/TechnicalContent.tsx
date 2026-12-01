import { ArrowUpRight, BookOpen } from "lucide-react";
import { ScrollReveal } from "../../components/animations/ScrollReveal";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { copy } from "../../config/pt-BR";
import { studyReferences } from "../../data/references";

export function TechnicalContent() {
  return (
    <section
      className="shell section-block technical-content"
      aria-label="Referências de estudo"
    >
      <SectionHeading
        title={copy.reading}
        description="Referências de estudo selecionadas."
      />
      <ScrollReveal>
        <ul className="reading-list">
          {studyReferences.map((item) => (
            <li key={item.url}>
              <a href={item.url}>
                <BookOpen
                  size={19}
                  className="reading-icon"
                  aria-hidden="true"
                />
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.publisher} · {item.topic}
                  </p>
                </div>
                <ArrowUpRight
                  size={19}
                  className="reading-arrow"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  );
}
