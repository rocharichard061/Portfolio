# Auditoria da referência

Auditoria em Chromium real via Playwright. Foram medidos retângulos de layout em CSS pixels e estilos computados nos breakpoints publicados. As capturas são privadas de auditoria em `.artifacts/reference`. A implementação preserva princípios de composição e interação em uma apresentação própria de Richard.

## Home

| Viewport    | Hero, altura | Bento, x / y / largura / altura | Dock, largura × altura |
| ----------- | -----------: | ------------------------------- | ---------------------- |
| 1920 × 1080 |          589 | 520 / 829 / 880 / 856           | 337 × 84               |
| 1440 × 900  |          589 | 280 / 829 / 880 / 856           | 337 × 84               |
| 1366 × 768  |          589 | 243 / 829 / 880 / 856           | 337 × 84               |
| 768 × 1024  |         1024 | 40 / 1104 / 688 / 824           | 337 × 84               |
| 390 × 844   |          760 | 24 / 824 / 342 / 1585           | 285 × 72               |
| 360 × 800   |          720 | 24 / 784 / 312 / 1585           | 285 × 72               |

Desktop a partir de 1160 px, tablet a partir de 768 px e mobile abaixo de 768 px. O nav flutua 20 px acima da base, centrado, com fundo #F7F7F7, raio 28 px, padding 10 px e sombra rgba(0,0,0,.04) 0 32px 24px -12px. O body é branco. Os cartões têm fundo #F7F7F7, raio 32 px, borda computada 0 e overflow oculto. Container desktop externo de 960 px com 40 px laterais e 880 px úteis. Bento de 10 px de gap com topo 435 × 567 à esquerda e 435 × 279 duas vezes à direita. Embaixo, 287 × 279 e 583 × 279. Tablet mantém a lógica com 339 × 546, 339 × 268 duas vezes e 269 + 409 px na última linha. Mobile mantém as cinco posições em uma coluna com alturas de 420 / 275 / 316 / 256 / 279 px. O card de inspiração contém o editor. O card de tecnologias coincide com o foco profissional. A ordem entre conteúdo técnico e projetos muda no mobile.

Hero desktop Inter 48 px, peso 600, tracking -1,44 px, line-height 55,68 px, bloco de 480 px. Hero mobile 32 px em 342 px úteis a 390 px. A referência também carregou Inter 400/700, DM Mono 500 e Satoshi Bold no texto rotativo (40 px / 56 px). Editor de fundo branco com raio 12 px no canto superior esquerdo. Tech Stack tem duas colunas no desktop/tablet e uma no mobile. Footer desktop ocupa 880 × 452 px, com dois contatos superiores e módulos de apresentação e navegação. Mobile empilha os contatos e reorganiza o menu.

## Obras e apresentação

Works tem bloco de abertura de 329 px no desktop, título de 48 px e subtítulo de 36 px. Os cartões combinam narrativa à esquerda e imagem à direita com proporção aproximada de 42 / 58. About tem abertura de 383 px, biografia centralizada de 680 px, leituras, imagens em duas colunas, valores em matriz 2 × 2 e rodapé. O caso Apple Sports tem título de 48 px, capa larga, espaçamento de 112 px entre cabeçalho e visual e painel de metadados. Os casos usam mídia editorial, retorno para Works e o dock comum.

## Movimento

O título usa unidades discretas de texto e deslocamento de entrada. O visual de perfil tem oscilação leve após entrada e ao mudar de região no scroll. A troca de interesses é vertical, com posições calculadas em passos de 84 px na amostra desktop. O ticker de tecnologias é uma faixa mascarada, com uma fileira visível no estado capturado. O carrossel de projetos exibe parte do vizinho e se desloca horizontalmente; o layout muda no mobile e responde ao toque. O dock mantém a posição enquanto o documento rola. Os arquivos JSON registram matrizes e opacidades antes e depois de amostras de scroll, assim como transições CSS expostas. A gravação da Home acompanha carregamento, scroll, hover e navegação quando disponíveis. O Framer atualiza vários estilos por JavaScript. A amostragem não resolve todos os easings internos, atrasos exatos, velocidade ou distinção entre mola e curva temporal. A implementação usa valores próprios documentados, sem atribuí-los à referência.

## Evidências e medidas adicionais

A navegação no DOM de Works, inclusive depois de rolar a lista, retornou três links internos de casos. As seis rotas pesquisadas foram `/`, `/works`, `/about`, `/works/apple-sports`, `/works/runify-run-club-(ios)` e `/works/coins`. Cada rota teve seis capturas completas e um arquivo JSON por viewport. A gravação em `.artifacts/reference/motion-desktop.webm` e as amostras em `.artifacts/reference/motion-desktop.json` complementam os snapshots.

| Elemento                   | Gatilho e observação                                                                                                                                                                                                                                                                                                                |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Imagem inicial             | Entrada a partir de y = 120 px e rotação 25°, duração exposta de 1000 ms e atraso de 200 ms. Há animações suplementares de 400 ms com y = 50 px e escalas iniciais 0,2 e 0,5. A API de timing indica linear no efeito externo. O comportamento visível pode vir dos keyframes interpolados.                                         |
| Título inicial             | Letras em spans, com janela de entrada de 1000 ms e atraso de 200 ms nas animações observáveis. O padrão de defasagem e a interpolação por letra não foram isolados.                                                                                                                                                                |
| Perfil do Bento            | A amostra antes da entrada mostra opacidade 0, escala 0,7 e y = 48 px. Há variação com a entrada do cartão na região visível. A medição de velocidade vinculada ao scroll não pôde ser isolada da animação de entrada.                                                                                                              |
| Carrossel de stack         | Uma máscara horizontal de 223 × 60 px no desktop, opacidade plena entre 12,5% e 87,5%. Logos observados entre 30 e 36 px de largura, com 5 px de gap. Cabem cerca de seis itens entre as duas extremidades. A faixa avança à esquerda a cerca de 50 px/s, calculados pelo deslocamento de 109,16 px em 2180,4 ms no trecho estável. |
| Interesses                 | Ciclo automático com deslocamento vertical e transição de opacidade. Foram observados estados em repouso com opacidade 0 ou 1, transições mistas e escala horizontal. Sem acesso a um único easing ou às durações internas de cada trecho.                                                                                          |
| Navegação                  | Dock fixo no viewport. A gravação mostra hover no dock e troca Home → Works. No mobile, o dock diminui e o carrossel de projetos preserva controle tátil.                                                                                                                                                                           |
| Editor e mídia de projetos | As capturas mostram recorte e transformações dependentes do estado de viewport. A digitação por caractere e a paralaxe contínua da versão local são decisões de implementação. A auditoria não confirmou curvas e cadência equivalentes nesses elementos.                                                                           |

A medição registra o que Chromium observou nesta execução. Variações causadas por carregamento de fonte, conteúdo dinâmico e recortes de viewport permanecem nos arquivos de evidência.
