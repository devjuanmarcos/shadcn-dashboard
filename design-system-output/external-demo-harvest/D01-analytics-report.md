# D01 — Analytics

## Fonte observada

- URL: https://demos.shadcndashboard.dev/
- Desktop observado: 1440×900
- Mobile observado: 390×844
- Console da fonte: 0 erros, 2 warnings
- Implementação local: `src/views/dashboards/modern/index.tsx` + `src/components/dashboards/analytics/analytics-dashboard.tsx`

## Estrutura extraída

1. Shell com sidebar, header, busca, tema, idioma, notificações, mensagens e perfil.
2. Hero com saudação, descrição, CTA e ilustração `analytic-user`.
3. Key Insights com métrica, distribuição regional e legenda.
4. Sales Overview com receita, legenda de séries, seletor de período e gráfico de barras empilhadas.
5. Sales Distribution com donut, total e canais selecionáveis.
6. Três cards de KPI: Weekly sales, New users e Purchase Orders.
7. Campaign Performance com quatro estados de campanha.
8. Top Selling Products com seleção, rating, preço, status e ações de linha.
9. Footer, Buy Now flutuante e botão de configurações.

## Estados exercitados na implementação local

- `Sales Overview` usa Recharts com 36 barras (12 datas × 3 séries), tooltip customizado com os valores da fonte, cursor de hover e animação de entrada.
- `Sales Distribution` usa SVG com 60 ticks, transição de escala/opacidade e seleção funcional de Website, Marketplace e Affiliate.
- Seletor de período: `Last 30 Days`, `Last 7 Days`, `Last 90 Days`.
- KPIs reproduzem a composição nativa: título, valor, badge, ícone e `See Statistics`.
- `Campaign Performance` é uma lista vertical com separadores, ícones por campanha, estados Completed/Running/Stopped e `See Report`.
- Tabela reproduz seleção geral/por linha, ratings, status, paginação e menu de ação por produto.
- Dark mode foi exercitado após aguardar a transição do `ThemeProvider`; as superfícies da rota usam tokens semânticos (`var(--background)`, `var(--foreground)`, `var(--border)`, etc.).
- Layout responsivo foi exercitado em desktop e mobile.

## Evidências

- Origem: `analytics-desktop.png`, `analytics-mobile.png`.
- Implementação corrigida: `analytics-local-corrected-desktop.png`, `analytics-local-corrected-mobile.png`, `analytics-local-corrected-dark.png`.
- Build: `npm run build` passou após a correção.
- Validação funcional: 36 barras renderizadas; tooltip retornou `Jan 1 / teamA 7.098 / teamB 4.448 / teamC 4.448`; clique em Marketplace alterou a classe para `selected`; pseudo-elemento branco legado do donut foi removido no dark mode.
- Console local: sem erro de aplicação; apenas os warnings de build do Vite sobre `optimizeDeps.esbuildOptions`/chunks grandes.

## Correções desta segunda passada

- Removidos o gráfico CSS estático, o donut `conic-gradient`, o layout horizontal inventado de campanhas e os KPIs divergentes.
- Refeito o gráfico com Recharts, conforme confirmado pela fonte (`recharts-surface`, `recharts-bar-rectangle`, `recharts-tooltip-wrapper`).
- Refeito o Sales Distribution com SVG de ticks e transições, conforme confirmado no DOM da fonte.
- Refeitos KPIs, campanhas e tabela seguindo a hierarquia, separadores e estados observados na fonte.
- Corrigido o vazamento de fundo branco no centro do donut no dark mode e substituídas cores hardcoded da rota por tokens semânticos.
- O shell/sidebar ainda pode divergir do Demo Pro; isso é um item separado do harvest global. A rota D01 agora está funcionalmente validada, mas a aprovação final 1:1 de cada dimensão ainda requer a comparação por viewport do shell completo.

## Segunda correção — reaproveitamento da biblioteca local

- A validação passou a ser feita em viewport real de tela cheia: `1920×1080`.
- O separador pontilhado foi substituído pelo componente local `StyleDivider`, o mesmo usado em `/pages/tables`, com o `radial-gradient` original.
- Status de campanha e status de produto passaram a usar o componente local `Badge`.
- Botões de ordenação, CTA de campanha e ações passaram a usar `Button` local.
- Ações dos produtos passaram a usar `DropdownMenu` local, substituindo o menu CSS inventado.
- Ícones das campanhas passaram a usar Iconify com os mesmos conjuntos observados na fonte: `simple-icons:instagram`, `devicon:google`, `logos:facebook` e `pajamas:x`.
- O layout inferior agora reproduz a divisão horizontal da fonte: Campaign Performance à esquerda e Top Selling Products à direita, aproximadamente 1:2.
- Key Insights agora possui 52 barras individuais com hover e tooltip; o teste retornou `Asia: 60%`.
- Sales Distribution agora possui 60 ticks, ícone de carteira e estado visual de hover no tick.
- Ordenação por preço foi exercitada e alterou a primeira linha para `$199.00`.
- Menu de ação da tabela foi exercitado e abriu o `DropdownMenu` local.
- Os componentes reutilizados podem ser auditados em `/pages/tables`: `StyleDivider`, `Badge`, `Button` e `DropdownMenu`; a referência de tabela/paginação está em `src/components/tables/data-table/DataTable.tsx`.
- Evidência da passada: `analytics-local-full-pass5.png`.

## Validação final da correção solicitada

- Rota preservada e isolada em `/2`; a home original continua em `/` e `/dashboards/modern`.
- Validação visual executada em tela cheia `1920×1080`, com captura limpa em `analytics-route-2-final.png`.
- Hover de canal validado: ao passar em Website, os ticks dos demais grupos recebem `is-dimmed` com `opacity: .25`, enquanto o grupo ativo recebe destaque e escala; isso reproduz o comportamento observado na fonte.
- Seletor de período validado com o componente local `Select`; as três opções foram encontradas no DOM: Last 30 Days, Last 7 Days e Last 90 Days.
- Checkbox validado com o componente local (`data-slot="checkbox"`, classe `cn-checkbox`).
- Paginação validada com os componentes locais de `Pagination`, incluindo Previous, página atual e Next.
- Divisores pontilhados validados com `StyleDivider`; o espaçamento foi compactado para o padrão da tela `/pages/tables`.
- Cards inferiores validados lado a lado com gap lateral de 16px e proporção aproximada 1:2: Campaign Performance `450.33px`, Top Selling Products `900.67px`.
- `npm run build` passou após as alterações; a execução local apresentou zero erros de aplicação e apenas os warnings conhecidos do Vite.
