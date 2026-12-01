import type { Technology } from "../types/content";

export const technologyGroups = [
  {
    title: "Back-end",
    items: [
      {
        id: "java",
        name: "Java",
        icon: "java",
        description: "Linguagem principal para desenvolvimento back-end.",
        url: "https://dev.java/learn/",
      },
      {
        id: "spring",
        name: "Spring Framework",
        icon: "spring",
        description: "Injeção de dependências e infraestrutura de aplicação.",
        url: "https://docs.spring.io/spring-framework/reference/",
      },
      {
        id: "spring-boot",
        name: "Spring Boot",
        icon: "spring",
        description: "Configuração e desenvolvimento de APIs REST.",
        url: "https://docs.spring.io/spring-boot/reference/",
      },
      {
        id: "spring-data",
        name: "Spring Data JPA",
        icon: "spring",
        description: "Repositórios e acesso relacional com JPA.",
        url: "https://docs.spring.io/spring-data/jpa/reference/",
      },
      {
        id: "hibernate",
        name: "Hibernate",
        icon: "hibernate",
        description: "Mapeamento objeto-relacional e persistência JPA.",
        url: "https://hibernate.org/orm/documentation/",
      },
      {
        id: "maven",
        name: "Apache Maven",
        icon: "maven",
        description: "Build e gerenciamento de dependências.",
        url: "https://maven.apache.org/guides/",
      },
      {
        id: "mapstruct",
        name: "MapStruct",
        icon: "mapstruct.png",
        description: "Geração de mapeadores Java durante o build.",
        url: "https://mapstruct.org/documentation/reference-guide/",
      },
    ],
  },
  {
    title: "Banco de dados",
    items: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        icon: "postgresql",
        description: "Banco de dados relacional.",
        url: "https://www.postgresql.org/docs/",
      },
      {
        id: "flyway",
        name: "Flyway",
        icon: "flyway",
        description: "Migrações versionadas do banco.",
        url: "https://documentation.red-gate.com/flyway",
      },
      {
        id: "sql",
        name: "SQL",
        mark: "SQL",
        description: "Consultas, restrições e modelagem relacional.",
        url: "https://www.postgresql.org/docs/current/tutorial-sql.html",
      },
    ],
  },
  {
    title: "Ferramentas e DevOps",
    items: [
      {
        id: "docker",
        name: "Docker",
        icon: "docker",
        description: "Contêineres para ambientes de desenvolvimento.",
        url: "https://docs.docker.com/",
      },
      {
        id: "git",
        name: "Git",
        icon: "git",
        description: "Versionamento de código-fonte.",
        url: "https://git-scm.com/docs",
      },
      {
        id: "github",
        name: "GitHub",
        icon: "github",
        description: "Repositórios e colaboração.",
        url: "https://docs.github.com/pt",
      },
      {
        id: "intellij",
        name: "IntelliJ IDEA",
        icon: "intellij",
        description: "IDE para o ecossistema JVM.",
        url: "https://www.jetbrains.com/help/idea/",
      },
      {
        id: "linux",
        name: "Linux",
        icon: "linux",
        description: "Ambiente de desenvolvimento e linha de comando.",
        url: "https://docs.kernel.org/",
      },
      {
        id: "postman",
        name: "Postman",
        icon: "postman",
        description: "Exploração e teste manual de APIs HTTP.",
        url: "https://learning.postman.com/docs/introduction/overview/",
      },
    ],
  },
  {
    title: "Tecnologias em aprofundamento",
    items: [
      {
        id: "spring-security",
        name: "Spring Security",
        icon: "spring",
        description: "Autenticação e autorização em aplicações Spring.",
        url: "https://docs.spring.io/spring-security/reference/",
      },
      {
        id: "junit",
        name: "JUnit",
        icon: "junit",
        description: "Testes automatizados no ecossistema Java.",
        url: "https://docs.junit.org/current/user-guide/",
      },
      {
        id: "mockito",
        name: "Mockito",
        icon: "mockito.png",
        description: "Isolamento de dependências em testes unitários.",
        url: "https://site.mockito.org/",
      },
      {
        id: "githubactions",
        name: "GitHub Actions",
        icon: "githubactions",
        description: "Automação de build e integração contínua.",
        url: "https://docs.github.com/actions",
      },
      {
        id: "redis",
        name: "Redis",
        icon: "redis",
        description: "Estruturas de dados em memória e cache.",
        url: "https://redis.io/docs/latest/",
      },
      {
        id: "aws",
        name: "AWS",
        icon: "aws",
        description: "Fundamentos de serviços em nuvem.",
        url: "https://docs.aws.amazon.com/",
      },
    ],
  },
] as const satisfies readonly { title: string; items: readonly Technology[] }[];

export const technologies: readonly Technology[] = technologyGroups.flatMap(
  ({ items }) => [...items],
);
export const marqueeIds = [
  "java",
  "spring",
  "postgresql",
  "docker",
  "maven",
  "git",
  "intellij",
  "hibernate",
  "flyway",
  "linux",
  "github",
  "postman",
];
