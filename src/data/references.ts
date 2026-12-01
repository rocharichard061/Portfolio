import type { StudyReference } from "../types/content";

export const studyReferences: readonly StudyReference[] = [
  {
    topic: "Spring Framework",
    title: "Transaction Management",
    publisher: "Spring",
    url: "https://docs.spring.io/spring-framework/reference/data-access/transaction.html",
  },
  {
    topic: "Spring Boot",
    title: "Spring Boot Reference",
    publisher: "Spring",
    url: "https://docs.spring.io/spring-boot/reference/",
  },
  {
    topic: "Arquitetura",
    title: "Hexagonal Architecture",
    publisher: "Alistair Cockburn",
    url: "https://alistair.cockburn.us/hexagonal-architecture",
  },
  {
    topic: "Banco de dados",
    title: "Transaction Isolation",
    publisher: "PostgreSQL",
    url: "https://www.postgresql.org/docs/current/transaction-iso.html",
  },
  {
    topic: "Concorrência",
    title: "java.util.concurrent",
    publisher: "Oracle",
    url: "https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/concurrent/package-summary.html",
  },
  {
    topic: "Sistemas distribuídos",
    title: "Timeouts, retries, and backoff with jitter",
    publisher: "AWS Builders’ Library",
    url: "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter",
  },
  {
    topic: "Engenharia de software",
    title: "Code Review Developer Guide",
    publisher: "Google",
    url: "https://google.github.io/eng-practices/review/",
  },
  {
    topic: "Segurança de APIs",
    title: "REST Security Cheat Sheet",
    publisher: "OWASP",
    url: "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
  },
];
