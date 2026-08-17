# Claude Design brief: Shadcn Dashboard Design System

Create and publish a reusable, account/team-level Claude Design system extracted from the supplied Shadcn Dashboard codebase. Do not treat a single project with a `ds/` folder as the final deliverable. After the global system is created, create a separate consumer project to prove reuse.

The execution contract is `design-system-output/NATIVE-DESIGN-SYSTEM-CONTRACT.md`. Follow it literally. If the native response returns only a project or artifact identifier, the operation has produced the wrong deliverable and must not be marked complete.

## Source context

- Source: `D:\DEVJUANMARCOS\PROJETOS\TEMPLATES\shadcndashboard`
- Framework: Vite + React + TypeScript.
- Reference report: `design-system-output/design-system-report.md`.
- Reference tokens: `design-system-output/tokens/`.
- Reference component catalog: `design-system-output/components/`.
- Complete component inventory and Carbon/Claude mapping: `design-system-output/components/component-inventory.md`.
- Literal source coverage: `design-system-output/validation/all-source-files.md`.
- Literal asset coverage: `design-system-output/assets/all-assets.md`.
- Coverage and exclusions audit: `design-system-output/validation/coverage-audit.md`.
- Source provenance: commit `89ef030`.

## Required native output

First create the reusable global design system and return its native `design_system_id`, name, URL (if available), and published status. It must contain:

- base and semantic color tokens for light/dark mode;
- typography tokens based on Geist and Geist Mono;
- spacing, radius, border, shadow, chart, sidebar, and motion tokens;
- component documentation and examples for Button, Card, Badge, Avatar, Checkbox, Switch, Select, Tooltip, Dialog, Table, Pagination, Sidebar, Breadcrumb, Chart, and animated input;
- the complete component inventory grouped into primitives, animated components, domain compounds, dashboard/data components, shell components, and views-as-assemblies;
- every design-input file listed in the literal source inventory and every asset listed in the literal asset inventory; do not silently omit CSS, fonts, logos, SVGs, editor styles, spinner styles, layout modules, or view assemblies;
- an explicit exclusion log for API transport, mocks, dependencies, build output, and secrets, while preserving the visual states derived from those sources;
- a separate consumer project using the global system, with a Manage Blog demonstration screen;
- loading, empty, error, disabled, focus-visible, selected, expanded, success, and reduced-motion states where applicable.

## Constraints

- Reuse the supplied source evidence; do not invent a new brand direction.
- Do not clone a screenshot blindly. Reconstruct the reusable system and its composition rules.
- Follow the source typography pixel perfectly. Preserve every observed `text-xs`, `text-sm`, explicit pixel size, line-height, tracking, and responsive typography rule. Do not impose a new minimum font size.
- Use motion to communicate hierarchy and state, not decoration. Preserve reduced-motion fallbacks.
- Do not claim approval until the native preview, `project_id`, URL, `ds/` files, and responsive states are independently verified.
- Do not report the consumer project as the design system. Record both IDs and the explicit relationship `consumer_project -> global_design_system`.
