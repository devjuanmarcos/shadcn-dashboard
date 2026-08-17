# Manage Blog Table

## Identity

- Route: `/apps/blog/manage-blog`.
- View: `src/views/apps/blog/manage-blog/index.tsx`.
- Composite: `src/components/apps/blog/blogtable/manage-blogtable.tsx`.
- Data context: `src/context/blog-context`.
- Status: observed from static source; visual evidence pending.

## Anatomy

1. `BlogProvider` supplies post data.
2. `StyleAwareWrapper` applies the active style variant.
3. `BreadcrumbComp` renders Home → Manage Blog.
4. `StyleDivider` separates navigation from content.
5. `Card` contains the table header and body.
6. Header contains title, revealable animated search, category select, and conditional bulk-delete button.
7. Table columns: selection, title/cover image, category badge, author/avatar, created date, published switch, actions.
8. Actions use tooltip-wrapped edit and destructive delete buttons.
9. Empty state displays `/images/svgs/no-data.webp` and `No data found!`.
10. Pagination offers page size 3/7/10 and previous/current/next controls.
11. Delete action opens a confirmation dialog.

## Variants and states

- style: default or Lyra wrapper;
- search: hidden, revealed, focused, populated, blur-to-close;
- category: all or one of Design, Lifestyle, Gadget, Social, Health;
- row selection: none, one, all-page;
- publication: on/off;
- table: populated, filtered, empty;
- dialog: closed/open;
- pagination: first, middle, last page;
- actions: edit navigation, delete confirmation, cancel.

## Typography warning

The source uses `text-sm`, `text-xs`, and a 14px global declaration. These values are intentional source evidence and must be preserved for pixel-perfect reconstruction.
