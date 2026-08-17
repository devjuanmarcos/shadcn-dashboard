# Components Index

Catálogo completo, gerado a partir de `design-system-output/_gen-out/catalog.json` (fonte: `design-system-output/external-demo-harvest/component-registry.json` + arquivos reais em `src/components/shadcn-dashboard-library/variants/`).

Total: **307 IDs** — **300 Free** / **7 Pro** — 49 grupos de componentes em 3 categorias (visualization, ui, input).

Status: `observed` (coletado diretamente do snapshot oficial, não reescrito), `adapted` (promovido e validado em `src/components/shadcn-dashboard-library/adapted/`, ver `registry.ts`). Nenhum item aqui é `recommended` — todos vêm de arquivo real.

## Visualization (Charts)

34 variantes (27 Free / 7 Pro)

| ID | Nome | Componente | Licença | Status | Dependências | Bloqueios | URL oficial |
|---|---|---|---|---|---|---|---|
| `area-chart-01` | Default | area-chart | Free | adapted | recharts, ui:chart | — | https://shadcndashboard.dev/components/area-chart |
| `area-chart-02` | Composed | area-chart | Free | observed | ui:chart, recharts | — | https://shadcndashboard.dev/components/area-chart |
| `area-chart-03` | Series Markers | area-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/area-chart |
| `area-chart-04` | Settlements | area-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/area-chart |
| `area-chart-05` | Linear | area-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/area-chart |
| `area-chart-06` | Step | area-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/area-chart |
| `area-chart-07` | Stacked | area-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/area-chart |
| `bar-chart-01` | Default | bar-chart | Free | observed | ui:chart, recharts | — | https://shadcndashboard.dev/components/bar-chart |
| `bar-chart-02` | Negative | bar-chart | Free | observed | ui:chart, recharts | — | https://shadcndashboard.dev/components/bar-chart |
| `bar-chart-03` | Negative Values | bar-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/bar-chart |
| `bar-chart-04` | Stacked | bar-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/bar-chart |
| `bar-chart-05` | Active | bar-chart | Pro | adapted | recharts, ui:chart | — | https://shadcndashboard.dev/components/bar-chart |
| `bar-chart-06` | Horizontal | bar-chart | Pro | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/bar-chart |
| `bar-chart-07` | Multiple | bar-chart | Pro | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/bar-chart |
| `line-chart-01` | Markers | line-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/line-chart |
| `line-chart-02` | Forecast | line-chart | Free | observed | recharts, ui:chart, lucide-react | — | https://shadcndashboard.dev/components/line-chart |
| `line-chart-03` | Area | line-chart | Pro | adapted | recharts, ui:chart | — | https://shadcndashboard.dev/components/line-chart |
| `line-chart-04` | Language Trends | line-chart | Pro | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/line-chart |
| `pie-chart-01` | Multi Ring | pie-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/pie-chart |
| `pie-chart-02` | Gradients | pie-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/pie-chart |
| `pie-chart-03` | Separator None | pie-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/pie-chart |
| `pie-chart-04` | Simple | pie-chart | Pro | adapted | recharts, ui:chart | — | https://shadcndashboard.dev/components/pie-chart |
| `pie-chart-05` | Half Donut | pie-chart | Pro | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/pie-chart |
| `radar-chart-01` | Basic | radar-chart | Free | adapted | recharts, ui:chart | — | https://shadcndashboard.dev/components/radar-chart |
| `radar-chart-02` | Triangle | radar-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/radar-chart |
| `radar-chart-03` | No Stroke | radar-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/radar-chart |
| `radar-chart-04` | Circle Grid | radar-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/radar-chart |
| `radar-chart-05` | With Marker | radar-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/radar-chart |
| `radar-chart-06` | Glow | radar-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/radar-chart |
| `radial-chart-01` | Default | radial-chart | Free | adapted | recharts, ui:chart | — | https://shadcndashboard.dev/components/radial-chart |
| `radial-chart-02` | Semi | radial-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/radial-chart |
| `radial-chart-03` | Gradient | radial-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/radial-chart |
| `radial-chart-04` | KPI Rings | radial-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/radial-chart |
| `radial-chart-05` | Gauge | radial-chart | Free | observed | recharts, ui:chart | — | https://shadcndashboard.dev/components/radial-chart |

## UI

152 variantes (152 Free / 0 Pro)

