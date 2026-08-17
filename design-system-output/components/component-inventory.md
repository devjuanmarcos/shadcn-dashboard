# Shadcn Dashboard — inventário de componentes

Inventário extraído do código em `src/components`, `src/layouts` e `src/views`. A coluna “Mapeamento Claude/Carbon” é uma recomendação de normalização para o design system; ela não afirma que o componente original usa Carbon. Valores observados no código devem ser preservados como evidência e revisados antes de publicar o sistema global.

Regra transversal: reproduzir a tipografia original pixel perfect, incluindo `text-xs`, `text-sm`, valores explícitos, line-height, tracking e overrides responsivos. Estados mínimos a documentar para componentes interativos: default, hover, focus-visible, pressed/selected, disabled, loading, validation/error, empty e responsive quando aplicável.

## 1. Primitivos UI — `src/components/ui`

| # | Componente | Fonte | Mapeamento Claude/Carbon | Variantes/estados a levar | Prioridade |
|---:|---|---|---|---|---|
| 1 | Accordion | `ui/accordion.tsx` | Accordion | closed/open, single/multiple, disabled, focus | P0 |
| 2 | Alert | `ui/alert.tsx` | Inline notification / Alert | info, success, warning, error, icon, dismissible | P0 |
| 3 | Alert Dialog | `ui/alert-dialog.tsx` | Modal de confirmação | destructive, confirm/cancel, loading, focus trap | P0 |
| 4 | Aspect Ratio | `ui/aspect-ratio.tsx` | Media container / ratio token | 1:1, 4:3, 16:9, overflow | P2 |
| 5 | Avatar | `ui/avatar.tsx` | Avatar | image, fallback, group, sizes, status | P0 |
| 6 | Badge | `ui/badge.tsx` | Tag / Status label | default, secondary, destructive, outline, dot | P0 |
| 7 | Breadcrumb | `ui/breadcrumb.tsx` | Breadcrumb | current, link, collapsed, responsive | P0 |
| 8 | Button | `ui/button.tsx` | Button | primary, secondary, outline, ghost, destructive, link; size; icon; loading; disabled | P0 |
| 9 | Button Group | `ui/button-group.tsx` | Button group / segmented control | horizontal/vertical, attached, selected, disabled | P0 |
| 10 | Calendar | `ui/calendar.tsx` | Date picker calendar | single/range, selected, today, disabled, outside month, keyboard | P0 |
| 11 | Card | `ui/card.tsx` | Tile / Card | header/content/footer, interactive, selected, elevated | P0 |
| 12 | Carousel | `ui/carousel.tsx` | Carousel | horizontal/vertical, controls, active, autoplay, keyboard | P2 |
| 13 | Chart | `ui/chart.tsx` | Data visualization foundation | tooltip, legend, responsive, empty, loading, color themes | P0 |
| 14 | Checkbox | `ui/checkbox.tsx` | Checkbox | unchecked, checked, indeterminate, disabled, invalid, focus | P0 |
| 15 | Collapsible | `ui/collapsible.tsx` | Expandable section | closed/open, trigger, disabled, animated | P1 |
| 16 | Combobox | `ui/combobox.tsx` | Combo box / autocomplete | input, list, selected, multi-select, empty, loading, invalid | P0 |
| 17 | Command | `ui/command.tsx` | Command palette | search, groups, selected, keyboard shortcut, empty | P1 |
| 18 | Context Menu | `ui/context-menu.tsx` | Context menu | item, checkbox, radio, submenu, disabled, shortcut | P1 |
| 19 | Dialog | `ui/dialog.tsx` | Modal | default, destructive, form, loading, focus trap, mobile | P0 |
| 20 | Direction | `ui/direction.tsx` | Directionality utility | LTR/RTL contract | P2 |
| 21 | Drawer | `ui/drawer.tsx` | Bottom/side sheet | open/closed, snap, mobile, dismissible | P1 |
| 22 | Dropdown Menu | `ui/dropdown-menu.tsx` | Overflow/action menu | item, checkbox, radio, submenu, disabled, shortcut | P0 |
| 23 | Empty | `ui/empty.tsx` | Empty state | icon/media, title, description, CTA, compact | P0 |
| 24 | Field | `ui/field.tsx` | Form field composition | label, description, required, error, warning, disabled | P0 |
| 25 | Hover Card | `ui/hover-card.tsx` | Popover preview | trigger, preview, delayed open, keyboard fallback | P2 |
| 26 | Input | `ui/input.tsx` | Text input | default, placeholder, filled, focus, disabled, invalid, readonly | P0 |
| 27 | Input Group | `ui/input-group.tsx` | Input with addon | prefix, suffix, button, textarea, validation | P1 |
| 28 | Input OTP | `ui/input-otp.tsx` | One-time password input | empty, partial, complete, invalid, disabled, paste | P1 |
| 29 | Item | `ui/item.tsx` | List item / structured row | media, title, description, actions, selected, disabled | P0 |
| 30 | Kbd | `ui/kbd.tsx` | Keyboard shortcut hint | single key, group, compact | P2 |
| 31 | Label | `ui/label.tsx` | Form label | default, required, disabled, invalid association | P0 |
| 32 | Menubar | `ui/menubar.tsx` | Menubar | menu, submenu, checkbox, radio, keyboard, disabled | P1 |
| 33 | Native Select | `ui/native-select.tsx` | Native select | default, placeholder, disabled, invalid, grouped | P0 |
| 34 | Navigation Menu | `ui/navigation-menu.tsx` | Header navigation | trigger, content, link, active, mobile | P1 |
| 35 | Pagination | `ui/pagination.tsx` | Pagination | current, previous/next, ellipsis, disabled, compact | P0 |
| 36 | Popover | `ui/popover.tsx` | Popover | placement, open/closed, form content, keyboard | P0 |
| 37 | Progress | `ui/progress.tsx` | Progress indicator | determinate, indeterminate, label/value, success/error | P0 |
| 38 | Radio Group | `ui/radio-group.tsx` | Radio button group | selected, unselected, disabled, invalid, orientation | P0 |
| 39 | Resizable | `ui/resizable.tsx` | Resizable panels | horizontal/vertical, handle, min/max, keyboard | P2 |
| 40 | Scroll Area | `ui/scroll-area.tsx` | Scroll container | vertical/horizontal, scrollbar, overflow | P1 |
| 41 | Select | `ui/select.tsx` | Select | placeholder, selected, open, disabled, invalid, grouped | P0 |
| 42 | Separator | `ui/separator.tsx` | Divider | horizontal/vertical, decorative/semantic | P0 |
| 43 | Sheet | `ui/sheet.tsx` | Side panel / modal | left/right/top/bottom, open, form, mobile | P0 |
| 44 | Sidebar | `ui/sidebar.tsx` | Side navigation / application shell | expanded/collapsed, mobile, active, group, badge, skeleton | P0 |
| 45 | Skeleton | `ui/skeleton.tsx` | Skeleton loading | text, avatar, card, table, animated/static | P0 |
| 46 | Slider | `ui/slider.tsx` | Slider | single/range, min/max, step, disabled, keyboard | P1 |
| 47 | Sonner / Toaster | `ui/sonner.tsx` | Toast notification | info, success, warning, error, action, dismiss, queue | P0 |
| 48 | Spinner | `ui/spinner.tsx` | Loading indicator | inline, button, page, size, accessible label | P0 |
| 49 | Switch | `ui/switch.tsx` | Toggle | on/off, disabled, invalid, focus, labeled | P0 |
| 50 | Table | `ui/table.tsx` | Data table foundation | header, body, row, cell, sortable, selected, responsive | P0 |
| 51 | Tabs | `ui/tabs.tsx` | Tabs | active, disabled, overflow, vertical/horizontal, mobile | P0 |
| 52 | Textarea | `ui/textarea.tsx` | Multiline input | default, resize, focus, disabled, invalid, character count | P0 |
| 53 | Toggle | `ui/toggle.tsx` | Toggle button | on/off, outline, pressed, disabled, icon-only | P1 |
| 54 | Toggle Group | `ui/toggle-group.tsx` | Segmented control | single/multiple, selected, disabled, orientation | P1 |
| 55 | Tooltip | `ui/tooltip.tsx` | Tooltip | hover/focus, placement, keyboard, delay, rich content | P0 |

