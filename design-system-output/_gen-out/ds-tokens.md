# Tokens

Fonte: `src/css/globals.css` (`:root` linhas ~100–137, `.dark` linhas ~139–170) e `src/components/shadcn-dashboard-library/tokens.ts`. Todos os valores abaixo são `observed` (lidos diretamente do CSS), salvo indicação contrária.

## Tipografia

| Token | Valor | Fonte | Status |
|---|---|---|---|
| `--font-geist` | `'Geist', sans-serif` | `src/css/globals.css:100` | observed |
| `--font-geist-mono` | `'Geist Mono', monospace` | `src/css/globals.css:101` | observed |
| Geist variable font | `/fonts/geist-sans/Geist-Variable.woff2` | `src/css/globals.css:28-34` | observed |
| Geist Mono variable font | `/fonts/geist-mono/GeistMono-Variable.woff2` | `src/css/globals.css:36-42` | observed |

Ver detalhes de escala em [typography.md](../typography.md).

## Geometria e efeitos

| Token | Valor | Fonte | Status |
|---|---|---|---|
| `--radius` | `8px` | `src/css/globals.css:128` | observed |
| `--radius-lg` | `7px` (em `@theme`; alias semântico em outro ponto) | `src/css/globals.css:50,92` | observed |
| `--shadow-lg` | `0 1rem 3rem rgba(0,0,0,.175)` | `src/css/globals.css:46` | observed |
| `--shadow-sm` | `0 .125rem .25rem rgba(0,0,0,.075)` | `src/css/globals.css:47` | observed |
| `--shadow-md` | `0 1px 4px rgba(133,146,173,.2)` | `src/css/globals.css:48` | observed |
| `--shadow-btn-shadow` | `0 9px 17.5px rgba(0,0,0,.05)` | `src/css/globals.css:49` | observed |
| `--text-40` | `40px` | `src/css/globals.css:52` | observed |
| `--margin-30` | `30px` | `src/css/globals.css:51` | observed |

## Cor semântica

Ver tabela completa OKLCH light/dark em [color.md](../color.md).

## Motion

| Token | Valor | Fonte | Status |
|---|---|---|---|
| `--animate-scroll` | `scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite` | `src/css/globals.css:338` | observed |

Ver inventário de padrões de motion em [motion.md](../motion.md).

## Mapeamento para classes utilitárias (`shadcn-dashboard-library/tokens.ts`)

```ts
typography: { sans: 'font-sans', mono: 'font-mono', body: 'text-sm', heading: 'font-semibold tracking-tight' }
surfaces:   { background: 'bg-background', card: 'bg-card text-card-foreground', muted: 'bg-muted text-muted-foreground', border: 'border-border' }
actions:    { primary: 'bg-primary text-primary-foreground', secondary: 'bg-secondary text-secondary-foreground', destructive: 'bg-destructive text-destructive-foreground', focus: 'focus-visible:ring-2 focus-visible:ring-ring/30' }
shape:      { control: 'rounded-lg', card: 'rounded-xl', pill: 'rounded-full' }
charts:     { series: ['var(--chart-1)', ..., 'var(--chart-5)'], grid: 'var(--border)', muted: 'var(--muted-foreground)' }
motion:     { fast: 'duration-150', standard: 'duration-300', slow: 'duration-700', easing: 'ease-out' }
```

Fonte: `src/components/shadcn-dashboard-library/tokens.ts`. Status: `observed` (mapeamento existente no projeto, não inventado).

## Lacunas (recommended, não observed)

- Não há política nomeada de duração/easing/spring/distância/opacidade para motion além do mapeamento acima — a maior parte dos valores de motion vive no nível de componente (ver [motion.md](../motion.md)).
- `--radius-lg` tem dois valores distintos dependendo do ponto de leitura do CSS; recomenda-se unificar antes de expandir o token.
