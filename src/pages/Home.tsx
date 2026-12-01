import { Metadata } from "../components/layout/Metadata";
import { Hero } from "../sections/Hero/Hero";
import { BentoGrid } from "../sections/BentoGrid/BentoGrid";
import { FeaturedProjects } from "../sections/FeaturedProjects/FeaturedProjects";
import { TechnicalContent } from "../sections/TechnicalContent/TechnicalContent";
import { TechStack } from "../sections/TechStack/TechStack";

export default function Home() {
  return (
    <>
      <Metadata
        title="Java Back-end e Engenharia de Software"
        description="Portfólio de Richard Rocha, estudante de Engenharia de Software com foco em Java back-end, APIs REST e arquitetura de software."
        path="/"
      />
      <Hero />
      <BentoGrid />
      <div className="home-lower">
        <TechnicalContent />
        <FeaturedProjects />
        <TechStack />
      </div>
    </>
  );
}