## 2. Componentes animados — `src/components/animated-components`

| Componente | Fonte | Mapeamento Claude/Carbon | Estados e contrato | Prioridade |
|---|---|---|---|---|
| Animated Input Placeholder | `animatedinput-placeholder.tsx` | Text input + motion placeholder | idle, focus, typing, error, reduced motion | P1 |
| Animated Table | `animated-table.tsx` | Data table + row transition | loading, row enter/exit, sorting, reduced motion | P1 |
| File Upload Motion | `file-uploadmotion.tsx` | File uploader / dropzone | idle, drag-over, uploading, success, error, retry | P0 |
| List Animation | `list-animation.tsx` | List + motion pattern | enter/exit/reorder, reduced motion | P1 |

## 3. Componentes compostos de domínio — `src/components/apps`

| Componente | Fonte | Mapeamento Claude/Carbon | Estados e conteúdo | Prioridade |
|---|---|---|---|---|
| Blog Status | `apps/blog/blogadd/blog-status.tsx` | Status select / badge | draft, published, archived, invalid | P1 |
| Category Tags | `apps/blog/blogadd/category-tags.tsx` | Multi-select / tag input | empty, selected, removable, invalid | P1 |
| General Detail | `apps/blog/blogadd/general-detail.tsx` | Form section | pristine, dirty, validation, saving | P1 |
| Media Picker | `apps/blog/blogadd/medias.tsx` | File uploader / media field | empty, preview, uploading, error | P1 |
| Post Date | `apps/blog/blogadd/post-date.tsx` | Date/time field | empty, selected, invalid, timezone | P1 |
| Blog Edit Status | `apps/blog/blogedit/blog-status.tsx` | Status field variant | draft, published, archived, dirty | P1 |
| Blog Edit Category Tags | `apps/blog/blogedit/category-tags.tsx` | Multi-select variant | selected, removable, invalid | P1 |
| Blog Edit General Detail | `apps/blog/blogedit/general-detail.tsx` | Edit form section | dirty, validation, saving, error | P1 |
| Blog Edit Media | `apps/blog/blogedit/medias.tsx` | Media editor | existing, replace, remove, upload error | P1 |
| Blog Edit Post Date | `apps/blog/blogedit/post-date.tsx` | Date field variant | selected, changed, invalid | P1 |
| Blog Card | `apps/blog/blog-card.tsx` | Content card | image, metadata, hover, selected | P1 |
| Blog Featured Card | `apps/blog/blog-featuredcard.tsx` | Featured content card | featured, image loading, empty | P1 |
| Blog Listing | `apps/blog/blog-listing.tsx` | Card grid / content listing | loading, empty, filtered, pagination | P0 |
| Blog Post | `apps/blog/blog-post.tsx` | Article detail | loading, author, media, comments | P1 |
| Manage Blog Table | `apps/blog/blogtable/manage-blogtable.tsx` | Data table with actions | search, sort, pagination, row actions, empty, loading, error | P0 |
| Blog Comments | `apps/blog/detail/blog-commnets.tsx` | Comment list | empty, pending, moderation, reply | P1 |
| Blog Detail | `apps/blog/detail/index.tsx` | Detail page composition | loading, error, content, related | P1 |
| TipTap Editor | `apps/blog/editor/tiptap-edit.tsx` | Rich text editor | empty, editing, toolbar, upload, readonly, invalid | P0 |
| Notes App Shell | `apps/notes/index.tsx` | Master-detail workspace | list, selected, mobile drawer, empty | P0 |
| Add Notes | `apps/notes/add-notes.tsx` | Note creation form | empty, dirty, saving, saved, error | P1 |
| Notes List | `apps/notes/notes-list.tsx` | Searchable list | loading, empty, selected, filtered | P0 |
| Note Content | `apps/notes/note-content.tsx` | Note editor/detail | readonly, editing, dirty, error | P1 |
| Notes Sidebar | `apps/notes/notes-sidebar.tsx` | Section navigation | expanded, collapsed, active, mobile | P1 |
| Tickets App Shell | `apps/tickets/index.tsx` | Ticket workspace | list/detail, selected, mobile | P0 |
| Create Ticket Form | `apps/tickets/create-ticketform.tsx` | Form wizard/section | pristine, validation, submitting, success/error | P0 |
| Ticket Filter | `apps/tickets/ticket-filter.tsx` | Filter bar | active filters, reset, responsive | P0 |
| Ticket Listing | `apps/tickets/ticket-listing.tsx` | Data list/table | loading, empty, filtered, pagination | P0 |

