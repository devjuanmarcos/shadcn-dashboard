# Runtime validation

## HTTP checks

The Vite development server was started with:

```powershell
npm run dev -- --host 127.0.0.1
```

Verified:

- `http://127.0.0.1:5173/` returned HTTP 200;
- `http://127.0.0.1:5173/apps/blog/manage-blog` returned HTTP 200;
- production build passed before this harvest with `npm run build`.

The repository's `npm run lint` did not execute successfully because `npm install` resolved ESLint 10 while the repository contains a legacy `.eslintrc.cjs`; ESLint 10 requires an `eslint.config.*` file. This is an existing tooling compatibility issue, not a design-system finding.

## Visual gate

Status: `fallback-validated`.

The original kernel-assets bootstrap failure was corrected in the local Codex runtime configuration. The runtime now starts, but the host reports no registered in-app browser instance. To keep the validation evidence trustworthy, the route was rendered in an isolated Chrome instance through the local Playwright fallback.

Evidence collected:

- desktop screenshot: [`screenshots/manage-blog-desktop.png`](../screenshots/manage-blog-desktop.png);
- mobile screenshot: [`screenshots/manage-blog-mobile.png`](../screenshots/manage-blog-mobile.png);
- both viewports rendered the `/apps/blog/manage-blog` route;
- no horizontal document overflow was detected in either viewport;
- the page title, sidebar, breadcrumb, Blog List card, table, pagination, and mobile header were rendered.

The first fallback pass captured a real React hydration/accessibility warning: a `TooltipTrigger` rendered a `<button>` around another `<button>` in the Manage Blog controls. The controls were corrected to use Base UI's `render` composition, preserving one interactive element per trigger.

After the correction, the fallback browser verified:

- zero `button button` descendants;
- zero console errors or hydration warnings;
- search control still opens the search input;
- desktop and mobile screenshots regenerated successfully.

Native Claude Design handoff remains pending until the collected package is reviewed and the artifact creation step is explicitly started.

## Reusable fallback

When the native Codex browser is unavailable, use [`D:\DEVJUANMARCOS\TOOLS\playwright-visual.ps1`](../../../../TOOLS/playwright-visual.ps1) to open a headed Playwright session directly from PowerShell. The fallback was revalidated after this documentation was created and produced the same route snapshot with zero console errors.

## Dependency notes

`npm install` reported 5 audit findings: 1 moderate and 4 high. These are dependency audit findings and were not changed as part of the source clone or harvest.
