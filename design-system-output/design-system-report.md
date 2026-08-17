# Shadcn Dashboard Design System Harvest

## Scope

Analyze the cloned Shadcn Dashboard application as a reusable dashboard design-system source. The source is a client-side Vite SPA. This pass documents the complete design-relevant source inventory, HTTP runtime evidence, fallback visual evidence, and the native Claude Design handoff target. The global Claude Design system itself is still pending publication because the Claude CLI quota is blocked.

## Source facts

- Framework: Vite 8, React 19, TypeScript.
- Routing: `react-router` with lazy-loaded views and `Loadable` suspense boundaries.
- Styling: Tailwind CSS v4, CSS variables, `tw-animate-css`, and a Lyra style layer.
- Primitives: shadcn-style components backed by Base UI.
- Charts: Recharts.
- Icons: `lucide-react` and `@iconify/react`.
- Data: SWR fetchers, MSW browser handlers, static feature data.
- Layouts: `FullLayout` for application screens and `BlankLayout` for auth/error screens.
- Typography assets: local Geist and Geist Mono variable fonts.

## System thesis

The system is a configurable, token-driven admin shell with a neutral shadcn visual base, light/dark themes, a collapsible navigation rail, reusable data primitives, and optional style variants. Its strongest reusable pattern is the combination of dense operational tables, chart cards, and feature-level contexts inside a stable application shell.

## Route and page families

| Family | Routes | Main patterns |
| --- | --- | --- |
| Dashboard | `/`, `/dashboards/modern` | KPI cards, charts, recent orders, sales visualization |
| Blog app | `/apps/blog/post`, `/apps/blog/detail/:id`, `/apps/blog/create`, `/apps/blog/edit`, `/apps/blog/manage-blog` | content cards, editor, table, filters, pagination, confirmation dialog |
| Notes | `/apps/notes` | list/detail workspace and contextual content |
| Tickets | `/apps/tickets`, `/apps/tickets/create` | support list, create form, status interactions |
| Data pages | `/pages/tables`, `/pages/form`, `/pages/user-profile` | tables, forms, profile composition |
| Utility | `/icons/iconify` | icon catalog and system discovery |
| Auth/error | `/auth/auth2/*`, `/auth/maintenance`, `/auth/404` | blank layout, auth forms, empty/error states |

## Design-system inventory

- Tokens: see [tokens/README.md](tokens/README.md) and [tokens/raw-css-vars.md](tokens/raw-css-vars.md).
- Components: see [components/README.md](components/README.md), [components/component-inventory.md](components/component-inventory.md), and [components/manage-blog-table.md](components/manage-blog-table.md).
- Motion: see [patterns/motion.md](patterns/motion.md).
- States: see [states/state-matrix.md](states/state-matrix.md).
- Responsive behavior: see [responsive/breakpoints.md](responsive/breakpoints.md).
- Assets and fonts: see [assets/inventory.md](assets/inventory.md) and the literal [assets/all-assets.md](assets/all-assets.md) inventory.
- Full source coverage: see [validation/all-source-files.md](validation/all-source-files.md) and [validation/coverage-audit.md](validation/coverage-audit.md).
- Validation: see [validation/runtime.md](validation/runtime.md) and [validation/visual-evidence.json](validation/visual-evidence.json).

## Facts versus recommendations

### Observed facts

- The source uses a neutral OKLCH token palette with separate light and dark values.
- The source defines Geist and Geist Mono as local variable fonts.
- The source includes both `framer-motion` and `motion` dependencies.
- Motion is implemented in navigation, animated tables, placeholder inputs, list reveals, and file upload interactions.
- The manage-blog screen combines breadcrumb, style divider, card header, search reveal, category select, data table, switches, tooltips, pagination, and delete confirmation.
- The source intentionally contains `text-xs`, `text-sm`, and explicit pixel declarations. They are part of the observed visual language and must be preserved for pixel-perfect reconstruction.

### Recommendations

- Preserve the token architecture and reproduce the observed typography scale exactly, including `text-xs`, `text-sm`, explicit pixel values, line-heights, tracking, and responsive overrides.
- Consolidate `motion` and `framer-motion` under one motion policy and document when each is allowed.
- Promote table, filter, pagination, dialog, and navigation states into documented component contracts.
- Add reduced-motion behavior to every custom animation and record its fallback.
- Add visual evidence before declaring the Claude Design system complete.
- Publish the complete package as a global Claude Design system, not merely as a project-local `ds/` folder.

## Current gate

`needs_revision`: static harvest, HTTP checks, and desktop/mobile rendered screenshots passed through the isolated Chrome fallback. The nested-button hydration/accessibility warning found in Manage Blog was corrected and revalidated with zero console errors. The package now includes literal coverage of 374 `src/`/`public/` files and 192 visual/font assets. A native Claude Design project exists at `https://claude.ai/design/p/4bcd900d-d6ef-484f-a4b7-27a1a855b6c6`, but the reusable global design-system publication and native preview remain pending because the Claude CLI reports the monthly spend limit.