## 4. Dashboard e dados — `src/components/dashboards`, `shared`, `tables`

| Componente | Fonte | Mapeamento Claude/Carbon | Estados e conteúdo | Prioridade |
|---|---|---|---|---|
| Advertisement Cost | `dashboards/modern/advertisement-cost.tsx` | Metric card + chart | loading, value, trend, empty | P1 |
| Overview Tab | `dashboards/modern/overview-tab.tsx` | Dashboard section | active tab, loading, responsive | P0 |
| Projects & Orders | `dashboards/modern/projects-orders.tsx` | Data table/card list | loading, empty, sort, responsive | P0 |
| Recent Orders | `dashboards/modern/recent-orders.tsx` | Recent activity list | loading, empty, status | P1 |
| Total Orders | `dashboards/modern/total-orders.tsx` | KPI card | value, trend, loading, error | P0 |
| Total Profit | `dashboards/modern/total-profit.tsx` | KPI card | value, trend, loading, error | P0 |
| Total Sales | `dashboards/modern/total-sales.tsx` | KPI card | value, trend, loading, error | P0 |
| Totals Assets | `dashboards/modern/totals-assets.tsx` | KPI card | value, trend, loading, error | P0 |
| Update Banner | `dashboards/modern/update-banner.tsx` | Inline notification/banner | info, action, dismiss, responsive | P1 |
| Dashboard Card | `shared/dashboard-card.tsx` | Card shell / metric tile | header, action, loading, interactive | P0 |
| Divider | `shared/divider/index.tsx` | Separator | horizontal/vertical | P1 |
| Style Divider | `shared/StyleDivider.tsx` | Separator variant | decorative/semantic | P2 |
| Style Aware Wrapper | `shared/StyleAwareWrapper.tsx` | Theming wrapper | light/dark, inherited tokens | P0 |
| Scroll To Top | `shared/ScrollToTop.tsx` | Utility action | hidden/visible, reduced motion | P2 |
| Basic Table | `tables/basic-table/BasicTable.tsx` | Table example | default, loading, empty | P1 |
| Checkbox Table | `tables/checkbox-table/CheckboxTable.tsx` | Selectable data table | row selection, select all, disabled | P0 |
| Data Table | `tables/data-table/DataTable.tsx` | Advanced data table | sort, filter, pagination, selection, empty | P0 |
| Hover Table | `tables/hover-table/HoverTable.tsx` | Table interaction pattern | hover, focus, selected | P2 |
| Striped Row Table | `tables/striped-row-table/StripedRowTable.tsx` | Table visual variant | striped, hover, responsive | P2 |

