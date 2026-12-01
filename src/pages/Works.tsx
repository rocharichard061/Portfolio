import { FolderOpen } from "lucide-react";
import { Metadata } from "../components/layout/Metadata";
import { PageIntro } from "../components/layout/PageIntro";
import { ProjectCard } from "../components/projects/ProjectCard";
import { projects } from "../data/projects";

export default function Works() {
  return (
    <>
      <Metadata
        title="Projetos"
        description="Projetos autorais de desenvolvimento back-end, incluindo MiniBank API."
        path="/works"
      />
      <PageIntro
        title="Projetos"
        description="Projetos autorais e estudos de engenharia back-end."
        icon={<FolderOpen size={31} />}
      />
      <section className="shell works-list" aria-label="Projetos autorais">
        {projects.map((project) => (
          <ProjectCard project={project} key={project.slug} />
        ))}
      </section>
    </>
  );
}
