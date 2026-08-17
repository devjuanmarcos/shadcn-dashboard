# Responsive behavior

## Evidence available

The source uses responsive Tailwind utilities such as `sm:flex-row`, `md:mb-0`, `md:gap-2`, `sm:max-w-md`, and mobile layout components. Runtime screenshots were not captured because the visual browser failed to bootstrap.

## Known responsive rules

- Manage Blog header changes from vertical to horizontal at the `sm` breakpoint.
- Header controls use compact gaps on narrow widths and larger gaps at `md`.
- Delete confirmation dialog uses `sm:max-w-md`.
- Table body is wrapped in `overflow-x-auto`.
- Full layout includes a collapsible sidebar and mobile support.
- The sidebar hides menu labels under its collapsed state.

## Required follow-up viewports

Capture and inspect 1440px, 1024px, 768px, 375px, and 320px. Verify no horizontal overflow outside the intentionally scrollable table, controls remain reachable, and typography follows the source rules pixel perfectly at each breakpoint.
