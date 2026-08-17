# Uso do Shadcn Dashboard no design system do projeto

## Fonte versus adaptação

- `variants/` é o snapshot oficial e não deve ser editado.
- `support/ui/` contém primitives oficiais que o registry retornou, mas que ainda não foram promovidos.
- `adapted/` é o lugar para resolver aliases, dependências, tokens e acessibilidade.
- `src/components/ui` continua sendo a fronteira de primitives compartilhados da aplicação.

## Tokens atuais

As variantes adaptadas devem preferir `src/components/shadcn-dashboard-library/tokens.ts` e as variáveis CSS existentes em `src/css/globals.css`: `--background`, `--foreground`, `--card`, `--primary`, `--border`, `--ring` e `--chart-1` até `--chart-5`.

Não adicionar valores hardcoded para cor, radius ou fonte quando existir um token equivalente. Valores exatos da fonte só devem permanecer quando forem parte de uma validação pixel-perfect documentada.

## Ordem de promoção

1. Primitives de ação: Button, Badge, Input, Select, Checkbox, Switch.
2. Primitives de composição: Card, Tabs, Accordion, Dialog, Popover, Tooltip.
3. Primitives de dados: Table, Pagination, Progress, Calendar.
4. Visualizações: Area, Bar, Line, Pie, Radar e Radial Chart.
5. Variantes compostas com dependências adicionais: Autocomplete, Code Block, Number Ticker e Confetti.

Cada promoção deve registrar o ID de origem, URL, licença, dependências instaladas e evidência visual.
