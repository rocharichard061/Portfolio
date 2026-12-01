import { ArrowDown, Braces, Database, GitBranch } from "lucide-react";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { CodeEditor } from "../bento/CodeEditor";
import { snippets } from "../../data/projects";
import type { Project } from "../../types/content";

export function ProjectArt({ project }: { project: Project }) {
  return (
    <figure className="project-art">
      <ParallaxLayer distance={20} className="project-art-layer">
        <div className="art-package">
          <span>
            <GitBranch size={15} /> {project.slug}-api
          </span>
          <span>com.minibank.api</span>
        </div>
        <CodeEditor source={snippets.minibank} filename="Conta.java" />
        <div className="art-schema">
          <span>
            <Braces size={16} /> Conta
          </span>
          <ArrowDown size={14} aria-hidden="true" />
          <span>
            <Database size={16} /> contas
          </span>
        </div>
      </ParallaxLayer>
      <figcaption className="sr-only">
        Método de saque de Conta.java, pacote Java e tabela contas do MiniBank.
      </figcaption>
    </figure>
  );
}
