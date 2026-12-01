import type { Project } from "../types/content";

export const minibank = {
  slug: "minibank",
  name: "MiniBank API",
  category: "Back-end Engineering",
  type: "Banking REST API",
  status: "Em desenvolvimento",
  role: "Desenvolvedor back-end",
  year: 2026,
  summary:
    "API bancária em Java e Spring Boot, com regras de domínio e persistência relacional em PostgreSQL.",
  repository: "https://github.com/rocharichard061/minibank-api",
  preview: {
    src: "/images/projects/minibank-preview.png",
    alt: "Smartphone com a tela inicial do MiniBank, exibindo saldo e movimentações ilustrativas.",
    caption: "Protótipo de interface",
    width: 1404,
    height: 1536,
  },
  technologies: [
    "java",
    "spring-boot",
    "postgresql",
    "spring-data",
    "hibernate",
    "flyway",
    "docker",
    "maven",
  ],
} satisfies Project;

export const projects: readonly Project[] = [minibank];

export const minibankSource = {
  commit: "e00e85a810c1b3f639578d4c5e2c6545ea409463",
  domain: "src/main/java/com/minibank/api/domain/Conta.java",
  migration: "src/main/resources/db/migration/V1__create_contas.sql",
};

export const snippets = {
  profile:
    'public class Richard {\n\n    public String purpose() {\n        return "Build. Learn. Evolve.";\n    }\n}',
  minibank:
    'public void sacar(BigDecimal valor) {\n    BigDecimal valorValidado = validarValorMonetario(valor);\n\n    if (valorValidado.compareTo(this.saldo) > 0) {\n        throw new IllegalArgumentException("Saldo insuficiente");\n    }\n\n    this.saldo = this.saldo.subtract(valorValidado);\n}',
};
