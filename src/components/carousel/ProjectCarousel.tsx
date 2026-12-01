import { useState, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "../../types/content";
import { ProjectCard } from "../projects/ProjectCard";

export function ProjectCarousel({
  projects,
}: {
  projects: readonly Project[];
}) {
  const multiple = projects.length > 1;
  const [container, api] = useEmblaCarousel({
    active: multiple,
    align: "start",
  });
  const [availability, setAvailability] = useState({
    previous: false,
    next: false,
  });

  useEffect(() => {
    if (!api || !multiple) return;
    const update = () =>
      setAvailability({
        previous: api.canScrollPrev(),
        next: api.canScrollNext(),
      });
    update();
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api, multiple]);

  return (
    <div className="project-carousel">
      {multiple && (
        <div className="carousel-controls">
          <button
            className="icon-control"
            type="button"
            aria-label="Projeto anterior"
            disabled={!availability.previous}
            onClick={() => api?.scrollPrev()}
          >
            <ArrowLeft size={20} />
          </button>
          <button
            className="icon-control"
            type="button"
            aria-label="Próximo projeto"
            disabled={!availability.next}
            onClick={() => api?.scrollNext()}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      )}
      <div ref={container} className="project-carousel-viewport">
        <div className="project-carousel-track" data-multiple={multiple}>
          {projects.map((project) => (
            <div className="project-slide" key={project.slug}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
