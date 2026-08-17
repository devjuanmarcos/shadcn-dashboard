# Criação nativa do Design System Shadcn Dashboard

Use obrigatoriamente o MCP nativo `claude-design`. O resultado precisa aparecer na listagem de projetos do Claude Design. Não crie apenas HTML local, Markdown solto ou um protótipo fora do Claude Design.

## Objetivo

Criar um novo projeto nativo chamado **Shadcn Dashboard — Complete Component Design System** para servir como fonte reutilizável de design system. O projeto deve conter a coleta completa do repositório oficial Shadcn Dashboard, com **307 variantes**: 300 Free e 7 Pro.

## Fonte de verdade

Workspace local: `D:\DEVJUANMARCOS\PROJETOS\TEMPLATES\shadcndashboard`

Inventário e documentação:

- `src/components/shadcn-dashboard-library/variants/` — snapshots oficiais completos das 307 variantes, preservados sem alteração;
- `src/components/shadcn-dashboard-library/adapted/` — 30 variantes promovidas e validadas;
- `src/components/shadcn-dashboard-library/registry.ts` — IDs das variantes promovidas;
- `src/views/component-library/` — showcase navegável com catálogo, filtros, gráficos, compostos e formulários;
- `design-system-output/external-demo-harvest/component-registry.json` — inventário completo;
- `design-system-output/external-demo-harvest/DEPENDENCY-MATRIX.md` — dependências e bloqueios;
- `design-system-output/external-demo-harvest/COMPONENT-LICENSE-INVENTORY.md` — classificação Free/Pro;
- `design-system-output/external-demo-harvest/COLLECTION-STATUS.md` — status da coleta;
- `design-system-output/design-system-report.md` e `design-system-output/components/` — tokens, componentes, padrões e evidências do produto.

Não envie `.env`, tokens, credenciais, `node_modules`, `dist`, `test-results`, `.playwright-cli` ou arquivos sem relação com o design system.

## Estrutura nativa obrigatória

Finalize o plano antes de escrever os arquivos. Crie e preencha a pasta `ds/` com, no mínimo:

- `ds/README.md`;
- `ds/tokens.md` e/ou `ds/tokens.json`;
- `ds/typography.md`;
- `ds/color.md`;
- `ds/spacing-layout.md`;
- `ds/motion.md`;
- `ds/accessibility.md`;
- `ds/components/index.md` com os 49 grupos de componentes e todas as 307 variantes;
- documentação individual ou agrupada de cada variante, sempre mantendo `id`, categoria, licença, URL oficial, estados, dependências e status;
- `ds/patterns/` para dashboard, tabela, formulário, gráfico, navegação, feedback, upload e shell;
- `ds/examples/` com páginas nativas de demonstração para Foundation, Charts, Composite, Forms e Complete Catalog;
- `App.tsx` ou entrada equivalente do preview;
- estilos globais do preview.

Cada componente deve indicar se é `observed` (diretamente coletado), `adapted` (compatibilidade local) ou `recommended`. Não transforme recomendação em fato observado.

## Regras visuais e técnicas

- Reproduza o código e o visual oficial do Shadcn Dashboard; não invente componentes equivalentes.
- Use os primitives e tokens Shadcn/Tailwind como base.
- Preserve as variações Free e Pro separadamente.
- Preserve gráficos, tooltips, hovers, animações, estados, modais, seleção, paginação, máscaras, OTP e upload.
- Documente dependências ausentes e não finja que variantes bloqueadas foram validadas.
- A fonte mínima aceitável neste projeto é 16px, salvo quando um valor menor for explicitamente marcado como `source-observed` para revisão de fidelidade.
- O design system deve ser reutilizável em novos projetos, não uma clonagem de uma única tela.
- Não apagar, alterar ou substituir o projeto nativo existente.

## Preview e validação obrigatórios

Crie páginas nativas visíveis para:

1. Foundation e overlays;
2. Charts;
3. Composite components;
4. Forms and inputs;
5. Complete catalog, com busca e filtros Free/Pro;
6. Dashboard assembly e Tables assembly.

Renderize e revise desktop 1920×1080, tablet 1024×768 e mobile 390×844. Verifique estados default, hover, focus, selected, disabled, loading, error, empty, dark mode e reduced motion quando aplicável.

## Entrega obrigatória

Ao terminar, retorne e deixe verificáveis no projeto nativo:

- `project_id`;
- URL do projeto no Claude Design;
- URL do preview;
- lista de arquivos nativos;
- lista específica dos arquivos dentro de `ds/`;
- confirmação de cobertura dos 307 IDs;
- referência ao pacote local usado;
- pendências e itens não validados.

Não declare sucesso se não houver projeto nativo, `ds/` e preview verificáveis.