## 5. Formulários, ícones e perfil

| Componente | Fonte | Mapeamento Claude/Carbon | Estados e conteúdo | Prioridade |
|---|---|---|---|---|
| Form Composition | `form/index.tsx` | Form layout pattern | label, help, error, required, disabled | P0 |
| Iconify Icons | `icons/iconify-icons.tsx` | Iconography layer | size, stroke, color, semantic label | P0 |
| User Profile | `user-profile/index.tsx` | Profile page/panel | view, edit, saving, validation | P1 |

## 6. Application shell — `src/layouts`

| Componente | Fonte | Mapeamento Claude/Carbon | Estados e comportamento | Prioridade |
|---|---|---|---|---|
| Full Layout | `layouts/full/FullLayout.tsx` | Application shell | authenticated, loading, responsive | P0 |
| Blank Layout | `layouts/blank/BlankLayout.tsx` | Blank/auth shell | public, loading, error | P0 |
| Breadcrumb Component | `layouts/full/shared/breadcrumb/BreadcrumbComp.tsx` | Breadcrumb pattern | current, collapsed, mobile | P0 |
| Footer | `layouts/full/shared/footer/Footer.tsx` | Footer | default, compact, responsive | P2 |
| Loadable | `layouts/full/shared/loadable/Loadable.tsx` | Route loading boundary | loading, error, retry | P0 |
| Full Logo | `layouts/full/shared/logo/FullLogo.tsx` | Brand lockup | light/dark, compact, link | P0 |
| Logo | `layouts/full/shared/logo/Logo.tsx` | Brand mark | light/dark, compact, link | P0 |
| Header | `layouts/full/vertical/header/Header.tsx` | Header / masthead | desktop, mobile, sticky, scrolled | P0 |
| Light/Dark Toggle | `layouts/full/vertical/header/Light-Dark.tsx` | Theme switch | light, dark, system, focus | P0 |
| Messages | `layouts/full/vertical/header/Message.tsx` | Header notification menu | unread, empty, loading | P1 |
| Notifications | `layouts/full/vertical/header/Notifications.tsx` | Notification menu | unread, empty, loading, error | P0 |
| Profile Sheet | `layouts/full/vertical/header/Profile.tsx` | Account menu/sheet | open, signed-in, actions | P0 |
| Header Search | `layouts/full/vertical/header/Search.tsx` | Global search / command | idle, query, results, empty, keyboard | P0 |
| Sidebar | `layouts/full/vertical/sidebar/Sidebar.tsx` | Primary side navigation | expanded, collapsed, mobile, active | P0 |
| Navigation Items | `layouts/full/vertical/sidebar/nav-items/index.tsx` | Navigation list | active, hover, disabled, badge | P0 |
| Navigation Collapse | `layouts/full/vertical/sidebar/nav-collapse/index.tsx` | Nested navigation | expanded, collapsed, active | P0 |
| Secondary Navigation | `layouts/full/vertical/sidebar/NavSecondary.tsx` | Secondary nav group | active, collapsed, mobile | P1 |
| User Navigation | `layouts/full/vertical/sidebar/NavUser.tsx` | User nav | profile, settings, logout | P0 |
| Buy Now | `layouts/full/vertical/sidebar/buy-now/index.tsx` | Promotional banner | visible, dismissed, responsive | P2 |

