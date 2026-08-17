# Plano de extração — Shadcn Dashboard Demo

## Fonte

- URL: https://demos.shadcndashboard.dev
- Tipo: full-site harvest + template integration harvest
- Repositório-alvo: `D:\DEVJUANMARCOS\PROJETOS\TEMPLATES\shadcndashboard`
- Design system-alvo: `792104b8-4262-4611-9351-8ef5a0fc1374`
- Regra: extrair a fonte renderizada, mapear para os componentes existentes e manter os valores crus para comparação pixel-perfect.

## Evidência inicial

A home `/` foi aberta em Chrome visual. O título é `Analytics Admin Dashboard`; a página carregou sem erros de console e com dois warnings. Foram encontrados shell lateral/superior, analytics, gráficos, tabela, cards de KPI, menus e ações de navegação.

## Rotas descobertas no sidebar e links do shell

Cada linha abaixo é uma task de extração independente. Para cada task devem ser coletados: screenshot desktop/mobile, DOM/HTML exato, computed styles, assets, estados default/hover/focus/active/disabled/open/empty/error quando existirem, modais, cliques, motion e mapeamento para primitives locais.

### Dashboards

| ID | Rota |
|---|---|
| D01 | `/` (Analytics) |
| D02 | `/dashboards/ecommerce` |
| D03 | `/dashboards/modern` |
| D04 | `/dashboards/saas-ai` |
| D05 | `/dashboards/school` |
| D06 | `/dashboards/health` |

### Apps principais

| ID | Rota |
|---|---|
| A01 | `/apps/chat-ai` |
| A02 | `/apps/image-ai` |
| A03 | `/apps/calendar` |
| A04 | `/apps/chats` |
| A05 | `/apps/email` |
| A06 | `/apps/notes` |
| A07 | `/apps/contacts` |
| A08 | `/apps/kanban` |
| A09 | `/apps/tickets` |

### Invoice

| ID | Rota |
|---|---|
| I01 | `/apps/invoice/list` |
| I02 | `/apps/invoice/detail/PineappleInc` |
| I03 | `/apps/invoice/create` |
| I04 | `/apps/invoice/edit/PineappleInc` |

### User profile

| ID | Rota |
|---|---|
| U01 | `/apps/user-profile/profile` |
| U02 | `/apps/user-profile/followers` |
| U03 | `/apps/user-profile/friends` |
| U04 | `/apps/user-profile/gallery` |

### Blog

| ID | Rota |
|---|---|
| B01 | `/apps/blog/post` |
| B02 | `/apps/blog/detail/streaming-video-way-before-it-was-cool-go-dark-tomorrow` |
| B03 | `/apps/blog/edit` |
| B04 | `/apps/blog/create` |
| B05 | `/apps/blog/manage-blog` |

### E-commerce

| ID | Rota |
|---|---|
| E01 | `/apps/ecommerce/shop` |
| E02 | `/apps/ecommerce/detail/3` |
| E03 | `/apps/ecommerce/list` |
| E04 | `/apps/ecommerce/checkout` |
| E05 | `/apps/ecommerce/addproduct` |
| E06 | `/apps/ecommerce/editproduct` |

### Tabelas

| ID | Rota |
|---|---|
| T01 | `/react-tables/user-datatable` |
| T02 | `/react-tables/order-datatable` |
| T03 | `/react-tables/basic` |
| T04 | `/react-tables/dense` |
| T05 | `/react-tables/sorting` |
| T06 | `/react-tables/filtering` |
| T07 | `/react-tables/pagination` |
| T08 | `/react-tables/row-selection` |
| T09 | `/react-tables/columnvisibility` |
| T10 | `/react-tables/editable` |
| T11 | `/react-tables/sticky` |
| T12 | `/react-tables/drag-drop` |
| T13 | `/react-tables/empty` |
| T14 | `/react-tables/expanding` |
| T15 | `/shadcn-tables/basic` |
| T16 | `/shadcn-tables/striped-row` |
| T17 | `/shadcn-tables/hover-table` |
| T18 | `/shadcn-tables/checkbox-table` |

### Theme pages

| ID | Rota |
|---|---|
| P01 | `/theme-pages/account-settings` |
| P02 | `/theme-pages/faq` |
| P03 | `/theme-pages/pricing` |
| P04 | `/theme-pages/casl` |
| P05 | `/theme-pages/inetegration` |
| P06 | `/theme-pages/apikey` |
| P07 | `/theme-pages/empty-page/empty-1` |
| P08 | `/theme-pages/empty-page/empty-2` |
| P09 | `/theme-pages/empty-page/empty-3` |
| P10 | `/theme-pages/empty-page/empty-4` |

### Auth, erro e ícones

| ID | Rota |
|---|---|
| X01 | `/icons/iconify` |
| X02 | `/auth/error` |
| X03 | `/auth/auth1/login` |
| X04 | `/auth/auth1/register` |
| X05 | `/auth/auth1/forgot-password` |
| X06 | `/auth/auth1/two-steps` |
| X07 | `/auth/auth2/login` |
| X08 | `/auth/auth2/register` |
| X09 | `/auth/auth2/forgot-password` |
| X10 | `/auth/auth2/two-steps` |
| X11 | `/auth/maintenance` |

Total inicial: 73 rotas/variações descobertas por links. A contagem final pode aumentar após a exploração de ações que não aparecem como links.

## Fluxos globais obrigatórios em todas as rotas

1. Abrir/fechar sidebar e testar estados expanded, collapsed e mobile/offcanvas.
2. Alternar tema claro/escuro, idioma e tamanho visual quando disponíveis.
3. Abrir busca, notificações, mensagens e menu de perfil.
4. Testar tooltips, dropdowns, popovers, dialogs, drawers, sheets e menus de contexto.
5. Testar formulários: vazio, preenchido, foco, inválido, loading, sucesso e erro.
6. Testar tabelas: seleção, ordenação, filtros, paginação, densidade, colunas, edição, drag/drop, expansão e estado vazio.
7. Registrar motion, transições, hover, focus-visible, active, disabled e `prefers-reduced-motion`.

## Ordem de execução

1. Shell e tokens globais.
2. Dashboards D01–D06.
3. Apps A01–A09, Invoice I01–I04, User Profile U01–U04 e Blog B01–B05.
4. E-commerce E01–E06.
5. Tabelas T01–T18.
6. Theme pages P01–P10.
7. Auth/erro/ícones X01–X11.

Cada rota deve gerar evidência própria antes da implementação. Rotas visualmente equivalentes podem compartilhar componentes depois que a equivalência for comprovada; não devem ser descartadas do inventário.

## Saída esperada por rota

```text
output/design-harvest/external-demo/<route-id>/
  exact/live-extract.json
  exact/page.html
  desktop.png
  tablet.png
  mobile.png
  states.json
  motion.json
  assets.json
  validation.json
```

## Critério pixel-perfect

Não considerar uma rota concluída apenas por renderizar. Comparar origem e implementação na mesma viewport e estado, incluindo bounding boxes, computed styles, contagem de componentes, assets, console, responsividade e motion. A implementação deve reutilizar os primitives do repositório, mas preservar os valores medidos da origem.
