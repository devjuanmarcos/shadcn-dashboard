# Shadcn Dashboard Component Library Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the 307 collected Shadcn Dashboard variants into a validated, reusable component library without breaking the existing application.

**Architecture:** Keep the official source snapshots isolated in `src/components/shadcn-dashboard-library/variants`. Build a separate showcase route that imports variants explicitly, while the production primitives in `src/components/ui` remain the integration boundary. Promote components to production only after dependency, TypeScript, interaction, and visual validation.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Base UI/shadcn primitives, Recharts, Motion/Framer Motion, Playwright, Vitest or the repository's existing test runner.

---

## Current baseline

- 49 catalog components were audited.
- 300 Free variants and 7 Pro variants were collected through the official registry.
- The source collection is in `src/components/shadcn-dashboard-library/variants`.
- Registry-only support files are in `src/components/shadcn-dashboard-library/support/ui`.
- `npm run build` currently passes because the unadapted reference library is excluded from the application `tsconfig`.
- Existing routes, dashboard screens, and local primitives must remain unchanged unless a later task explicitly promotes a component.

## Plan 1 — Adapt imports and dependencies

**Objective:** Make every collected variant analyzable and promote only compatible dependencies into the project.

**Files:**

- Inspect: `src/components/shadcn-dashboard-library/variants/**/*.tsx`
- Inspect: `src/components/shadcn-dashboard-library/support/ui/**/*.tsx`
- Modify: `src/components/shadcn-dashboard-library/registry.ts`
- Create: `design-system-output/external-demo-harvest/DEPENDENCY-MATRIX.md`
- Modify only when promoted: `src/components/ui/*.tsx`, `package.json`, `package-lock.json`
- Test: `npm run build`, `npm run lint`

- [ ] Generate a dependency matrix with variant ID, imported primitive, npm dependency, missing alias, and promotion status.
- [ ] Classify imports into four groups: already available locally, available with a package install, registry support primitive, and source-specific/unsafe import.
- [ ] Compare every referenced primitive with `src/components/ui`; do not overwrite local files from the upstream registry.
- [ ] Add missing npm dependencies only when at least one selected production variant requires them and the package is compatible with the existing React/Vite versions.
- [ ] Adapt aliases such as `@/components/website-ui/*` to the closest local primitive only in a promoted copy, preserving the original snapshot untouched.
- [ ] Add a `sourceVariantId` and `sourceUrl` metadata entry for every promoted component in `registry.ts`.
- [ ] Run `npm run build` and `npm run lint`; expected result is PASS with no change to existing routes.

**Acceptance criteria:** Every one of the 307 variants has a documented dependency status; no local primitive is overwritten; the application build and lint remain green.

## Plan 2 — Create the internal showcase

**Objective:** Provide one route where all collected variants can be inspected by category, license, source ID, and state.

**Files:**

- Create: `src/views/component-library/index.tsx`
- Create: `src/views/component-library/component-catalog.ts`
- Create: `src/views/component-library/component-preview.tsx`
- Create: `src/views/component-library/component-filters.tsx`
- Modify: `src/routes/Router.tsx`
- Modify: `src/layouts/full/vertical/sidebar/sidebaritems.ts`
- Create: `design-system-output/external-demo-harvest/SHOWCASE-ROUTES.md`

- [ ] Define catalog metadata with `id`, `component`, `category`, `license`, `sourceUrl`, and `status`.
- [ ] Add route `/component-library` without changing `/`, `/2`, `/pages/tables`, or existing dashboard routes.
- [ ] Render a responsive two-column catalog on desktop and one-column catalog on mobile.
- [ ] Add filters for category, license, collected/adapted status, and text search.
- [ ] Add a source link and variant identifier to every preview card.
- [ ] Add a “render all states” mode for variants with interactive state examples.
- [ ] Add dark-mode verification to the showcase and ensure previews inherit the existing theme provider.
- [ ] Validate route navigation, filters, keyboard focus, dialogs, selects, tooltips, and responsive layout with Playwright.

**Acceptance criteria:** The route renders all 307 entries without crashing, filters update the visible set, every card exposes its source ID/license, and existing routes behave exactly as before.

## Plan 3 — Visual and interaction validation

**Objective:** Confirm that each variant preserves the official visual structure and behavior before production promotion.

**Files:**

