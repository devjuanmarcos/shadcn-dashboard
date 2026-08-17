# eCommerce — implementação e validação

## Rota

`http://127.0.0.1:5173/dashboards/ecommerce`

## Componentes reutilizados

- Fundação oficial `ChartContainer`, `ChartTooltip`, `ChartTooltipContent` e Recharts.
- Padrões das variantes coletadas de `line-chart-01/02`, `bar-chart-01/05` e `radial-chart-01`, adaptados aos dados e dimensões da eCommerce.
- `Select` oficial para o período do Order Overview.
- `Table`, `Badge` e `Button` oficiais para pedidos, status, ações e paginação.
- `StyleDivider` para as divisórias pontilhadas entre blocos.
- Assets locais de produtos em `src/assets/images/products/recent-sales` e `latest`.

## Componentes criados

- Mini-gráficos segmentados dos KPIs superiores.
- Composição de duas linhas do Order Overview, com tooltip, animação e referência temporal, baseada no padrão das variantes de line chart.
- Composição de barras do User Activity, agora renderizada por Recharts com tooltip e animação, baseada no padrão das variantes de bar chart.
- Composição radial de Customer Segmentation, agora renderizada por Recharts com tooltip e animação, baseada no padrão das variantes de radial chart.
- Recent Sales Orders com imagens, badges e paginação.
- Latest Products, Total Assets e distribuição segmentada.
- Carrossel promocional com três imagens oficiais, indicadores clicáveis e Get Premium.

## Evidências geradas

- `ecommerce-source-full-current.png`
- `ecommerce-local-lower-validated.png`
- `ecommerce-dark-validated.png`
- `ecommerce-mobile.png`
- `ecommerce-refactor-fixed.png`

## Validação

- Sem erros de runtime no console.
- Desktop 1920×1080 validado visualmente.
- Mobile validado sem overflow horizontal.
- Modo escuro validado com alteração real do tema.
- Carrossel validado trocando o `src` da imagem.
- Quatro testes E2E da rota passando, incluindo tooltip e presença dos 48 setores radiais.
- `npm run lint` passando.
- `npm run build` passando.
