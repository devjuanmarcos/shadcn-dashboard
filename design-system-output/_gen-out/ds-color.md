# Color

Fonte: `src/css/globals.css` `:root` (light, linhas ~102–136) e `.dark` (linhas ~140–170). Espaço de cor: OKLCH. Todos os valores abaixo são `observed`.

## Semântica — Light

| Token | Valor OKLCH |
|---|---|
| `--background` | `oklch(1 0 0)` |
| `--foreground` | `oklch(0.145 0 0)` |
| `--card` | `oklch(1 0 0)` |
| `--popover` | `oklch(1 0 0)` |
| `--primary` | `oklch(0.205 0 0)` |
| `--secondary` | `oklch(0.97 0 0)` |
| `--muted` | `oklch(0.97 0 0)` |
| `--accent` | `oklch(0.97 0 0)` |
| `--destructive` | `oklch(0.577 0.245 27.325)` |
| `--border` | `oklch(0.922 0 0)` |
| `--input` | `oklch(0.922 0 0)` |
| `--ring` | `oklch(0.708 0 0)` |
| `--success` | `oklch(0.627 0.194 149.214)` |
| `--warning` | `oklch(0.795 0.184 86.047)` |
| `--error` | `oklch(0.577 0.245 27.325)` |
| `--sidebar` | `oklch(0.985 0 0)` |
| `--sidebar-foreground` | `oklch(0.145 0 0)` |
| `--sidebar-primary` | `oklch(0.205 0 0)` |
| `--sidebar-primary-foreground` | `oklch(0.985 0 0)` |
| `--sidebar-accent` | `oklch(0.97 0 0)` |
| `--sidebar-accent-foreground` | `oklch(0.205 0 0)` |
| `--sidebar-border` | `oklch(0.922 0 0)` |
| `--sidebar-ring` | `oklch(0.708 0 0)` |

## Semântica — Dark

| Token | Valor OKLCH |
|---|---|
| `--background` | `oklch(0.145 0 0)` |
| `--foreground` | `oklch(0.985 0 0)` |
| `--card` | `oklch(0.205 0 0)` |
| `--popover` | `oklch(0.205 0 0)` |
| `--primary` | `oklch(0.922 0 0)` |
| `--secondary` | `oklch(0.269 0 0)` |
| `--muted` | `oklch(0.269 0 0)` |
| `--accent` | `oklch(0.269 0 0)` |
| `--destructive` | `oklch(0.704 0.191 22.216)` |
| `--border` | `oklch(1 0 0 / 10%)` |
| `--input` | `oklch(1 0 0 / 15%)` |
| `--ring` | `oklch(0.556 0 0)` |
| `--sidebar` | `oklch(0.205 0 0)` |
| `--sidebar-foreground` | `oklch(0.985 0 0)` |
| `--sidebar-primary` | `oklch(0.488 0.243 264.376)` |
| `--sidebar-primary-foreground` | `oklch(0.985 0 0)` |
| `--sidebar-accent` | `oklch(0.269 0 0)` |
| `--sidebar-accent-foreground` | `oklch(0.985 0 0)` |
| `--sidebar-border` | `oklch(1 0 0 / 10%)` |
| `--sidebar-ring` | `oklch(0.556 0 0)` |

`--success`, `--warning`, `--error` não têm override próprio documentado em `.dark` no trecho auditado; herdam do light salvo verificação adicional — marcar como pendência de fidelidade.

## Gráficos (chart-1..5)

Mesmos valores em light e dark — `observed`:

| Token | Valor OKLCH |
|---|---|
| `--chart-1` | `oklch(0.646 0.222 41.116)` |
| `--chart-2` | `oklch(0.6 0.118 184.704)` |
| `--chart-3` | `oklch(0.398 0.07 227.392)` |
| `--chart-4` | `oklch(0.828 0.189 84.429)` |
| `--chart-5` | `oklch(0.769 0.188 70.08)` |

Uso em componentes de gráfico via `dashboardLibraryTokens.charts.series` (`src/components/shadcn-dashboard-library/tokens.ts`), consumido junto com `src/components/ui/chart.tsx`.

## Pendências (recommended)

- Confirmar visualmente se `--success`/`--warning`/`--error` têm override dedicado no tema dark (não encontrado no trecho auditado de `globals.css`).
- Nenhuma cor foi inventada; toda a tabela acima reflete diretamente os valores lidos do arquivo fonte.
