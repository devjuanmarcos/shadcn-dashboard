# Raw CSS variable evidence

## Typography

| Name | Value | Source | Status |
| --- | --- | --- | --- |
| `--font-geist` | `'Geist', sans-serif` | `src/css/globals.css:100` | observed |
| `--font-geist-mono` | `'Geist Mono', monospace` | `src/css/globals.css:101` | observed |
| Geist variable font | `/fonts/geist-sans/Geist-Variable.woff2` | `src/css/globals.css:28-34` | observed |
| Geist Mono variable font | `/fonts/geist-mono/GeistMono-Variable.woff2` | `src/css/globals.css:36-42` | observed |

## Geometry and effects

| Name | Value | Source | Status |
| --- | --- | --- | --- |
| `--radius` | `8px` | `src/css/globals.css:128` | observed |
| `--radius-lg` | `7px` in `@theme`, semantic alias elsewhere | `src/css/globals.css:50,92` | observed |
| `--shadow-lg` | `0 1rem 3rem rgba(0,0,0,.175)` | `src/css/globals.css:46` | observed |
| `--shadow-sm` | `0 .125rem .25rem rgba(0,0,0,.075)` | `src/css/globals.css:47` | observed |
| `--shadow-md` | `0 1px 4px rgba(133,146,173,.2)` | `src/css/globals.css:48` | observed |
| `--shadow-btn-shadow` | `0 9px 17.5px rgba(0,0,0,.05)` | `src/css/globals.css:49` | observed |
| `--text-40` | `40px` | `src/css/globals.css:52` | observed |
| `--margin-30` | `30px` | `src/css/globals.css:51` | observed |

## Semantic colors

The light theme defines `--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--chart-1` through `--chart-5`, `--success`, `--warning`, `--error`, and sidebar variables using OKLCH values. The dark theme overrides the same semantic names under `.dark`.

## Motion token

| Name | Value | Source | Status |
| --- | --- | --- | --- |
| `--animate-scroll` | `scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite` | `src/css/globals.css:338` | observed |

Recommended additions: named duration, easing, spring, distance, opacity, and reduced-motion tokens. The source currently expresses most motion values at component level.
