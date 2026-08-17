# Motion

Fonte: `design-system-output/patterns/motion.md`, `src/components/shadcn-dashboard-library/tokens.ts`, `src/css/globals.css`.

## Dependências

| Pacote | Uso | Status |
|---|---|---|
| `motion` | Fundo de hover da navegação da sidebar | observed |
| `framer-motion` | Tabela animada, input com placeholder animado, animação de lista, motion de file-upload | observed |
| `recharts` | Renderização e transições de gráfico | observed |
| Tailwind (`transition`/`transform`) | Transições CSS gerais e token de scroll contínuo | observed |

O projeto carrega **dois** pacotes de motion (`motion` e `framer-motion`) simultaneamente — pendência de unificação, não corrigida nesta etapa (regra: não editar `variants/` para "consertar" isso).

## Padrões observados

| Padrão | Fonte | Comportamento |
|---|---|---|
| Fundo de hover compartilhado | `src/layouts/full/vertical/sidebar/nav-items/index.tsx` | `layoutId="nav-hover-bg"`, entrada/saída de opacidade, spring stiffness 400 / damping 35 |
| Revelação de tabela animada | `src/components/animated-components/animated-table.tsx` | wrappers motion, `useInView`, entrada de linha/tabela |
| Rotação de placeholder | `src/components/animated-components/animatedinput-placeholder.tsx` | `AnimatePresence mode="wait"`, troca de texto animada |
| Revelação de lista | `src/components/animated-components/list-animation.tsx` | `useInView`, entrada escalonada de itens |
| Transição de upload | `src/components/animated-components/file-uploadmotion.tsx` | variante de hover, `layoutId` compartilhado, transição de estado do arquivo |
| Transição de navegação | item de nav da sidebar | utilitários de transição CSS + overlay motion |
| Scroll contínuo | `src/css/globals.css` | `--animate-scroll`, duração/direção configuráveis |

## Token de duração mapeado (`tokens.ts`)

| Token | Valor | Status |
|---|---|---|
| `motion.fast` | `duration-150` | observed |
| `motion.standard` | `duration-300` | observed |
| `motion.slow` | `duration-700` | observed |
| `motion.easing` | `ease-out` | observed |

## Lacunas (recommended)

- Nenhuma política global de motion documentada (quando usar `motion` vs `framer-motion`).
- Comportamento de `reduced-motion` não verificado visualmente ainda — pendência explícita, não declarar validado.
- Estados interativos (timing, geometria, layout shift) precisam de evidência visual capturada nas páginas de preview desta etapa seguinte.
