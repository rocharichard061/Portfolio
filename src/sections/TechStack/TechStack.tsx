import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { TechnologyIcon } from "../../components/ui/TechnologyIcon";
import { copy } from "../../config/pt-BR";
import { technologyGroups } from "../../data/technologies";

export function TechStack() {
  return (
    <section className="shell section-block tech-stack">
      <SectionHeading title={copy.stack} />
      <div className="technology-grid">
        {technologyGroups.map(({ title, items }) => (
          <section className="technology-group" key={title}>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => (
                <li key={item.id}>
                  <a href={item.url} className="technology-link">
                    <TechnologyIcon technology={item} />
                    <span>
                      <strong>{item.name}</strong>
                      <small>{item.description}</small>
                    </span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
