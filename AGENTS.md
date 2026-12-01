# Diretrizes do portfólio

## Referência visual e fluxo de trabalho

- Use https://kellieho.framer.ai/ como referência obrigatória para estudar composição, proporções, hierarquia, tipografia, cor, responsividade, navegação e movimento. Preserve a identidade de Richard Rocha e implemente uma linguagem visual própria com recursos autorizados.
- Antes de alterar a experiência, abra Home, Works, About e os estudos de caso disponíveis em Chromium. Capture páginas completas em 1920 × 1080, 1440 × 900, 1366 × 768, 768 × 1024, 390 × 844 e 360 × 800.
- Meça DOM e estilos computados. Registre containers, margens, paddings, espaçamentos, proporções, grid, raios, bordas, cores, gradientes, sombras, fontes, pesos, medidas tipográficas, pontos de quebra, alinhamento, posição fixa ou sticky, overflow, estados de hover e decoração.
- Capture carregamento, scroll, hover e navegação. Registre gatilho, duração, atraso, stagger, easing, direção, opacidade, transformação, distância, velocidade, vínculo com scroll e adaptação para toque. Registre limitações e diferencie medidas de aproximações em REFERENCE_ANALYSIS.md.
- Centralize tokens em CSS e descreva-os em DESIGN_SYSTEM.md. Use medidas reais e mantenha os ajustes do conteúdo em português explícitos. Teste mobile com a mesma prioridade do desktop.
- Siga a ordem auditoria, design system, base React, Home, motion e carrosséis, páginas internas, responsividade, testes, comparação e refinamento. Se a referência ficar indisponível, solicite screenshots ou gravações em vez de inventar medidas.
- Guarde observações, capturas da referência, capturas locais, gravações possíveis e relatórios de comparação e testes em .artifacts. Declare métricas de fidelidade somente com metodologia e evidência.

## Implementação

- Use React, TypeScript strict, Vite, Tailwind, Motion for React, React Router, Lucide React, Playwright, ESLint e Prettier. Use Embla ou implementação equivalente para o carrossel de projetos. Adicione GSAP, ScrollTrigger ou Lenis somente para necessidades observadas.
- Use componentes reutilizáveis de reveal tipográfico, paralaxe, navegação, transição de página, Bento, editor, ticker, tecnologias, carrossel, cabeçalhos e rodapé. Centralize textos e dados tipados para facilitar localização futura. Use pt-BR e preserve termos técnicos usuais.
- Mantenha Home, Works, About e /works/minibank. preserve links diretos, rota ativa, foco por teclado, comportamento no toque, animação de voltar ao topo e transições. Use apenas os contatos configurados.
- Mantenha a hierarquia e reorganização do Bento. A abertura precisa de reveal em unidades menores que o título inteiro. Preserve a digitação do Java com realce sintático, os interesses rotativos e o marquee contínuo com máscaras nítidas, sem saltos ou overflow da página. Paralaxe deve corresponder continuamente ao scroll.
- Use marcas oficiais coloridas e arquivos locais em public/icons/technologies, com o aspect ratio original. Use Devicon ou Simple Icons como fontes secundárias quando adequados. Use o nome oficial ou a marca do ecossistema para tecnologias sem marca própria. Diferencie stack usada de aprofundamento. Preservar nomes e links oficiais, sem substituir marcas por letras em quadrados, emojis ou ícones genéricos.
- Selecione referências técnicas existentes, dê preferência a fontes primárias e apresente-as como materiais de estudo selecionados.
- Verifique o repositório MiniBank e descreva o estado com evidência. Diferencie regras de domínio de endpoints, schemas de ilustrações e funcionalidades presentes das em desenvolvimento ou planejadas. Use código, pacotes, diagramas, migrações e exemplos HTTP verificáveis. Apresente só o MiniBank enquanto for o único projeto, com controles de navegação apenas quando houver outros projetos.
- Preserve os textos pessoais fornecidos e deixe contatos e foto ainda não fornecidos configuráveis. Use placeholder abstrato. Não invente experiências, cargos, qualificações, métricas, endpoints, dashboards, telas bancárias ou fotos pessoais. Não reutilize conteúdo pessoal, ilustrações ou projetos da autora.
- Use semântica, textos legíveis, contraste, foco visível, dimensões clicáveis, reduced motion, fontes locais, lazy loading, transforms e opacidade, pausa de animações fora da viewport, limpeza de listeners e observers e divisão de código apropriada. Inclua metadados SEO, Open Graph e favicon.

## Verificação e entrega

- Execute npm install, npm run lint, npm run build e os testes Playwright. Abra a aplicação local em Chromium e repita as seis resoluções. Compare proporções, hierarquia, tipografia, paleta, ritmo, agrupamentos e motion.
- Verifique todas as rotas, links, teclado, toque, logos, continuidade de loop, transformação vinculada a scroll, reduced motion, ausência de overflow, erros de console e responsividade. Itere em falhas reproduzíveis. Build sozinho não encerra o trabalho.
- Entregue código, site navegável, preview, README, auditoria, design system, evidências de desktop e mobile, comparação, testes e configuração da Vercel. Informe diferenças observadas e explique a publicação se não houver deploy público disponível.
