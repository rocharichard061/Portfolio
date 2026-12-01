import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { ProjectCarousel } from "../../components/carousel/ProjectCarousel";
import { copy } from "../../config/pt-BR";
import { projects } from "../../data/projects";

export function FeaturedProjects() {
  return (
    <section id="projetos" className="shell section-block featured-projects">
      <SectionHeading
        title={copy.projects}
        description="Engenharia de software na prática."
        action={
          <Link to="/works" className="text-link">
            Todos os projetos <ArrowUpRight size={17} />
          </Link>
        }
      />
      <ProjectCarousel projects={projects} />
    </section>
  );
}