| ID | Nome | Componente | Licença | Status | Dependências | Bloqueios | URL oficial |
|---|---|---|---|---|---|---|---|
| `accordion-01` | Default | accordion | Free | adapted | ui:accordion, lucide-react | — | https://shadcndashboard.dev/components/accordion |
| `accordion-02` | Multi-level | accordion | Free | observed | ui:accordion, ui:collapsible, @/lib/utils, lucide-react | — | https://shadcndashboard.dev/components/accordion |
| `accordion-03` | Numbered FAQ | accordion | Free | observed | ui:accordion, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/accordion |
| `accordion-04` | Card | accordion | Free | observed | ui:accordion, @/lib/utils, lucide-react | — | https://shadcndashboard.dev/components/accordion |
| `accordion-05` | Media | accordion | Free | observed | ui:accordion, lucide-react | — | https://shadcndashboard.dev/components/accordion |
| `accordion-06` | Filled Trigger | accordion | Free | observed | ui:accordion | — | https://shadcndashboard.dev/components/accordion |
| `accordion-07` | Motion Services | accordion | Free | observed | motion, lucide-react, ui:accordion | — | https://shadcndashboard.dev/components/accordion |
| `avatar-01` | Default | avatar | Free | observed | ui:avatar | — | https://shadcndashboard.dev/components/avatar |
| `avatar-02` | Group | avatar | Free | observed | ui:avatar | — | https://shadcndashboard.dev/components/avatar |
| `avatar-03` | Badge | avatar | Free | observed | ui:avatar, lucide-react | — | https://shadcndashboard.dev/components/avatar |
| `avatar-04` | Border | avatar | Free | observed | ui:avatar, lucide-react | — | https://shadcndashboard.dev/components/avatar |
| `avatar-05` | Counter | avatar | Free | observed | ui:avatar | — | https://shadcndashboard.dev/components/avatar |
| `avatar-06` | Fallback | avatar | Free | observed | ui:avatar | — | https://shadcndashboard.dev/components/avatar |
| `avatar-07` | Selectable Avatar | avatar | Free | observed | motion, ui:avatar, @/lib/utils, lucide-react | — | https://shadcndashboard.dev/components/avatar |
| `avatar-08` | Avatar Stack | avatar | Free | observed | ui:avatar, @/lib/utils | — | https://shadcndashboard.dev/components/avatar |
| `animated-list-01` | Default | animated-list | Free | observed | motion, @/lib/utils | — | https://shadcndashboard.dev/components/animated-list |
| `animated-list-02` | Setup Steps | animated-list | Free | observed | motion, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/animated-list |
| `animated-list-03` | Expandable Stack | animated-list | Free | observed | motion, ui:button, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/animated-list |
| `animated-text-01` | Shiny Text | animated-text | Free | observed | — | — | https://shadcndashboard.dev/components/animated-text |
| `animated-text-02` | Gradient Text | animated-text | Free | observed | motion | — | https://shadcndashboard.dev/components/animated-text |
| `animated-text-03` | Typing | animated-text | Free | observed | — | — | https://shadcndashboard.dev/components/animated-text |
| `animated-text-04` | Rolling Text | animated-text | Free | observed | @/lib/utils | — | https://shadcndashboard.dev/components/animated-text |
| `animated-text-05` | Shimmer Text | animated-text | Free | observed | motion, @/lib/utils | — | https://shadcndashboard.dev/components/animated-text |
| `badge-01` | Default | badge | Free | adapted | ui:badge | — | https://shadcndashboard.dev/components/badge |
| `badge-02` | Count | badge | Free | observed | ui:badge | — | https://shadcndashboard.dev/components/badge |
| `badge-03` | Outline | badge | Free | observed | ui:badge | — | https://shadcndashboard.dev/components/badge |
| `badge-04` | With Icon | badge | Free | observed | lucide-react, ui:badge | — | https://shadcndashboard.dev/components/badge |
| `badge-05` | Link | badge | Free | observed | lucide-react, ui:badge | — | https://shadcndashboard.dev/components/badge |
| `badge-06` | Error | badge | Free | observed | ui:badge | — | https://shadcndashboard.dev/components/badge |
| `badge-07` | Success | badge | Free | observed | motion, lucide-react, ui:badge, @/lib/utils | — | https://shadcndashboard.dev/components/badge |
| `badge-08` | Pending | badge | Free | observed | motion, lucide-react, ui:badge, @/lib/utils | — | https://shadcndashboard.dev/components/badge |
| `badge-09` | Failed | badge | Free | observed | motion, lucide-react, ui:badge, @/lib/utils | — | https://shadcndashboard.dev/components/badge |
| `calendar-01` | Standard | calendar | Free | adapted | ui:calendar | — | https://shadcndashboard.dev/components/calendar |
| `calendar-02` | Style | calendar | Free | observed | ui:calendar | — | https://shadcndashboard.dev/components/calendar |
| `calendar-03` | Time | calendar | Free | observed | ui:button, ui:calendar, ui:scroll-area | — | https://shadcndashboard.dev/components/calendar |
| `calendar-04` | Dialog | calendar | Free | observed | react-day-picker, ui:button, ui:calendar, ui:dialog | — | https://shadcndashboard.dev/components/calendar |
| `calendar-05` | Month/Year Select | calendar | Free | observed | react-day-picker, ui:calendar, ui:card, ui:select | — | https://shadcndashboard.dev/components/calendar |
| `calendar-06` | Disable Weekends | calendar | Free | observed | react-day-picker, ui:calendar | — | https://shadcndashboard.dev/components/calendar |
| `calendar-07` | Variable Size | calendar | Free | observed | ui:calendar | — | https://shadcndashboard.dev/components/calendar |
| `calendar-08` | Event List | calendar | Free | observed | ui:button, ui:calendar, ui:card, lucide-react | — | https://shadcndashboard.dev/components/calendar |
| `calendar-09` | Custom Range | calendar | Free | observed | react-day-picker, ui:calendar | — | https://shadcndashboard.dev/components/calendar |
| `calendar-10` | Right Navigation | calendar | Free | observed | react-day-picker, ui:calendar, lucide-react | — | https://shadcndashboard.dev/components/calendar |
| `calendar-11` | Left Navigation | calendar | Free | observed | react-day-picker, ui:calendar, lucide-react | — | https://shadcndashboard.dev/components/calendar |
| `calendar-12` | Today Button | calendar | Free | observed | ui:button, ui:calendar, ui:card | — | https://shadcndashboard.dev/components/calendar |
| `calendar-13` | Date Input | calendar | Free | observed | date-fns, ui:calendar, ui:card, ui:input-group, ui:label, lucide-react | — | https://shadcndashboard.dev/components/calendar |
| `calendar-14` | Range Selection | calendar | Free | observed | date-fns, react-day-picker, ui:calendar, ui:card, ui:button, ui:scroll-area, @/lib/utils | — | https://shadcndashboard.dev/components/calendar |
| `calendar-15` | Pricing | calendar | Free | observed | ui:calendar, ui:badge, ui:button, ui:card, ui:separator | — | https://shadcndashboard.dev/components/calendar |
| `tooltip-01` | Hover Blog Card | tooltip | Free | observed | lucide-react, ui:button, ui:hover-card | — | https://shadcndashboard.dev/components/tooltip |
| `tooltip-02` | Content Tooltip | tooltip | Free | adapted | lucide-react, ui:button, ui:tooltip | — | https://shadcndashboard.dev/components/tooltip |
| `tooltip-03` | Animated Tooltip | tooltip | Free | observed | motion | — | https://shadcndashboard.dev/components/tooltip |
| `tooltip-04` | Rounded Tooltip | tooltip | Free | observed | ui:button, ui:tooltip | — | https://shadcndashboard.dev/components/tooltip |
| `tooltip-05` | Tooltip Position | tooltip | Free | observed | ui:button, ui:tooltip | — | https://shadcndashboard.dev/components/tooltip |
| `tooltip-06` | Avatar Tooltip | tooltip | Free | observed | ui:button, ui:tooltip, ui:avatar | — | https://shadcndashboard.dev/components/tooltip |
| `tooltip-07` | Error Tooltip | tooltip | Free | observed | ui:button, ui:tooltip | — | https://shadcndashboard.dev/components/tooltip |
| `tabs-01` | Animated | tabs | Free | observed | motion, @/lib/utils | — | https://shadcndashboard.dev/components/tabs |
| `tabs-02` | Transition | tabs | Free | observed | motion, @/lib/utils | — | https://shadcndashboard.dev/components/tabs |
| `tabs-03` | With Icon | tabs | Free | adapted | ui:tabs, lucide-react | — | https://shadcndashboard.dev/components/tabs |
| `tabs-04` | With Count | tabs | Free | observed | ui:badge, ui:tabs | — | https://shadcndashboard.dev/components/tabs |
| `tabs-05` | Underline | tabs | Free | observed | motion, @/lib/utils, lucide-react, ui:tabs | — | https://shadcndashboard.dev/components/tabs |
| `tabs-06` | Vertical | tabs | Free | observed | motion, @/lib/utils, lucide-react, ui:tabs | — | https://shadcndashboard.dev/components/tabs |
| `tabs-07` | Icon & Description | tabs | Free | observed | motion, @/lib/utils, lucide-react, ui:tabs | — | https://shadcndashboard.dev/components/tabs |
| `shine-border-01` | Card | shine-border | Free | observed | ui:card, ui:badge, ui:button, ui:separator, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/shine-border |
| `shine-border-02` | Security Card | shine-border | Free | observed | ui:card, ui:badge, ui:button, ui:avatar, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/shine-border |
| `shine-border-03` | Feature Card | shine-border | Free | observed | ui:card, ui:badge, ui:button, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/shine-border |
| `shine-border-04` | Stats Card | shine-border | Free | observed | ui:card, ui:badge, ui:button, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/shine-border |
| `number-ticker-01` | Default | number-ticker | Free | observed | — | — | https://shadcndashboard.dev/components/number-ticker |
| `number-ticker-02` | Currency | number-ticker | Free | observed | @number-flow/react | @number-flow/react | https://shadcndashboard.dev/components/number-ticker |
| `number-ticker-03` | Countdown | number-ticker | Free | observed | @number-flow/react | @number-flow/react | https://shadcndashboard.dev/components/number-ticker |
| `number-ticker-04` | Trend | number-ticker | Free | observed | @number-flow/react, @/lib/utils, lucide-react | @number-flow/react | https://shadcndashboard.dev/components/number-ticker |
| `number-ticker-05` | Labeled | number-ticker | Free | observed | @number-flow/react, @/lib/utils | @number-flow/react | https://shadcndashboard.dev/components/number-ticker |
| `carousel-01` | Custom Dots | carousel | Free | adapted | ui:carousel, @/lib/utils | — | https://shadcndashboard.dev/components/carousel |
| `carousel-02` | Custom Navigation | carousel | Free | observed | ui:button, ui:carousel, lucide-react | — | https://shadcndashboard.dev/components/carousel |
| `carousel-03` | Index | carousel | Free | observed | ui:carousel | — | https://shadcndashboard.dev/components/carousel |
| `carousel-04` | Cards | carousel | Free | observed | ui:carousel, ui:card | — | https://shadcndashboard.dev/components/carousel |
| `alert-01` | Password Detail | alert | Free | adapted | ui:alert, lucide-react | — | https://shadcndashboard.dev/components/alert |
| `alert-02` | User Detail | alert | Free | observed | lucide-react, ui:alert, ui:avatar | — | https://shadcndashboard.dev/components/alert |
| `alert-03` | Social Alert | alert | Free | observed | ui:alert, ui:button, ui:confetti, lucide-react | canvas-confetti (not installed); ui:confetti | https://shadcndashboard.dev/components/alert |
| `alert-04` | Indicator Destructive | alert | Free | observed | lucide-react, ui:alert | — | https://shadcndashboard.dev/components/alert |
| `alert-05` | Dark Alert | alert | Free | observed | lucide-react, ui:alert, ui:button | — | https://shadcndashboard.dev/components/alert |
| `alert-06` | Gradient Alert | alert | Free | observed | lucide-react, ui:alert, ui:button | — | https://shadcndashboard.dev/components/alert |
| `breadcrumb-01` | Pill Outline | breadcrumb | Free | observed | lucide-react, ui:breadcrumb | — | https://shadcndashboard.dev/components/breadcrumb |
| `breadcrumb-02` | Slash Separator | breadcrumb | Free | observed | lucide-react, ui:breadcrumb | — | https://shadcndashboard.dev/components/breadcrumb |
| `breadcrumb-03` | Dot Separator with Back Nav | breadcrumb | Free | observed | lucide-react, ui:breadcrumb | — | https://shadcndashboard.dev/components/breadcrumb |
| `breadcrumb-04` | Folder Dropdown | breadcrumb | Free | observed | lucide-react, ui:breadcrumb, ui:dropdown-menu | — | https://shadcndashboard.dev/components/breadcrumb |
| `breadcrumb-05` | Badges & Dropdown | breadcrumb | Free | observed | lucide-react, ui:badge, ui:breadcrumb, ui:dropdown-menu | — | https://shadcndashboard.dev/components/breadcrumb |
| `breadcrumb-06` | Ellipsis Dropdown | breadcrumb | Free | observed | ui:breadcrumb, ui:dropdown-menu | — | https://shadcndashboard.dev/components/breadcrumb |
| `dialog-01` | Slide from Top | dialog | Free | adapted | lucide-react, ui:dialog, ui:button | — | https://shadcndashboard.dev/components/dialog |
| `dialog-02` | Slide from Bottom | dialog | Free | observed | lucide-react, ui:dialog, ui:button | — | https://shadcndashboard.dev/components/dialog |
| `dialog-03` | Slide from Left | dialog | Free | observed | lucide-react, ui:dialog, ui:button, ui:input | — | https://shadcndashboard.dev/components/dialog |
| `dialog-04` | Slide from Right | dialog | Free | observed | lucide-react, ui:dialog, ui:button, ui:avatar | — | https://shadcndashboard.dev/components/dialog |
| `dialog-05` | Zoom In | dialog | Free | observed | lucide-react, ui:dialog, ui:button | — | https://shadcndashboard.dev/components/dialog |
| `dialog-06` | Zoom Out | dialog | Free | observed | lucide-react, ui:dialog, ui:button | — | https://shadcndashboard.dev/components/dialog |
| `popover-01` | About | popover | Free | adapted | lucide-react, ui:button, ui:popover | — | https://shadcndashboard.dev/components/popover |
| `popover-02` | Profile Card | popover | Free | observed | ui:avatar, ui:badge, ui:button, ui:popover | — | https://shadcndashboard.dev/components/popover |
| `popover-03` | Notification | popover | Free | observed | lucide-react, ui:avatar, ui:badge, ui:button, ui:popover, ui:scroll-area, ui:tabs, @/lib/utils | — | https://shadcndashboard.dev/components/popover |
| `popover-04` | Volume | popover | Free | observed | lucide-react, ui:badge, ui:button, ui:label, ui:popover, ui:slider | — | https://shadcndashboard.dev/components/popover |
| `popover-05` | Download | popover | Free | observed | lucide-react, ui:button, ui:popover, @/lib/utils | — | https://shadcndashboard.dev/components/popover |
| `popover-06` | Location | popover | Free | observed | lucide-react, ui:badge, ui:button, ui:popover, @/lib/utils | — | https://shadcndashboard.dev/components/popover |
| `skeleton-01` | Default | skeleton | Free | observed | ui:skeleton | — | https://shadcndashboard.dev/components/skeleton |
| `skeleton-02` | Card | skeleton | Free | adapted | ui:skeleton | — | https://shadcndashboard.dev/components/skeleton |
| `skeleton-03` | Profile with Stats | skeleton | Free | observed | motion, ui:skeleton | — | https://shadcndashboard.dev/components/skeleton |
| `skeleton-04` | Table with Avatars | skeleton | Free | observed | motion, ui:skeleton | — | https://shadcndashboard.dev/components/skeleton |
| `skeleton-05` | List with Icons | skeleton | Free | observed | motion, ui:skeleton | — | https://shadcndashboard.dev/components/skeleton |
| `spinner-01` | Default | spinner | Free | adapted | ui:spinner | — | https://shadcndashboard.dev/components/spinner |
| `spinner-02` | Throbber | spinner | Free | observed | — | — | https://shadcndashboard.dev/components/spinner |
| `spinner-03` | Pinwheel | spinner | Free | observed | — | — | https://shadcndashboard.dev/components/spinner |
| `spinner-04` | Circle Filled | spinner | Free | observed | — | — | https://shadcndashboard.dev/components/spinner |
| `spinner-05` | Ellipsis | spinner | Free | observed | — | — | https://shadcndashboard.dev/components/spinner |
| `spinner-06` | Bars | spinner | Free | observed | — | — | https://shadcndashboard.dev/components/spinner |
| `spinner-07` | Orbital Spinner | spinner | Free | observed | motion, @/lib/utils | — | https://shadcndashboard.dev/components/spinner |
| `sonner-01` | Upload Toast | sonner | Free | observed | sonner, ui:button | — | https://shadcndashboard.dev/components/sonner |
| `sonner-02` | Warning Toast | sonner | Free | observed | sonner, ui:button | — | https://shadcndashboard.dev/components/sonner |
| `sonner-03` | Success Toast | sonner | Free | adapted | sonner, ui:button | — | https://shadcndashboard.dev/components/sonner |
| `sonner-04` | Custom PR Merge | sonner | Free | observed | sonner, ui:avatar, ui:button, ui:separator, lucide-react | — | https://shadcndashboard.dev/components/sonner |
| `sonner-05` | Custom Sync Status | sonner | Free | observed | sonner, ui:button, ui:separator, lucide-react | — | https://shadcndashboard.dev/components/sonner |
| `sonner-06` | Success Payout | sonner | Free | observed | motion, sonner, ui:button, ui:spinner, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/sonner |
| `sonner-07` | Failed Payout | sonner | Free | observed | motion, sonner, ui:button, ui:spinner, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/sonner |
| `pagination-01` | Default | pagination | Free | adapted | motion, ui:pagination, @/lib/utils | — | https://shadcndashboard.dev/components/pagination |
| `pagination-02` | With Ellipsis | pagination | Free | observed | motion, ui:pagination, @/lib/utils | — | https://shadcndashboard.dev/components/pagination |
| `pagination-03` | Hash | pagination | Free | observed | motion, lucide-react, ui:pagination, ui:input, ui:button | — | https://shadcndashboard.dev/components/pagination |
| `scroll-area-01` | File List | scroll-area | Free | observed | ui:scroll-area, ui:badge, ui:button, lucide-react | — | https://shadcndashboard.dev/components/scroll-area |
| `scroll-area-02` | Profile Cards | scroll-area | Free | observed | ui:scroll-area, ui:avatar | — | https://shadcndashboard.dev/components/scroll-area |
| `scroll-area-03` | Vertical Gallery | scroll-area | Free | observed | ui:scroll-area | — | https://shadcndashboard.dev/components/scroll-area |
| `collapsible-01` | Release Changelog | collapsible | Free | observed | ui:collapsible, ui:badge, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/collapsible |
| `collapsible-02` | Dashboard Sidebar | collapsible | Free | observed | ui:collapsible, ui:badge, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/collapsible |
| `collapsible-03` | API Keys Manager | collapsible | Free | observed | ui:badge, ui:button, ui:card, ui:collapsible, ui:dropdown-menu, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/collapsible |
| `progress-01` | Simple Upload | progress | Free | adapted | ui:progress, ui:button, lucide-react | — | https://shadcndashboard.dev/components/progress |
| `progress-02` | Onboarding Stepper | progress | Free | observed | ui:progress, ui:button | — | https://shadcndashboard.dev/components/progress |
| `progress-03` | Skills Dashboard | progress | Free | observed | ui:progress, ui:badge, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/progress |
| `progress-04` | Shimmer Status Progress | progress | Free | observed | motion, ui:progress, @/lib/utils | — | https://shadcndashboard.dev/components/progress |
| `context-menu-01` | Animated Actions | context-menu | Free | observed | motion, lucide-react, ui:separator, ui:kbd, @/lib/utils | — | https://shadcndashboard.dev/components/context-menu |
| `context-menu-02` | Radial Bubble | context-menu | Free | observed | motion, lucide-react, @/lib/utils | — | https://shadcndashboard.dev/components/context-menu |
| `code-block-01` | Default | code-block | Free | observed | ui:code-block, ui:button | shiki + @/components/ui/code-block (not installed/published); ui:code-block | https://shadcndashboard.dev/components/code-block |
| `code-block-02` | Scrollable | code-block | Free | observed | ui:code-block, ui:button, ui:card | shiki + @/components/ui/code-block (not installed/published); ui:code-block | https://shadcndashboard.dev/components/code-block |
| `code-block-03` | Custom Background | code-block | Free | observed | ui:code-block, ui:button | shiki + @/components/ui/code-block (not installed/published); ui:code-block | https://shadcndashboard.dev/components/code-block |
| `code-block-04` | Highlighted Line | code-block | Free | observed | ui:code-block, ui:button | shiki + @/components/ui/code-block (not installed/published); ui:code-block | https://shadcndashboard.dev/components/code-block |
| `code-block-05` | Multi File | code-block | Free | observed | ui:code-block, ui:avatar, ui:button | shiki + @/components/ui/code-block (not installed/published); ui:code-block | https://shadcndashboard.dev/components/code-block |
| `code-block-06` | Language Tabs | code-block | Free | observed | ui:code-block, ui:button, ui:input | shiki + @/components/ui/code-block (not installed/published); ui:code-block | https://shadcndashboard.dev/components/code-block |
| `code-block-07` | Install Command | code-block | Free | observed | ui:code-block | shiki + @/components/ui/code-block (not installed/published); ui:code-block | https://shadcndashboard.dev/components/code-block |
| `dropdown-menu-01` | User Profile | dropdown-menu | Free | observed | ui:avatar, ui:dropdown-menu, lucide-react | — | https://shadcndashboard.dev/components/dropdown-menu |
| `dropdown-menu-02` | Notifications | dropdown-menu | Free | observed | ui:dropdown-menu, ui:badge, ui:button, @/lib/utils, lucide-react | — | https://shadcndashboard.dev/components/dropdown-menu |
| `kbd-01` | KBD in Button | kbd | Free | observed | lucide-react, ui:button, ui:kbd, ui:switch | — | https://shadcndashboard.dev/components/kbd |
| `kbd-02` | KBD Group | kbd | Free | observed | ui:kbd, ui:switch | — | https://shadcndashboard.dev/components/kbd |
| `kbd-03` | KBD in Tooltip | kbd | Free | observed | ui:button, ui:button-group, ui:kbd, ui:switch, ui:tooltip | — | https://shadcndashboard.dev/components/kbd |
| `kbd-04` | KBD in Search Input | kbd | Free | observed | lucide-react, ui:input-group, ui:kbd, ui:switch | — | https://shadcndashboard.dev/components/kbd |
| `kbd-05` | KBD Generator | kbd | Free | observed | lucide-react, ui:button, ui:input, ui:kbd, ui:switch, @/lib/utils | — | https://shadcndashboard.dev/components/kbd |
| `label-01` | With Checkbox | label | Free | observed | ui:checkbox, ui:label | — | https://shadcndashboard.dev/components/label |
| `label-02` | With Input | label | Free | observed | ui:input, ui:label | — | https://shadcndashboard.dev/components/label |
| `label-03` | With Badge | label | Free | observed | ui:badge, ui:input, ui:label | — | https://shadcndashboard.dev/components/label |
| `label-04` | With Textarea | label | Free | observed | ui:label, ui:textarea | — | https://shadcndashboard.dev/components/label |
| `label-05` | With Switch | label | Free | observed | ui:label, ui:switch | — | https://shadcndashboard.dev/components/label |
| `label-06` | Floating Label | label | Free | observed | lucide-react, motion, ui:input, ui:label, @/lib/utils | — | https://shadcndashboard.dev/components/label |

