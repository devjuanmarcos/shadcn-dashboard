# Component catalog

The repository contains 55 UI primitive files under `src/components/ui`, 4 explicitly animated components, feature components for blog/notes/tickets, dashboard widgets, table wrappers, forms, icons, shared layout components, and user-profile components.

Primary primitive families:

- layout: Card, Separator, Sidebar, Breadcrumb;
- input: Input, Textarea, Checkbox, Switch, Select, Input OTP, Calendar;
- feedback: Alert, Badge, Progress, Skeleton, Tooltip, Toast/Sonner;
- overlay: Dialog, Drawer, Sheet, Popover, Dropdown Menu, Command;
- data: Table, Chart, pagination and TanStack Table wrappers;
- composition: Avatar, Accordion, Tabs, Carousel, Resizable panels.

Read [manage-blog-table.md](manage-blog-table.md) for the highest-value composite screen in the requested demo.
# Componentes

O inventário completo, com 55 primitives UI, componentes animados, compostos de domínio, padrões de dados e application shell, está em [component-inventory.md](./component-inventory.md).

O catálogo completo das 307 variantes coletadas do Shadcn Dashboard está em [COMPONENT-CATALOG-COMPLETE.md](../COMPONENT-CATALOG-COMPLETE.md). A tela navegável correspondente fica em `/component-library` e usa o mesmo `catalog-enriched.json` como fonte de dados.

Use a tabela como fonte de planejamento para o design system global do Claude Design. As views são apenas assemblies de validação e não devem ser cadastradas como primitives.

Regra obrigatória: preservar a escala tipográfica original pixel perfect, sem impor um tamanho mínimo diferente do código-fonte.
