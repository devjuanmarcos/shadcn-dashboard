# Auditoria de cobertura completa

## Resultado

Esta auditoria cobre todos os arquivos do projeto que podem afetar a linguagem visual, o comportamento de componentes, o layout, a tipografia, os ícones, o motion ou a validação visual. O inventário não envia segredos, dependências instaladas, build cache ou dados de execução que não são design.

| Área | Cobertura observada | Tratamento no handoff |
|---|---:|---|
| Primitives em `src/components/ui` | 55 arquivos | Enviar como primitives, anatomia, props, variantes e estados |
| Componentes animados | 4 arquivos | Enviar como motion patterns e componentes reutilizáveis |
| Componentes de domínio | 51 módulos TS/TSX | Enviar como compostos/assemblies, sem perder nenhum |
| Application shell/layouts | 21 módulos TS/TSX | Enviar como shell, header, sidebar, navegação e tema |
| Views | 26 módulos TS/TSX | Enviar como exemplos de composição e estados de tela |
| CSS de sistema | `globals.css`, `pages/app.css`, `styles/style-lyra.css` | Enviar integralmente como fonte de tokens, slots, variantes e overrides |
| CSS específico | editor TipTap e spinner | Enviar como padrões específicos de editor/loading |
| Fontes | 2 arquivos WOFF2 | Enviar como assets tipográficos oficiais |
| Imagens, SVGs e fontes | 192 arquivos de assets visuais/tipográficos | Catalogar todos; separar marca/UI de conteúdo de demonstração |
| Configuração visual | `components.json`, `tailwind`, `postcss`, `vite`, `index.html` | Enviar como contexto de implementação e tema |
| Rotas | `src/routes/Router.tsx` e views | Enviar como mapa de assemblies e fluxos |

## Arquivos de sistema visual

Os seguintes arquivos devem ser enviados integralmente ao contexto de criação do design system:

- `src/css/globals.css`
- `src/css/pages/app.css`
- `src/css/styles/style-lyra.css`
- `src/components/apps/blog/editor/Tiptap.css`
- `src/views/spinner/spinner.css`
- `public/fonts/geist-sans/Geist-Variable.woff2`
- `public/fonts/geist-mono/GeistMono-Variable.woff2`
- `components.json`
- `tailwind.config.*` quando existir no estado final
- `postcss.config.js`
- `vite.config.ts`
- `index.html`

## Fontes e regra de fidelidade tipográfica

### Fatos observados

- A família principal é Geist e a monoespaçada é Geist Mono.
- Existem tokens CSS em OKLCH para background, foreground, card, popover, primary, secondary, muted, accent, destructive, border, input, ring, charts, success, warning, error e sidebar.
- Existem tokens de radius, shadow, spacing customizado, container e animação de scroll.
- O CSS do sistema contém muitas classes `text-xs`, `text-sm` e algumas regras equivalentes a 14px ou menos.

### Regra de reconstrução

- O design system do Claude deve preservar a hierarquia visual e todos os valores tipográficos originais, sem impor um mínimo novo.
- `text-xs`, `text-sm`, 12–14px, line-heights, tracking e overrides responsivos devem ser tratados como `observed` e reproduzidos.
- Não alterar o fato original nem “corrigir” visualmente: registrar valor observado, localização e contexto de uso.

## Assets visuais

Todos os arquivos abaixo entram no inventário do handoff. A decisão de reutilização é classificada como `system`, `demo-content` ou `review`.

### System / brand / UI

- `public/fonts/geist-mono/GeistMono-Variable.woff2`
- `public/fonts/geist-sans/Geist-Variable.woff2`
- `src/assets/images/logos/darklogo.svg`
- `src/assets/images/logos/logoicon.svg`
- `src/assets/images/logos/logoicon-dark.svg`
- `src/assets/images/logos/whitelogo.svg`
- `src/assets/images/svgs/github-icon.svg`
- `src/assets/images/svgs/github-icon-white.svg`
- `src/assets/images/svgs/google-icon.svg`
- `src/assets/images/svgs/icon-briefcase.svg`
- `src/assets/images/svgs/icon-favorites.svg`
- `src/assets/images/svgs/icon-speech-bubble.svg`
- `src/assets/images/svgs/mastercard.svg`
- `src/assets/images/svgs/paypal.svg`
- `src/assets/images/svgs/no-data.webp`
- todos os SVGs de flags, integrações, pagamentos e tecnologias listados no inventário de assets

### Review / content and demo assets

- `src/assets/images/backgrounds/*`
- `src/assets/images/blog/*`
- `src/assets/images/chat/*`
- `src/assets/images/frontend-pages/*`
- `src/assets/images/image-ai/*`
- `src/assets/images/products/*`
- `src/assets/images/profile/*`

Esses arquivos não são descartados: todos são enviados como referência/asset inventory. Porém, fotos de usuários, produtos, blog e imagens de demonstração não devem ser transformadas automaticamente em tokens ou componentes de marca.

## Arquivos de implementação que não são primitives, mas não podem ser ignorados

- `src/main.tsx`: inicialização de tema, suspense e mock worker; afeta loading e contexto visual.
- `src/App.tsx`: entry point do shell.
- `src/routes/Router.tsx`: mapa de telas e layouts.
- `src/context/shadcntheme/ThemeContext.tsx`: contrato light/dark/system.
- `src/context/blog-context/index.tsx`, `src/context/notes-context/index.tsx`, `src/context/ticket-context/index.tsx`: estados e dados necessários para validar assemblies.
- `src/hooks/use-mobile.ts`: breakpoint/comportamento mobile.
- `src/lib/utils.ts`: composição de classes/tokens.
- `src/types/*`: contratos de conteúdo usados para demonstrar estados.

## Exclusões explícitas

| Caminho | Motivo | Status |
|---|---|---|
| `node_modules/` | dependências instaladas, não design source | excluído |
| `dist/` | build derivado | excluído |
| `.git/` | metadados do repositório | excluído |
| `.env*`, chaves e credenciais | segurança | excluído |
| `src/api/mocks/*` | comportamento de dados; só os estados visuais derivados entram | código excluído, estados incluídos |
| `src/api/*` | transporte/dados, não linguagem visual | código excluído, schemas/estados incluídos |
| `package-lock.json` | resolução de dependências, não design | excluído do prompt visual |

## Critério de completude

O handoff só poderá ser chamado de completo quando o Claude Design receber: (1) os arquivos de sistema visual; (2) os 55 primitives; (3) os componentes compostos, layouts e views; (4) os 2 fonts; (5) o inventário de todos os assets; (6) tokens raw e semânticos; (7) estados, responsividade e motion; (8) a escala tipográfica original sem normalização; e (9) a lista explícita de exclusões acima.
