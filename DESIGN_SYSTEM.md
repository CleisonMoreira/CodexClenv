# Design system

## Identidade

Cabeçalho: **Rafa Moreira Baby**, subtítulo **Gestão do ateliê**. A aparência deve ser acolhedora, artesanal e elegante, sem prejudicar contraste e legibilidade.

## Tokens iniciais

| Papel | Cor |
| --- | --- |
| Fundo | `#FFF9F7` |
| Superfície | `#FFFFFF` |
| Primária | `#A85F73` |
| Primária suave | `#F5DEE5` |
| Secundária | `#718C7A` |
| Texto | `#352E31` |
| Texto secundário | `#746A6E` |
| Alerta | `#C47A35` |
| Erro | `#B44343` |
| Sucesso | `#3F7C59` |

As combinações finais devem atingir WCAG AA. Tipografia sugerida: uma sans-serif altamente legível para interface e uma serif discreta apenas em títulos de marca. Escala de espaços: 4, 8, 12, 16, 24, 32 e 48 px; raio padrão de 12 px.

## Componentes e estados

Botões, campos, seletores, cards, tabelas, badges, diálogos, navegação, toast, skeleton, estado vazio e erro devem compartilhar tokens. Todo controle possui estados padrão, hover, foco visível, desabilitado, carregando, sucesso e erro. Informações não dependem apenas de cor.

## Responsividade

O fluxo principal é mobile-first. Em telas estreitas, navegação vira menu inferior ou gaveta, cards empilham, formulários usam uma coluna e tabelas essenciais viram listas. Alvos de toque têm ao menos 44 × 44 px. Ações primárias permanecem acessíveis sem rolagem horizontal.
