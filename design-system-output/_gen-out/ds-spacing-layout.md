# Spacing & Layout

Fonte: `src/css/globals.css`, `design-system-output/responsive/breakpoints.md`, `src/layouts/full/vertical/`.

## Raio e sombra (reafirmados de tokens.md)

| Token | Valor | Status |
|---|---|---|
| `--radius` | `8px` | observed |
| `--radius-lg` | `7px` (`@theme`) | observed |
| `--shadow-sm` | `0 .125rem .25rem rgba(0,0,0,.075)` | observed |
| `--shadow-md` | `0 1px 4px rgba(133,146,173,.2)` | observed |
| `--shadow-lg` | `0 1rem 3rem rgba(0,0,0,.175)` | observed |
| `--shadow-btn-shadow` | `0 9px 17.5px rgba(0,0,0,.05)` | observed |

Forma de controle: `rounded-lg` (input/botão), `rounded-xl` (card), `rounded-full` (pill) — `src/components/shadcn-dashboard-library/tokens.ts`, `observed`.

## Layout shell

- `FullLayout` para telas de aplicação, `BlankLayout` para telas de auth/erro — `observed` (`design-system-report.md`).
- Sidebar colapsável com suporte mobile; oculta labels de menu no estado colapsado — `observed` (`src/layouts/full/vertical/sidebar/`).
- Corpo de tabela envolto em `overflow-x-auto` — `observed`.

## Breakpoints observados (uso ad hoc via Tailwind, sem tabela de breakpoints nomeada dedicada)

| Utilitário observado | Contexto | Status |
|---|---|---|
| `sm:flex-row` | Cabeçalho Manage Blog muda de vertical para horizontal no breakpoint `sm` | observed |
| `md:mb-0`, `md:gap-2` | Espaçamento de controles do cabeçalho | observed |
| `sm:max-w-md` | Diálogo de confirmação de exclusão | observed |

Breakpoints Tailwind padrão (`sm`/`md`/`lg`/`xl`/`2xl`) são os usados pelo projeto; nenhum breakpoint customizado foi encontrado no CSS auditado — `observed`.

## Pendência de validação visual (recommended)

- Capturar e inspecionar 1920×1080, 1024×768 e 390×844 (exigido pelo prompt) e adicionalmente 1440/768/375/320 (recomendado pelo harvest anterior) para confirmar ausência de overflow horizontal fora da tabela intencionalmente rolável.
- Nenhuma tabela de espaçamento numérica nomeada (ex.: `space-1..space-12`) foi encontrada além da escala padrão do Tailwind; o projeto não define um token de espaçamento customizado global.
