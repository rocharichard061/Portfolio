import type { Technology } from "../../types/content";

export function TechnologyIcon({
  technology,
  eager = false,
}: {
  technology: Technology;
  eager?: boolean;
}) {
  const file = technology.icon;
  const image = file && (file.includes(".") ? file : `${file}.svg`);
  return image ? (
    <img
      src={`/icons/technologies/${image}`}
      alt=""
      width={42}
      height={42}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  ) : (
    <span className="technology-wordmark" aria-hidden="true">
      {technology.mark ?? technology.name}
    </span>
  );
}
