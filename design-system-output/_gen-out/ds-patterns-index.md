# Patterns Index

Padrões compostos observados no repositório, reutilizáveis como blocos do design system. Cada padrão referencia arquivo real do produto — nenhum é inventado.

## Dashboard

- View: `src/views/dashboards/modern/index.tsx`.
- Composição: cards KPI, gráficos (area/bar/line/pie/radar/radial via `recharts`), lista de pedidos recentes, visualização de vendas.
- Rotas: `/`, `/dashboards/modern`.
- Status: observed.

## Table (dado operacional)

- View: `src/views/apps/blog/manage-blog/index.tsx`; composite `src/components/apps/blog/blogtable/manage-blogtable.tsx`.
- Anatomia: `BlogProvider` → `StyleAwareWrapper` → `BreadcrumbComp` (Home → Manage Blog) → `StyleDivider` → `Card` com header (título, busca animada revelável, select de categoria, exclusão em massa condicional) → colunas (seleção, título/capa, badge de categoria, autor/avatar, data, switch de publicação, ações) → estado vazio (`/images/svgs/no-data.webp`, "No data found!") → paginação (tamanhos 3/7/10, anterior/atual/próxima) → diálogo de confirmação de exclusão com tooltip nas ações.
- Variantes/estados: style default/Lyra; busca oculta/revelada/focus/populada/blur-close; categoria all/Design/Lifestyle/Gadget/Social/Health; seleção nenhuma/uma/página inteira; publicação on/off; tabela populada/filtrada/vazia; diálogo aberto/fechado; paginação primeira/meio/última página.
- Status: observed (fonte estática; evidência visual pendente nesta etapa).

## Form

- Showcase: `src/views/component-library/form-showcase.tsx`.
- Componentes de input reais: `button`, `input`, `input-mask`, `textarea`, `select`, `combobox`, `checkbox`, `radio-group`, `switch`, `slider`, `date-picker`, `file-upload`, `autocomplete`, `command`, `input-otp`, `button-group` (categoria `input` no catálogo, 19 grupos, 132 variantes — ver [components/index.md](../components/index.md)).
- Validação observada: `react-hook-form` + `@hookform/resolvers/zod` + `zod` usados em Radio Group 02 (dependência ainda não instalada no projeto principal — ver `DEPENDENCY-MATRIX.md`).
- Status: observed / parcialmente bloqueado por dependência ausente.

## Chart

- Showcase: `src/views/component-library/chart-showcase.tsx`.
- Grupos: `area-chart` (7), `bar-chart` (7, inclui 3 Pro), `line-chart` (4, inclui 2 Pro), `pie-chart` (5, inclui 2 Pro), `radar-chart` (6), `radial-chart` (5) — 34 variantes de visualização (27 Free / 7 Pro).
- Base: `recharts` + `src/components/ui/chart.tsx`, cores `--chart-1..5` (ver [color.md](../color.md)).
- Status: observed.

## Navigation

- Sidebar: `src/layouts/full/vertical/sidebar/Sidebar.tsx`, `sidebaritems.ts`, `nav-items/index.tsx`.
- Padrão: colapsável, oculta labels quando colapsada, hover animado com `layoutId="nav-hover-bg"` (spring 400/35).
- Breadcrumb: 6 variantes (`breadcrumb-01..06`) — pill outline, slash, dot com nav de volta, dropdown de pasta, badges & dropdown, ellipsis dropdown.
- Status: observed.

## Feedback

- Componentes: `alert` (6), `sonner` (7, toast), `badge` (9, inclui estados success/error/pending/failed), `skeleton` (5), `spinner` (7), `progress` (4), `dialog` (6, incl. confirmação de exclusão).
- Padrão de confirmação destrutiva: `Delete action` no Manage Blog table (fechado → confirmação aberta → confirmado/cancelado).
- Status: observed.

## Upload

- Componente: `file-upload` (1 variante, categoria `input`).
- Dependência: `react-dropzone` (disponível no projeto).
- Padrão de motion dedicado: `src/components/animated-components/file-uploadmotion.tsx` (hover variant, `layoutId` compartilhado, transição de estado do arquivo) — usado fora do catálogo `variants/`, como referência de composição.
- Status: observed.

## Shell (App shell)

- `FullLayout`: telas de aplicação (sidebar + header + conteúdo).
- `BlankLayout`: telas de auth/erro.
- Rotas cobertas: dashboard, apps (blog, notes, tickets), páginas de dados (tables, form, user-profile), utilitário (iconify), auth/erro (`/auth/auth2/*`, `/auth/maintenance`, `/auth/404`).
- Status: observed (`design-system-report.md`, seção "Route and page families").

## Pendências (recommended)

- Nenhuma página de preview nativa (`ds/examples/`) foi criada nesta etapa — é o próximo incremento, conforme o prompt-fonte (`claude-native-shadcn-dashboard-prompt.md`).
- Evidência visual (desktop 1920×1080, tablet 1024×768, mobile 390×844, dark mode, reduced-motion) ainda não capturada para estes padrões.
