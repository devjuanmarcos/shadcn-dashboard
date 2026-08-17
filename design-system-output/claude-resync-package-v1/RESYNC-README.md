# Shadcn Dashboard — Complete Native Design System Resync

This package is the source-of-truth supplement for the existing Claude Design System:

- Claude Design System ID: `792104b8-4262-4611-9351-8ef5a0fc1374`
- Local source: `D:\DEVJUANMARCOS\PROJETOS\TEMPLATES\shadcndashboard`
- Source commit: `89ef030`
- Purpose: update the existing global Design System; do not create a new project.

## Required correction

Read every file in this package and reconcile it against the existing Design System. Preserve the source values exactly, including `text-xs`, `text-sm`, explicit pixel sizes, line heights, letter spacing, responsive overrides, motion, icons, fonts, and asset paths.

The update must add or correct every source primitive and explicitly cover these previously unverified families:

- Alert Dialog
- Chart
- Combobox
- Direction
- Pagination
- Sonner / Toaster

Do not replace source components with generic approximations. Keep product assemblies as UI-kit examples and primitives as reusable components.

## Acceptance gates

1. All 55 files under `src/components/ui` are represented by a named reusable component or an explicitly documented source-equivalent.
2. All animated components, layouts, views, CSS files, fonts, SVGs, raster assets, and icon sources are inventoried and incorporated or explicitly excluded with provenance.
3. The Design System contains real source fonts and asset files where available, not only screenshots or asset inventories.
4. `styles.css` imports every token/font CSS file.
5. Each component family has `.jsx`, `.d.ts`, `.prompt.md`, and a `@dsCard` specimen.
6. UI kits cover admin/dashboard, blog, notes, tickets, and auth surfaces present in the source.
7. Return a final coverage report listing every local source path and its native destination.