## Input

121 variantes (121 Free / 0 Pro)

| ID | Nome | Componente | Licença | Status | Dependências | Bloqueios | URL oficial |
|---|---|---|---|---|---|---|---|
| `button-01` | With Icon | button | Free | adapted | ui:button, lucide-react | — | https://shadcndashboard.dev/components/button |
| `button-02` | Shiny Text | button | Free | observed | ui:button | — | https://shadcndashboard.dev/components/button |
| `button-03` | Shine Hover | button | Free | observed | ui:button | — | https://shadcndashboard.dev/components/button |
| `button-04` | Heartbeat Effect | button | Free | observed | ui:button | — | https://shadcndashboard.dev/components/button |
| `button-05` | Get Figma File | button | Free | observed | ui:button | — | https://shadcndashboard.dev/components/button |
| `button-06` | Animated Border | button | Free | observed | ui:button, lucide-react | — | https://shadcndashboard.dev/components/button |
| `button-07` | Social | button | Free | observed | ui:button | — | https://shadcndashboard.dev/components/button |
| `button-08` | Social Icon | button | Free | observed | ui:button | — | https://shadcndashboard.dev/components/button |
| `button-09` | Outline With Icon | button | Free | observed | ui:button, lucide-react | — | https://shadcndashboard.dev/components/button |
| `button-10` | Save | button | Free | observed | ui:button, lucide-react | — | https://shadcndashboard.dev/components/button |
| `button-11` | Cancel | button | Free | observed | ui:button, lucide-react | — | https://shadcndashboard.dev/components/button |
| `button-12` | Default | button | Free | observed | ui:button | — | https://shadcndashboard.dev/components/button |
| `button-13` | Size XS | button | Free | observed | ui:button | — | https://shadcndashboard.dev/components/button |
| `button-14` | Size SM | button | Free | observed | ui:button | — | https://shadcndashboard.dev/components/button |
| `button-15` | Size LG | button | Free | observed | ui:button | — | https://shadcndashboard.dev/components/button |
| `button-16` | Ripple Spotlight | button | Free | observed | ui:button, @/lib/utils | — | https://shadcndashboard.dev/components/button |
| `button-17` | Blob Fill | button | Free | observed | ui:button | — | https://shadcndashboard.dev/components/button |
| `button-18` | Promo Code Copy | button | Free | observed | lucide-react, ui:button, @/lib/utils | — | https://shadcndashboard.dev/components/button |
| `button-19` | Interactive Hover | button | Free | observed | lucide-react, ui:button, @/lib/utils | — | https://shadcndashboard.dev/components/button |
| `button-group-01` | Default | button-group | Free | observed | ui:button, ui:button-group, lucide-react | — | https://shadcndashboard.dev/components/button-group |
| `button-group-02` | Vertical | button-group | Free | observed | ui:button, ui:button-group, lucide-react | — | https://shadcndashboard.dev/components/button-group |
| `button-group-03` | Pagination | button-group | Free | observed | ui:button, ui:button-group, lucide-react | — | https://shadcndashboard.dev/components/button-group |
| `button-group-04` | With Separator | button-group | Free | observed | ui:button, ui:button-group, lucide-react | — | https://shadcndashboard.dev/components/button-group |
| `button-group-05` | With Select | button-group | Free | observed | ui:button, ui:button-group, ui:select | — | https://shadcndashboard.dev/components/button-group |
| `button-group-06` | Vercel Style | button-group | Free | observed | ui:button, ui:button-group, lucide-react | — | https://shadcndashboard.dev/components/button-group |
| `input-01` | Date | input | Free | observed | lucide-react, ui:input, ui:label | — | https://shadcndashboard.dev/components/input |
| `input-02` | Time | input | Free | observed | lucide-react, ui:input, ui:label | — | https://shadcndashboard.dev/components/input |
| `input-03` | Currency | input | Free | observed | lucide-react, ui:input, ui:label | — | https://shadcndashboard.dev/components/input |
| `input-04` | Real-time Validation | input | Free | observed | lucide-react, ui:input, ui:label, ui:button | — | https://shadcndashboard.dev/components/input |
| `input-05` | Start Select | input | Free | observed | ui:input, ui:label, ui:select | — | https://shadcndashboard.dev/components/input |
| `input-06` | Character Counter | input | Free | observed | ui:input, ui:label | — | https://shadcndashboard.dev/components/input |
| `input-07` | Controls | input | Free | observed | lucide-react, ui:button, ui:input, ui:label | — | https://shadcndashboard.dev/components/input |
| `input-08` | Add-ons | input | Free | observed | ui:input, ui:label | — | https://shadcndashboard.dev/components/input |
| `input-09` | Floating Label | input | Free | observed | ui:input | — | https://shadcndashboard.dev/components/input |
| `input-10` | Clear Button | input | Free | observed | lucide-react, ui:button, ui:input, ui:label | — | https://shadcndashboard.dev/components/input |
| `input-11` | End Inline Button | input | Free | observed | lucide-react, ui:button, ui:input, ui:label, @/lib/utils | — | https://shadcndashboard.dev/components/input |
| `input-12` | End Button | input | Free | observed | ui:button, ui:input, ui:label | — | https://shadcndashboard.dev/components/input |
| `input-13` | File | input | Free | observed | ui:input, ui:label | — | https://shadcndashboard.dev/components/input |
| `input-14` | Error | input | Free | observed | ui:input | — | https://shadcndashboard.dev/components/input |
| `input-15` | Required | input | Free | observed | ui:input, ui:label, lucide-react | — | https://shadcndashboard.dev/components/input |
| `input-16` | Standard | input | Free | adapted | ui:input | — | https://shadcndashboard.dev/components/input |
| `input-17` | With Label | input | Free | observed | ui:input, ui:label | — | https://shadcndashboard.dev/components/input |
| `input-18` | Disabled | input | Free | observed | ui:input, ui:label | — | https://shadcndashboard.dev/components/input |
| `input-19` | Animated Checkmark | input | Free | observed | motion, lucide-react, ui:input, ui:label, ui:button, @/lib/utils | — | https://shadcndashboard.dev/components/input |
| `input-mask-01` | Card Number | input-mask | Free | adapted | lucide-react, ui:input, ui:label | — | https://shadcndashboard.dev/components/input-mask |
| `input-mask-02` | Card Expiry | input-mask | Free | observed | lucide-react, ui:input, ui:label | — | https://shadcndashboard.dev/components/input-mask |
| `input-mask-03` | MAC Address | input-mask | Free | observed | lucide-react, ui:input, ui:label | — | https://shadcndashboard.dev/components/input-mask |
| `textarea-01` | Feedback | textarea | Free | observed | ui:label, ui:textarea | — | https://shadcndashboard.dev/components/textarea |
| `textarea-02` | With Icon | textarea | Free | observed | lucide-react, ui:textarea, ui:label | — | https://shadcndashboard.dev/components/textarea |
| `textarea-03` | Required | textarea | Free | observed | ui:label, ui:textarea | — | https://shadcndashboard.dev/components/textarea |
| `textarea-04` | With Button | textarea | Free | observed | ui:button, ui:label, ui:textarea | — | https://shadcndashboard.dev/components/textarea |
| `textarea-05` | Auto Growing | textarea | Free | observed | ui:label, ui:textarea | — | https://shadcndashboard.dev/components/textarea |
| `textarea-06` | Characters Left | textarea | Free | observed | ui:label, ui:textarea | — | https://shadcndashboard.dev/components/textarea |
| `textarea-07` | Floating Label | textarea | Free | observed | ui:textarea | — | https://shadcndashboard.dev/components/textarea |
| `textarea-08` | Helper Text | textarea | Free | observed | ui:label, ui:textarea | — | https://shadcndashboard.dev/components/textarea |
| `textarea-09` | Disabled | textarea | Free | observed | ui:label, ui:textarea | — | https://shadcndashboard.dev/components/textarea |
| `select-01` | Required | select | Free | adapted | ui:label, ui:select | — | https://shadcndashboard.dev/components/select |
| `select-02` | With Icon | select | Free | observed | ui:label, ui:select, lucide-react | — | https://shadcndashboard.dev/components/select |
| `select-03` | With Status | select | Free | observed | lucide-react, ui:label, ui:select | — | https://shadcndashboard.dev/components/select |
| `select-04` | Timezone | select | Free | observed | ui:label, ui:select | — | https://shadcndashboard.dev/components/select |
| `select-05` | Overlapping Label | select | Free | observed | ui:select | — | https://shadcndashboard.dev/components/select |
| `select-06` | Multiple Options | select | Free | observed | ui:label, ui:multi-select | @/components/ui/multi-select (not published in base registry); ui:multi-select | https://shadcndashboard.dev/components/select |
| `select-07` | Avatars | select | Free | observed | ui:avatar, ui:label, ui:select | — | https://shadcndashboard.dev/components/select |
| `select-08` | Leading Text | select | Free | observed | ui:label, ui:select | — | https://shadcndashboard.dev/components/select |
| `select-09` | Separator | select | Free | observed | ui:label, ui:select | — | https://shadcndashboard.dev/components/select |
| `combobox-01` | With Icons | combobox | Free | adapted | ui:combobox, ui:input-group, lucide-react | — | https://shadcndashboard.dev/components/combobox |
| `combobox-02` | Multi-select | combobox | Free | observed | ui:combobox | — | https://shadcndashboard.dev/components/combobox |
| `combobox-03` | With Add Button | combobox | Free | observed | lucide-react, ui:button, ui:combobox | — | https://shadcndashboard.dev/components/combobox |
| `combobox-04` | Timezone | combobox | Free | observed | ui:combobox | — | https://shadcndashboard.dev/components/combobox |
| `combobox-05` | Users | combobox | Free | observed | ui:avatar, ui:combobox, ui:input-group | — | https://shadcndashboard.dev/components/combobox |
| `combobox-06` | With Flag | combobox | Free | observed | ui:combobox, ui:input-group | — | https://shadcndashboard.dev/components/combobox |
| `checkbox-01` | Sizes | checkbox | Free | adapted | ui:checkbox | — | https://shadcndashboard.dev/components/checkbox |
| `checkbox-02` | Vertical Group | checkbox | Free | observed | lucide-react, ui:checkbox, ui:label | — | https://shadcndashboard.dev/components/checkbox |
| `checkbox-03` | Colors | checkbox | Free | observed | ui:checkbox, ui:label | — | https://shadcndashboard.dev/components/checkbox |
| `checkbox-04` | Todo List | checkbox | Free | observed | ui:checkbox, ui:label | — | https://shadcndashboard.dev/components/checkbox |
| `checkbox-05` | List Group | checkbox | Free | observed | lucide-react, ui:checkbox, ui:label | — | https://shadcndashboard.dev/components/checkbox |
| `checkbox-06` | Form | checkbox | Free | observed | ui:button, ui:checkbox, ui:label | — | https://shadcndashboard.dev/components/checkbox |
| `checkbox-07` | Custom Icons | checkbox | Free | observed | lucide-react, @base-ui/react | — | https://shadcndashboard.dev/components/checkbox |
| `checkbox-08` | Dashed Border | checkbox | Free | observed | ui:checkbox, ui:label | — | https://shadcndashboard.dev/components/checkbox |
| `checkbox-09` | Tree | checkbox | Free | observed | lucide-react, @base-ui/react, ui:label | — | https://shadcndashboard.dev/components/checkbox |
| `radio-group-01` | Motion Radio | radio-group | Free | observed | ui:label, ui:radio-group | — | https://shadcndashboard.dev/components/radio-group |
| `radio-group-02` | Default | radio-group | Free | observed | @hookform/resolvers, react-hook-form, zod, @/app/hooks/use-toast, ui:button, ui:field, ui:radio-group | react-hook-form, zod, @/app/hooks/use-toast | https://shadcndashboard.dev/components/radio-group |
| `radio-group-03` | With Icon | radio-group | Free | adapted | ui:label, ui:radio-group, lucide-react | — | https://shadcndashboard.dev/components/radio-group |
| `radio-group-04` | Card | radio-group | Free | observed | ui:label, ui:radio-group, lucide-react | — | https://shadcndashboard.dev/components/radio-group |
| `radio-group-05` | Horizontal | radio-group | Free | observed | ui:label, ui:radio-group | — | https://shadcndashboard.dev/components/radio-group |
| `radio-group-06` | With Badge | radio-group | Free | observed | ui:badge, ui:label, ui:radio-group, @/lib/utils | — | https://shadcndashboard.dev/components/radio-group |
| `switch-01` | Active Effect | switch | Free | observed | ui:label, ui:switch | — | https://shadcndashboard.dev/components/switch |
| `switch-02` | With Icon | switch | Free | observed | ui:switch, ui:label, lucide-react | — | https://shadcndashboard.dev/components/switch |
| `switch-03` | Toggle Theme | switch | Free | observed | ui:switch, @/lib/utils, lucide-react | — | https://shadcndashboard.dev/components/switch |
| `switch-04` | With Description | switch | Free | observed | ui:label, ui:switch | — | https://shadcndashboard.dev/components/switch |
| `switch-05` | With Label | switch | Free | observed | ui:label, ui:switch | — | https://shadcndashboard.dev/components/switch |
| `switch-06` | Custom Colors | switch | Free | observed | ui:switch | — | https://shadcndashboard.dev/components/switch |
| `slider-01` | Volume | slider | Free | observed | ui:slider, @/lib/utils, lucide-react | — | https://shadcndashboard.dev/components/slider |
| `slider-02` | Emoji Rating | slider | Free | observed | ui:slider, @/lib/utils | — | https://shadcndashboard.dev/components/slider |
| `slider-03` | Temperature | slider | Free | observed | lucide-react, ui:slider, @/lib/utils | — | https://shadcndashboard.dev/components/slider |
| `slider-04` | Modern Volume | slider | Free | observed | @number-flow/react, ui:slider | @number-flow/react | https://shadcndashboard.dev/components/slider |
| `date-picker-01` | Date & Time Picker | date-picker | Free | adapted | date-fns, lucide-react, @/lib/utils, ui:button, ui:calendar, ui:input, ui:label, ui:popover | — | https://shadcndashboard.dev/components/date-picker |
| `date-picker-02` | Date Range | date-picker | Free | observed | lucide-react, date-fns, react-day-picker, @/lib/utils, ui:button, ui:calendar, ui:popover, ui:label | — | https://shadcndashboard.dev/components/date-picker |
| `file-upload-01` | Dropzone | file-upload | Free | adapted | @/lib/utils, react-dropzone, motion, lucide-react | — | https://shadcndashboard.dev/components/file-upload |
| `autocomplete-01` | Default | autocomplete | Free | observed | ui:label, ui:autocomplete | @/components/ui/autocomplete (not published in base registry); ui:autocomplete | https://shadcndashboard.dev/components/autocomplete |
| `autocomplete-02` | Size Variants | autocomplete | Free | observed | ui:label, ui:autocomplete | @/components/ui/autocomplete (not published in base registry); ui:autocomplete | https://shadcndashboard.dev/components/autocomplete |
| `autocomplete-03` | Vanish Animation | autocomplete | Free | observed | motion, lucide-react, ui:button, ui:label, ui:autocomplete, @/lib/utils | @/components/ui/autocomplete (not published in base registry); ui:autocomplete | https://shadcndashboard.dev/components/autocomplete |
| `autocomplete-04` | Team Member Search | autocomplete | Free | observed | motion, ui:avatar, ui:label, ui:autocomplete, @/lib/utils | @/components/ui/autocomplete (not published in base registry); ui:autocomplete | https://shadcndashboard.dev/components/autocomplete |
| `autocomplete-05` | Async Search | autocomplete | Free | observed | motion, lucide-react, ui:avatar, ui:label, ui:autocomplete | @/components/ui/autocomplete (not published in base registry); ui:autocomplete | https://shadcndashboard.dev/components/autocomplete |
| `autocomplete-06` | With Icon | autocomplete | Free | observed | motion, ui:autocomplete, ui:label, lucide-react | @/components/ui/autocomplete (not published in base registry); ui:autocomplete | https://shadcndashboard.dev/components/autocomplete |
| `command-01` | Shortcut Menu | command | Free | observed | lucide-react, ui:button, ui:command | — | https://shadcndashboard.dev/components/command |
| `command-02` | Scrollable | command | Free | observed | lucide-react, ui:button, ui:command | — | https://shadcndashboard.dev/components/command |
| `command-03` | Palette | command | Free | observed | lucide-react, ui:button, ui:command | — | https://shadcndashboard.dev/components/command |
| `command-04` | Team Member Search | command | Free | observed | lucide-react, ui:avatar, ui:button, ui:command | — | https://shadcndashboard.dev/components/command |
| `command-05` | Developer Actions | command | Free | observed | lucide-react, ui:button, ui:command | — | https://shadcndashboard.dev/components/command |
| `command-06` | Search Files | command | Free | observed | lucide-react, ui:button, ui:kbd, ui:command | — | https://shadcndashboard.dev/components/command |
| `command-07` | Filter Search | command | Free | observed | ui:command, ui:radio-group, ui:checkbox, ui:label, ui:button, lucide-react | — | https://shadcndashboard.dev/components/command |
| `input-otp-01` | Default | input-otp | Free | adapted | ui:input-otp | — | https://shadcndashboard.dev/components/input-otp |
| `input-otp-02` | Digits Only | input-otp | Free | observed | input-otp, ui:field, ui:input-otp | — | https://shadcndashboard.dev/components/input-otp |
| `input-otp-03` | With Separator | input-otp | Free | observed | ui:input-otp | — | https://shadcndashboard.dev/components/input-otp |
| `input-otp-04` | Disabled | input-otp | Free | observed | ui:input-otp | — | https://shadcndashboard.dev/components/input-otp |
| `input-otp-05` | Controlled | input-otp | Free | observed | ui:input-otp | — | https://shadcndashboard.dev/components/input-otp |
| `input-otp-06` | Invalid | input-otp | Free | observed | ui:field, ui:input-otp | — | https://shadcndashboard.dev/components/input-otp |
| `input-otp-07` | Four Digits | input-otp | Free | observed | input-otp, ui:input-otp | — | https://shadcndashboard.dev/components/input-otp |
| `input-otp-08` | Alphanumeric | input-otp | Free | observed | input-otp, ui:input-otp | — | https://shadcndashboard.dev/components/input-otp |
| `input-otp-09` | Animated | input-otp | Free | observed | @/lib/utils, motion, input-otp | — | https://shadcndashboard.dev/components/input-otp |

