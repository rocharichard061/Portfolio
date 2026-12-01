import { ArrowLeft, ArrowUpRight, Braces } from "lucide-react";
import { Link } from "react-router";
import { Metadata } from "../components/layout/Metadata";
import { PageIntro } from "../components/layout/PageIntro";
import { ProjectArt } from "../components/projects/ProjectArt";
import { TechnologyIcon } from "../components/ui/TechnologyIcon";
import { minibank, minibankSource } from "../data/projects";
import { technologies } from "../data/technologies";

const source = `${minibank.repository}/blob/${minibankSource.commit}`;
const fields = [
  ["id", "UUID", "Chave primária"],
  ["titular", "VARCHAR(150)", "Obrigatório, não pode estar em branco"],
  ["email", "VARCHAR(255)", "Índice único em LOWER(email)"],
  [
    "saldo",
    "NUMERIC(19,2)",
    "Valor inicial zero, com CHECK de não negatividade",
  ],
  ["criado_em", "TIMESTAMPTZ", "Data de criação"],
];

function Architecture() {
  return (
    <figure className="architecture">
      <svg
        viewBox="0 0 380 154"
        role="img"
        aria-labelledby="arch-title arch-desc"
      >
        <title id="arch-title">Pacotes e persistência do MiniBank</title>
        <desc id="arch-desc">
          ContaMapper liga Conta, do domínio, a ContaResponse, do pacote de
          DTOs. ContaRepository persiste Conta na tabela contas do PostgreSQL.
        </desc>
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M93 42h49m96 0h49M49 61v57h92m97 0h49" />
          <path d="M100 38l-5 4 5 4m181-8 5 4-5 4M136 114l5 4-5 4m145-8 5 4-5 4" />
        </g>
        <g className="diagram-box">
          <rect x="5" y="23" width="88" height="38" rx="8" />
          <rect x="142" y="23" width="96" height="38" rx="8" />
          <rect x="287" y="23" width="88" height="38" rx="8" />
          <rect x="142" y="100" width="96" height="38" rx="8" />
          <rect x="287" y="100" width="88" height="38" rx="8" />
        </g>
        <g className="diagram-label" textAnchor="middle">
          <text x="49" y="47">
            domain
          </text>
          <text x="190" y="47">
            mapper
          </text>
          <text x="331" y="47">
            dto
          </text>
          <text x="190" y="124">
            repository
          </text>
          <text x="331" y="124">
            contas
          </text>
        </g>
      </svg>
      <figcaption>
        Pacotes Java e persistência presentes no commit auditado.
      </figcaption>
    </figure>
  );
}

export default function MiniBank() {
  const projectTech = technologies.filter(({ id }) =>
    (minibank.technologies as readonly string[]).includes(id),
  );
  return (
    <>
      <Metadata
        title={minibank.name}
        description={minibank.summary}
        path="/works/minibank"
      />
      <PageIntro
        title={minibank.name}
        description={minibank.summary}
        icon={<Braces size={33} />}
      />
      <div className="shell case-cover">
        <ProjectArt project={minibank} />
      </div>
      <div className="shell case-layout">
        <aside className="case-sidebar" aria-label="Informações do projeto">
          <dl>
            {[
              ["Categoria", minibank.category],
              ["Tipo", minibank.type],
              ["Responsabilidade", minibank.role],
              ["Ano", minibank.year],
              ["Status", minibank.status],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <a className="text-link" href={minibank.repository}>
            Código no GitHub <ArrowUpRight size={17} />
          </a>
        </aside>
        <article className="case-content">
          <section>
            <h2>Contexto e objetivo</h2>
            <p>
              O MiniBank é um projeto autoral de API bancária com Java e Spring
              Boot. Ele explora regras de negócio, persistência relacional,
              validação de dados e organização de código back-end.
            </p>
          </section>
          <section>
            <h2>Arquitetura</h2>
            <p>
              O repositório tem uma entidade JPA, um repositório Spring Data,
              DTOs, um mapper manual e migrações Flyway. A camada HTTP ainda
              está em desenvolvimento. A revisão do código encontrou zero
              controllers e endpoints publicados.
            </p>
            <Architecture />
          </section>
          <section>
            <h2>Modelagem de dados</h2>
            <p>
              A migração inicial representa uma conta pela tabela{" "}
              <code>contas</code>.
            </p>
            <dl className="schema-fields">
              {fields.map(([name, type, note]) => (
                <div key={name}>
                  <dt>
                    <code>{name}</code> <small>{type}</small>
                  </dt>
                  <dd>{note}</dd>
                </div>
              ))}
            </dl>
            <a
              href={`${source}/${minibankSource.migration}`}
              className="text-link"
            >
              Ver migração SQL <ArrowUpRight size={16} />
            </a>
          </section>
          <section>
            <h2>Regras de negócio</h2>
            <p>
              A entidade valida titular e e-mail, normaliza o endereço,
              inicializa o saldo em zero e aceita valores positivos com até duas
              casas decimais significativas. O saque valida o saldo e o depósito
              valida o limite de precisão antes de atualizar a conta.
            </p>
            <a
              href={`${source}/${minibankSource.domain}`}
              className="text-link"
            >
              Ver entidade Conta <ArrowUpRight size={16} />
            </a>
          </section>
          <section>
            <h2>Tecnologias</h2>
            <ul className="case-tech-list">
              {projectTech.map((technology) => (
                <li key={technology.id}>
                  <TechnologyIcon technology={technology} />
                  {technology.name}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Desafios técnicos e aprendizados</h2>
            <p>
              O caso permite comparar validações em três pontos: DTOs, domínio e
              PostgreSQL. A precisão de <code>BigDecimal</code> precisa
              corresponder à escala da coluna, e o tratamento de e-mail precisa
              ser consistente com o índice do banco. Os testes de domínio e os
              testes de persistência com Testcontainers exercitam essas
              decisões.
            </p>
          </section>
          <section>
            <h2>Estado e próximos passos</h2>
            <dl className="case-status">
              <div>
                <dt>Implementado</dt>
                <dd>
                  Entidade de conta, regras de depósito e saque no domínio, DTOs
                  com validação, mapper manual, PostgreSQL, migração e código de
                  testes de domínio e repositório.
                </dd>
              </div>
              <div>
                <dt>Em desenvolvimento</dt>
                <dd>
                  Camada de aplicação e interface REST para criação e operações
                  de conta.
                </dd>
              </div>
              <div>
                <dt>Planejado</dt>
                <dd>
                  Fronteiras transacionais, segurança da API, testes HTTP e
                  avaliação do MapStruct.
                </dd>
              </div>
            </dl>
          </section>
          <Link to="/works" className="button button-outline">
            <ArrowLeft size={18} /> Voltar para projetos
          </Link>
        </article>
      </div>
    </>
  );
}
