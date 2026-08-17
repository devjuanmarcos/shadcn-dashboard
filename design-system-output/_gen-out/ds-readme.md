# Shadcn Dashboard — Design System (ds/)

Fonte reutilizável do design system extraído do repositório oficial Shadcn Dashboard, coletado do workspace local `D:\DEVJUANMARCOS\PROJETOS\TEMPLATES\shadcndashboard`.

Este é o incremento 1 da pasta `ds/`, adicionado sem apagar nenhum arquivo existente no projeto. Cobre fundação (tokens, tipografia, cor, espaçamento, motion, acessibilidade) e o índice completo de componentes.

## Escopo desta etapa

- `ds/README.md` — este arquivo.
- `ds/tokens.md` — tokens observados (cor, radius, sombra, tipografia, motion) com fonte e status.
- `ds/typography.md` — famílias, pesos, escala e regra de fonte mínima 16px.
- `ds/color.md` — paleta semântica OKLCH light/dark e cores de gráfico.
- `ds/spacing-layout.md` — grid, raios, sombras, breakpoints observados.
- `ds/motion.md` — inventário de animação (motion/framer-motion), padrões observados.
- `ds/accessibility.md` — estados observáveis (focus, disabled, loading, error) e lacunas.
- `ds/components/index.md` — os 307 IDs oficiais (300 Free / 7 Pro), por categoria, com URL, dependências e status.
- `ds/patterns/index.md` — padrões compostos (dashboard, tabela, formulário, gráfico, navegação, feedback, upload, shell).

## Fonte de verdade

- Registro oficial: `design-system-output/external-demo-harvest/component-registry.json` (49 grupos, 307 variantes, licenciamento Free/Pro).
- Catálogo gerado com todos os IDs reais: `design-system-output/_gen-out/catalog.json` (a partir de `src/components/shadcn-dashboard-library/registry.ts` e dos arquivos em `src/components/shadcn-dashboard-library/variants/`).
- Dependências: `design-system-output/external-demo-harvest/DEPENDENCY-MATRIX.md` e leitura direta dos imports de cada arquivo `.tsx` de variante.
- Classificação de licença: `design-system-output/external-demo-harvest/COMPONENT-LICENSE-INVENTORY.md`.
- Status de coleta: `design-system-output/external-demo-harvest/COLLECTION-STATUS.md`.
- Tokens CSS reais: `src/css/globals.css` (linhas ~100–170, temas light/dark), documentados em `design-system-output/tokens/raw-css-vars.md`.
- Mapeamento de tokens para classes utilitárias: `src/components/shadcn-dashboard-library/tokens.ts`.
- Showcase navegável: `src/views/component-library/`.
- Relatório consolidado: `design-system-output/design-system-report.md`.

## Convenção de status por variante

- `observed`: coletado diretamente do snapshot oficial em `variants/`, sem reescrita.
- `adapted`: promovido, com dependências resolvidas, registrado em `src/components/shadcn-dashboard-library/registry.ts` e presente em `src/components/shadcn-dashboard-library/adapted/` (30 variantes nesta etapa).
- `recommended`: não presente nesta coleta — não é usado nas 307 variantes documentadas aqui, todas vêm de arquivo real.

## Regras preservadas desta etapa

- Nenhum arquivo do projeto existente foi apagado, alterado ou substituído.
- Free e Pro documentados separadamente (300 / 7).
- Dependências ausentes (`@number-flow/react`, `react-hook-form`, `@hookform/resolvers/zod`, `zod`, `shiki`, `canvas-confetti`, primitives `ui:autocomplete`, `ui:code-block`, `ui:confetti`, `ui:multi-select`) marcadas como bloqueio, não como validadas.
- Fonte mínima de 16px é a regra deste design system; valores menores do snapshot oficial (`text-xs`, `text-sm`) permanecem documentados como `source-observed` para fidelidade, sem forçar a regra sobre o código-fonte reproduzido.
