# Accessibility

Fonte: `design-system-output/states/state-matrix.md`, `design-system-output/design-system-report.md`, primitives Base UI (`@base-ui/react`) usados no repositório.

## Base de acessibilidade dos primitives

- Componentes UI são construídos sobre Base UI (`@base-ui/react`), que fornece semântica ARIA, foco e teclado nativos para dialog, popover, tabs, select, combobox, checkbox, radio, switch, accordion, tooltip, context-menu, dropdown-menu — `observed` (stack declarada em `CLAUDE.md` e nos imports das variantes).
- Ring de foco padronizado via token `focus-visible:ring-2 focus-visible:ring-ring/30` (`dashboardLibraryTokens.actions.focus`) — `observed`.

## Estados por superfície (matriz observada/inferida)

| Superfície | Estados | Evidência |
|---|---|---|
| Navegação da sidebar | default, active, hover, collapsed, navegação filha | fonte estática; visual pendente |
| Busca Manage Blog | oculta, revelada, focus, preenchida, blur-close | fonte estática; visual pendente |
| Filtro de categoria | todas, categoria selecionada, resultados filtrados | fonte estática; visual pendente |
| Linhas de tabela | selecionada, não selecionada, ordenada, paginada | fonte estática; visual pendente |
| Switch de publicação | ligado, desligado | fonte estática; visual pendente |
| Ação de exclusão | fechado, confirmação aberta, confirmado, cancelado | fonte estática; visual pendente |
| Dados de tabela | populados, vazios | fonte estática; visual pendente |
| Rota lazy | loading/suspense, carregado, erro/redirect | inferido do router + `Loadable` |
| Auth/erro | login, registro, esqueci senha, two-step, manutenção, 404 | inventário de rotas |
| Motion | fallback reduced-motion | não verificado |

## Correção conhecida

- Aviso de hidratação/acessibilidade de botão aninhado em Manage Blog foi corrigido e revalidado com zero erros de console (`design-system-report.md`, seção "Current gate") — `observed`, já resolvido no código-fonte do produto, não nesta etapa de `ds/`.

## Lacunas (recommended, não observed)

- Estados `focus`, `hover`, `selected`, `disabled`, `loading`, `error`, `empty`, `dark mode` e `reduced-motion` exigidos pelo prompt de preview ainda não têm evidência visual capturada — devem ser produzidos nas páginas de preview da próxima etapa (`ds/examples/`), não declarados como validados aqui.
- Nenhuma auditoria de contraste (WCAG) foi executada sobre os pares de cor OKLCH documentados em [color.md](../color.md); é uma pendência explícita.
