# Richard Rocha — Portfólio

Portfólio em português brasileiro com apresentação, projetos, biografia e um estudo de caso sobre o MiniBank API.

## Execução local

Requer Node.js 22.12+ ou uma versão LTS mais recente.

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 4173
```

Acesse [http://127.0.0.1:4173/](http://127.0.0.1:4173/). As rotas são `/`, `/works`, `/about` e `/works/minibank`.

## Configuração

Copie `.env.example` para `.env.local` e preencha os valores que deseja publicar. `VITE_SITE_URL` recebe a URL HTTPS final do portfólio. `VITE_PROFILE_IMAGE` aceita um caminho em `public/images/` como `/images/richard.webp`. As opções `VITE_EMAIL`, `VITE_LINKEDIN_URL` e `VITE_INSTAGRAM_URL` são opcionais. As variáveis `VITE_*` são públicas.

O perfil fica em `src/config/profile.ts`, os textos em `src/config/pt-BR.ts` e as fichas de tecnologias, leituras e projetos em `src/data/`. Para adicionar um projeto, acrescente a entrada tipada, a composição editorial e a rota do estudo de caso. A lista e o carrossel refletem o catálogo. Os dados de projeto incluem o commit usado na verificação do MiniBank.

## Verificação

```sh
npx playwright install chromium
npm run lint
npm run build
npm test
```

Os testes sobem um servidor Vite quando a porta 4173 está livre. Use `PORTFOLIO_CHROMIUM=/caminho/chrome` para reutilizar um Chromium local. Os testes geram telas completas e métricas em `.artifacts/implementation`, uma gravação de movimento no mesmo diretório e o relatório em `.artifacts/reports/playwright.json`.

A auditoria ao vivo pode ser repetida com `node scripts/audit-reference.mjs`. Para repetir as amostras e a gravação de movimento, use `node scripts/audit-reference-motion.mjs`. Medidas e escopo em [REFERENCE_ANALYSIS.md](REFERENCE_ANALYSIS.md). Tokens em [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). O [relatório visual](.artifacts/reports/VISUAL_COMPARISON.md) documenta as diferenças por resolução.

## Publicação na Vercel

1. Envie este checkout para um repositório Git conectado à sua conta Vercel.
2. Na Vercel, escolha **Add New → Project**, importe o repositório e confirme **Vite** como Framework Preset. A raiz do projeto é a pasta que contém `vercel.json`.
3. Use `npm run build` como Build Command e `dist` como Output Directory. O arquivo `vercel.json` inclui os rewrites para acesso direto às rotas.
4. Configure as variáveis públicas que deseja usar e execute **Deploy**. Após receber a URL HTTPS, defina `VITE_SITE_URL` com a origem publicada, execute um novo deploy e teste a abertura direta de `/works/minibank`.

O site é estático e independe de um servidor MiniBank. [Documentação de Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite).

## Marcas e fontes

Os logos originais coloridos em `public/icons/technologies/` foram obtidos do [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0/icons), do [Simple Icons para Flyway](https://simpleicons.org/?q=flyway), do [site oficial da MapStruct](https://mapstruct.org/images/mapstruct.png) e do [repositório oficial do Mockito](https://github.com/mockito/mockito/blob/main/config/javadoc/resources/org/mockito/logo.png). Os dois últimos são os PNGs publicados pelos projetos. Spring Boot, Spring Data JPA e Spring Security compartilham a marca Spring. SQL é identificado pelo nome. As marcas pertencem aos titulares. Inter e DM Mono são servidas localmente com licenças em `public/fonts/`.
