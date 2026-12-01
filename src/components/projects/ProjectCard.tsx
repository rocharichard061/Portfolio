import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import type { Project } from "../../types/content";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card-copy">
        <p className="technical-label">{project.category}</p>
        <h3>
          <Link to={`/works/${project.slug}`}>{project.name}</Link>
        </h3>
        <p>{project.summary}</p>
        <p className="project-state">
          {project.status} · {project.year}
        </p>
        <Link to={`/works/${project.slug}`} className="button button-primary">
          Ver estudo de caso <ArrowUpRight size={16} />
        </Link>
      </div>
      {project.preview && <ProjectPreview image={project.preview} />}
    </article>
  );
}
