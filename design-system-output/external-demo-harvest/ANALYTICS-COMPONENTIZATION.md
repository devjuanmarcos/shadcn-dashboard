# Analytics — componentização e padrão de implementação

## Resultado

A rota `/2` foi transformada em uma composição de seções independentes sem alterar a home original. O componente de rota agora funciona como composition root: mantém apenas o estado compartilhado de período/canal e organiza as seções na ordem visual.

## Atualização com a biblioteca oficial

O Sales Overview agora usa `src/components/dashboards/analytics/analytics-charts.tsx`, baseado nos primitives oficiais `ChartContainer`, `ChartTooltip`, `ChartTooltipContent` e Recharts. A implementação preserva o gráfico empilhado, hover, tooltip, animações sequenciais e o select de período, sem duplicar uma implementação visual paralela.

Evidência de validação: captura desktop em 1920×1080 e teste Playwright `tests/analytics/analytics.spec.ts`.

## Estrutura criada

- `src/components/dashboards/analytics/analytics-dashboard.tsx`
  - Composition root da rota `/2`.
  - Mantém o estado compartilhado do seletor e do canal do Sales Distribution.
  - Orquestra `AnalyticsHero`, `SalesOverview`, `MetricGrid`, `CampaignPerformance` e `TopSellingProducts`.

- `src/components/dashboards/analytics/analytics-sections.tsx`
  - `AnalyticsHero`: hero e Key Insights.
  - `SalesOverview`: gráfico de vendas, seletor e distribuição.
  - `DistributionTicks`: SVG interativo dos grupos de distribuição.
  - `InsightBars`: barras com tooltip de região.
  - `MetricGrid` e `MetricCard`: KPIs reutilizáveis.
  - `CampaignPerformance`: campanhas, ícones sociais e badges de estado.
  - `TopSellingProducts`: tabela, seleção, ordenação, ratings, ações e paginação.
  - `ChartTooltip` e `CampaignIcon`: subcomponentes de comportamento/apresentação.

- `src/layouts/full/vertical/sidebar/sidebaritems.ts`
  - Adicionada uma configuração de navegação específica para `/2`, com os grupos Dashboard e Apps e Analytics ativo.
- `src/layouts/full/vertical/sidebar/Sidebar.tsx`
  - A sidebar seleciona essa configuração apenas quando `pathname === '/2'`; as demais rotas continuam usando o menu original.

## Componentes existentes reaproveitados

`Badge`, `Button`, `Checkbox`, `Select`, `DropdownMenu`, `Pagination` e `StyleDivider` continuam sendo os componentes oficiais do projeto. Também foram mantidos Recharts para o gráfico de barras, Lucide para ícones de interface e Iconify para os ícones sociais.

## Tailwind CSS

Foi migrado para utilitários Tailwind o que é simples e estável, incluindo alinhamento e espaçamento pontual em elementos internos, como as barras de insights (`flex`, `items-end` e `gap-px`), além de todo o styling interno dos componentes oficiais reutilizados.

O CSS específico em `src/css/pages/app.css` permanece apenas onde é necessário para preservar o comportamento pixel-perfect:

- geometria detalhada dos cards e do shell Analytics;
- responsividade específica da composição;
- SVG circular e estados de hover/dim dos ticks;
- gráficos Recharts e tooltip customizado;
- divisores pontilhados e máscaras visuais;
- tabela e alinhamentos finos de comparação com a fonte.

Essa divisão evita transformar regras de desenho preciso em utilitários artificiais e mantém os tokens semânticos (`var(--background)`, `var(--foreground)`, `var(--border)`, `var(--primary)` etc.).

## Validação pós-refatoração

- Rota validada: `http://127.0.0.1:5173/2`.
- Viewport: `1920×1080` em tela cheia.
- Console: zero erros de aplicação; permanecem apenas warnings conhecidos do Vite.
- Build: `npm run build` passou.
- Evidência: `analytics-componentized-final.png`.
- Home preservada em `/` e `/dashboards/modern`.
- Sidebar da referência Analytics validada em `/2`, sem alteração da sidebar das demais rotas.

## Padrão para as próximas telas

1. Manter o arquivo da rota como composition root.
2. Extrair cada seção visual e comportamento complexo para componentes nomeados.
3. Reutilizar primeiro os componentes de `src/components/ui` e `src/components/shared`.
4. Usar Tailwind para layout, espaçamento, alinhamento e estados simples.
5. Reservar CSS específico para desenho pixel-perfect, SVG, gráficos, máscaras e regras responsivas que não ficam legíveis em utilitários.
6. Validar a rota em tela cheia, testar estados interativos e executar `npm run build` antes de considerar a tela concluída.