## 7. Views que devem consumir o sistema, não virar primitives

As views abaixo são telas/assemblies para validar o sistema. Elas não devem ser cadastradas como componentes base no Claude Design:

| Área | Views |
|---|---|
| Dashboard | `views/dashboards/modern/index.tsx` |
| Blog | `views/apps/blog/create`, `detail`, `edit`, `manage-blog`, `post` |
| Notes | `views/apps/notes/index.tsx` |
| Tickets | `views/apps/tickets/create`, `index` |
| Auth | `views/auth/auth2/*`, `views/auth/authforms/*`, `views/auth/error`, `maintenance` |
| Tables/forms | `views/pages/tables`, `views/pages/form` |
| Profile/icons/spinner | `views/pages/user-profile`, `views/icons`, `views/spinner` |

## 8. Ordem de publicação no design system do Claude

| Fase | Conteúdo | Critério de aceite |
|---:|---|---|
| 1 | Tokens, tipografia, cores, spacing, radius, elevation, motion, iconografia | tokens semânticos e escala tipográfica pixel perfect |
| 2 | Button, input, label, field, select, checkbox, radio, switch, textarea | estados completos e acessibilidade |
| 3 | Card, badge, alert, empty, skeleton, spinner, toast | conteúdo, loading, feedback e empty |
| 4 | Table, pagination, tabs, breadcrumb, sidebar, menus, dialog/sheet | desktop/mobile e teclado |
| 5 | Data table, KPI cards, forms e uploader | padrões reutilizáveis com dados reais simulados |
| 6 | Blog, notes, tickets e dashboard | assemblies; não alterar os primitives |
| 7 | Projetos consumidores | provar reuso do design system global em mais de um projeto |

## Notas de mapeamento

- Carbon tem equivalentes diretos para a maioria dos primitives; `AspectRatio`, `Direction`, `Resizable`, `StyleAwareWrapper` e algumas animações são contratos de layout/utilidade e devem ser documentados como padrões próprios.
- `Chart`, `DataTable`, `Tiptap Editor`, `File Upload Motion` e `Sidebar` precisam de especificação visual e comportamental própria, mesmo quando usam primitives Carbon equivalentes.
- Blog, Notes, Tickets e Dashboard são componentes compostos de produto. Devem entrar no Claude Design como exemplos/padrões de composição e não como substitutos dos componentes base.
- A fonte do inventário é o código local. Antes da publicação global, cada linha deve receber evidência visual, viewport revisado, status de acessibilidade e referência ao token usado.
