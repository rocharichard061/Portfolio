# Design system

A estrutura parte das medidas em [REFERENCE_ANALYSIS.md](REFERENCE_ANALYSIS.md). O primeiro quadro da Home aplica um fundo claro, hierarquia editorial alinhada à esquerda no desktop e uma ilustração de tecnologias em órbita ao lado. Linhas finas, uma grade de coordenadas e um monograma abstrato fazem parte do tratamento próprio de Richard. O mobile volta a priorizar uma coluna e mantém o dock ao alcance do polegar.

| Token                      | Valor                                                             |
| -------------------------- | ----------------------------------------------------------------- |
| Fundo / superfície         | #f8faff / #ffffff                                                 |
| Texto / texto secundário   | #14213a / #52647c                                                 |
| Acento / superfície azul   | #174be5 / #eaf0ff                                                 |
| Painel técnico / detalhe   | #101b35 / #86a9ff                                                 |
| Bordas                     | #dbe4f4                                                           |
| Tipografia                 | Inter Variable e DM Mono                                          |
| Container                  | 880 px, com margens de 40 / 24 px                                 |
| Breakpoints                | 768 e 1160 px                                                     |
| Bento                      | Gap 10 px, raios 24 px e 18 px                                    |
| Dock                       | Fixo, z-index 30, raio 22 px                                      |
| Elevação de painel         | 0 24px 64px -38px #20376e61                                       |
| Easing                     | cubic-bezier(.22, 1, .36, 1)                                      |
| Hover / transição / reveal | 220 ms / 260 ms / 560 ms                                          |
| Stagger e paralaxe         | 31 ms por palavra, camadas com até 25 px de curso em cada sentido |
| Movimento contínuo         | Marquee a 50 px/s e rotação de interesses a cada 2,6 s            |

Os componentes usam `prefers-reduced-motion`. Em movimento reduzido o ticker vira uma faixa rolável e os interesses ficam disponíveis como lista.

A imagem da Hero usa a proporção intrínseca de 3:2. A arte se estende além da coluna até o limite de 510 px no desktop e fica centralizada no mobile, com limite de 440 px. A máscara de opacidade dissolve a moldura do arquivo no fundo da página e deixa o centro da arte totalmente opaco. Para usar uma imagem com transparência real, atualize a origem e as dimensões em `orbitArtwork` e defina `fadeEdges` como `false`.

A flutuação percorre 5 px em 5,5 s por direção e pausa fora da área visível. A paralaxe tem curso de 25 px em cada direção. A inclinação em perspectiva acompanha o mouse com a curva de easing do portfólio. Em movimento reduzido, a imagem fica estática.

A prévia de projeto mantém o raio de painel de 24 px e a altura responsiva do card. A imagem usa sua proporção intrínseca com `object-fit: contain`. O fundo local `#fdfdfd` combina com as bordas do protótipo do MiniBank. A camada preserva o curso de 20 px de paralaxe em cada direção. Com mouse e movimento habilitado, o zoom chega a 1,03 e reutiliza os tokens de duração e easing do hover.