- Create: `design-system-output/external-demo-harvest/validation/visual-validation-matrix.md`
- Create: `design-system-output/external-demo-harvest/validation/screenshots/`
- Create: `tests/component-library/catalog.spec.ts`
- Create: `tests/component-library/interactive-states.spec.ts`
- Create: `tests/component-library/visual-regression.spec.ts`
- Modify: `playwright.config.ts` only if the repository has no existing configuration

- [ ] Define viewports for desktop 1440×900, desktop 1920×1080, tablet 1024×768, and mobile 390×844.
- [ ] Capture the official source and local showcase at matching viewport sizes.
- [ ] Validate hover, focus, active, disabled, selected, expanded, open, closed, loading, success, error, copied, and drag/drop states where the variant exposes them.
- [ ] Validate charts with tooltips, legends, cursor overlays, animation entry, and reduced-motion behavior.
- [ ] Compare screenshots with a fixed threshold and record intentional differences caused by local tokens.
- [ ] Record console errors, network failures, missing assets, and accessibility violations in the validation matrix.
- [ ] Re-run only the affected state after every correction; do not approve a component from a static screenshot alone.

**Acceptance criteria:** Every variant has a validation status; all interactive variants have at least one state test; Pro charts preserve animation and tooltip behavior; no unclassified console error remains.

## Plan 4 — Integrate into the project design system

**Objective:** Convert validated variants into reusable project-level primitives and document when each one should be used.

**Files:**

- Modify: `src/components/shadcn-dashboard-library/registry.ts`
- Create: `src/components/shadcn-dashboard-library/adapted/`
- Create: `src/components/shadcn-dashboard-library/tokens.ts`
- Create: `design-system-output/external-demo-harvest/DESIGN-SYSTEM-USAGE.md`
- Modify only when necessary: `src/css/globals.css`, `src/components/ui/*.tsx`

- [ ] Extract repeated colors, spacing, radii, borders, shadows, typography, chart colors, and motion timings from the validated collection.
- [ ] Map raw upstream values to existing Tailwind/CSS variables without changing the visual contract of the source variant.
- [ ] Define promotion rules: source snapshot remains immutable; adapted component receives a separate file and metadata.
- [ ] Promote primitives in dependency order: button, badge, card, input, select, dialog, popover, tooltip, chart, then higher-level variants.
- [ ] Add usage guidance for each category, including prohibited combinations and accessibility requirements.
- [ ] Add reduced-motion behavior to animated components where the source does not provide it.
- [ ] Validate promoted components inside the existing Analytics, Tables, and dashboard routes only after showcase approval.

**Acceptance criteria:** Promoted components use project tokens and Tailwind conventions, preserve required source interactions, expose typed props, and have documented usage and accessibility guidance.

## Plan 5 — Quality closeout

**Objective:** Close the collection as a maintainable library with repeatable validation and a safe handoff.

**Files:**

- Modify: `design-system-output/external-demo-harvest/COLLECTION-STATUS.md`
- Create: `design-system-output/external-demo-harvest/RELEASE-CHECKLIST.md`
- Create: `design-system-output/external-demo-harvest/COMPONENT-OWNERSHIP.md`
- Modify: `README.md` or `CLAUDE.md` only if the project already uses one as the primary contributor guide

- [ ] Run `npm run build` and record the exact result.
- [ ] Run `npm run lint` and record warnings/errors separately from pre-existing warnings.
- [ ] Run the component-library Playwright suite and record pass/fail counts by category.
- [ ] Confirm that `/`, `/2`, `/pages/tables`, and the existing analytics routes still load and accept their primary interactions.
- [ ] Confirm that no Pro source is mixed into a Free-only package or undocumented production route.
- [ ] Record all remaining blocked dependencies with an owner, evidence, and the exact next command or file needed to unblock them.
- [ ] Produce a final handoff with collected count, adapted count, validated count, blocked count, license status, and rollback instructions.

**Acceptance criteria:** Build, lint, showcase smoke tests, and existing-route smoke tests pass; the final documentation distinguishes collected, adapted, validated, and blocked variants; another developer can reproduce the workflow from the documented commands.

## Recommended execution order

1. Plan 1 — dependency/adaptation matrix.
2. Plan 2 — showcase route.
3. Plan 3 — visual and interaction validation.
4. Plan 4 — production design-system integration.
5. Plan 5 — quality closeout and handoff.

Each plan should be executed with a checkpoint after its acceptance criteria pass. Do not promote a variant directly from collection to production without passing Plans 1–3.
