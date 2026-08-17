# Typography

Fonte: `src/css/globals.css`, `src/components/shadcn-dashboard-library/tokens.ts`, `design-system-output/tokens/raw-css-vars.md`.

## Famílias

| Uso | Família | Token CSS | Status |
|---|---|---|---|
| Sans (padrão) | Geist (variable) | `--font-geist` → classe `font-sans` | observed |
| Mono | Geist Mono (variable) | `--font-geist-mono` → classe `font-mono` | observed |

Fontes carregadas localmente como woff2 variable fonts (`/fonts/geist-sans/Geist-Variable.woff2`, `/fonts/geist-mono/GeistMono-Variable.woff2`), sem dependência de Google Fonts em runtime — `observed`.

## Papéis semânticos

| Papel | Classes | Fonte | Status |
|---|---|---|---|
| Corpo | `text-sm` | `dashboardLibraryTokens.typography.body` | observed |
| Título | `font-semibold tracking-tight` | `dashboardLibraryTokens.typography.heading` | observed |

## Regra de fonte mínima deste design system

A fonte mínima aceitável neste projeto de design system é **16px**. O snapshot oficial do Shadcn Dashboard usa deliberadamente `text-xs` (12px) e `text-sm` (14px) em muitos componentes — esses valores são preservados nos arquivos `variants/` sem alteração, pois fazem parte da reconstrução pixel-perfect, e ficam marcados como `source-observed` para revisão de fidelidade em vez de promovidos como recomendação de novo produto.

| Escala observada no snapshot | Valor aproximado | Status |
|---|---|---|
| `text-xs` | 12px | source-observed |
| `text-sm` | 14px | source-observed |
| `text-40` (token custom) | 40px | observed |

## Lacunas (recommended)

- Não há uma escala tipográfica nomeada e documentada (ex.: `display/h1/h2/body/caption`) além das classes utilitárias Tailwind usadas ad hoc por componente — recomenda-se consolidar isso em uma etapa futura sem alterar os arquivos `variants/` originais.
- Line-height e tracking por nível de heading não estão centralizados; hoje vêm por classe Tailwind no ponto de uso.
