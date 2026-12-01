import type { ProjectPreviewImage } from "../../types/content";
import { ParallaxLayer } from "../animations/ParallaxLayer";

export function ProjectPreview({ image }: { image: ProjectPreviewImage }) {
  return (
    <figure className="project-preview">
      <ParallaxLayer distance={20} className="project-preview-layer">
        <img
          className="project-preview-image"
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
        />
      </ParallaxLayer>
      <figcaption className="technical-label project-preview-caption">
        {image.caption}
      </figcaption>
    </figure>
  );
}
