# Token inventory

Primary source: `src/css/globals.css`.

The file defines Tailwind v4 `@theme` mappings, semantic color variables, radius aliases, local font families, chart colors, sidebar colors, and shadow tokens. The complete raw variable extraction is in [raw-css-vars.md](raw-css-vars.md).

Status labels:

- `observed`: present in source code;
- `inferred`: interpretation required to describe usage;
- `recommended`: proposed normalization for the future Claude Design system.

The source typography intentionally uses `text-xs`, `text-sm`, and an explicit 14px declaration in `src/css/pages/app.css`. Preserve these values and their contexts exactly for pixel-perfect reconstruction.
