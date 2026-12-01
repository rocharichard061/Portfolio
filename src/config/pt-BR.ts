import { profile } from "./profile";

export const copy = {
  locale: "pt-BR",
  hero: {
    greeting: `Olá, eu sou ${profile.name} 👋`,
    title: ["Desenvolvo software", "e soluções back-end."],
    subtitle:
      "Estudante de Engenharia de Software | Java Back-end | Arquitetura de Software",
  },
  bento: {
    introduction: "Engenharia de software com paixão por aprender.",
    education:
      "Desenvolvimento back-end, arquitetura e fundamentos da computação.",
    inspiration: "Construir sistemas confiáveis que resolvem problemas reais.",
    focus: "Foco em código limpo, APIs confiáveis e arquitetura de software.",
    interests: ["Basquete 🏀", "Academia 🏋️", "Tecnologia 💻", "Aprender 📚"],
  },
  about: {
    greeting: `Olá! Eu sou ${profile.name} 👋`,
    biography: [
      "Sou estudante de Engenharia de Software e tenho interesse em desenvolvimento Java back-end, arquitetura de software e construção de sistemas confiáveis.",
      "Acredito que desenvolver software vai além de escrever código. Envolve compreender problemas, tomar decisões técnicas conscientes e construir soluções que possam evoluir com qualidade.",
      "Atualmente, estou aprofundando meus conhecimentos no ecossistema Spring e desenvolvendo projetos que me desafiam a aplicar conceitos de engenharia na prática.",
      "Meu objetivo é crescer profissionalmente como engenheiro de software, contribuindo para projetos reais e aprendendo continuamente com pessoas mais experientes.",
    ],
    values: [
      ["Simplicidade", "Clareza acima da complexidade."],
      ["Consistência", "Evolução através da prática."],
      ["Qualidade", "Software confiável e sustentável."],
      ["Curiosidade", "Aprender continuamente."],
    ],
  },
  projects: "Projetos",
  reading: "O que estou aprendendo atualmente...",
  stack: "O que eu uso",
  contact: "Vamos conversar.",
};
