# Matriz de dependências — Shadcn Dashboard

Data da coleta: 2026-08-16

## Escopo auditado

- Arquivos de variantes coletados: 307 arquivos TypeScript/TSX.
- Fonte: registry oficial `@shadcn-dashboard/*`.
- Snapshot original: `src/components/shadcn-dashboard-library/variants`.
- Nenhum arquivo da pasta `variants` deve ser editado para corrigir imports; adaptações devem viver em `adapted/`.

## Dependências npm encontradas

| Dependência | Arquivos | Estado no projeto | Ação |
|---|---:|---|---|
| `react` | 163 | disponível | reutilizar |
| `lucide-react` | 128 | disponível | reutilizar; validar ícones sociais individualmente |
| `recharts` | 34 | disponível | reutilizar com `src/components/ui/chart.tsx` |
| `motion/react` | 36 | disponível via pacote `motion` | reutilizar |
| `date-fns` | 4 | disponível | reutilizar |
| `react-day-picker` | 8 | disponível | reutilizar |
| `input-otp` | 4 | disponível | reutilizar |
| `sonner` | 7 | disponível | reutilizar |
| `react-dropzone` | 1 | disponível | reutilizar |
| `@base-ui/react/checkbox` | 2 | disponível | reutilizar |
| `@number-flow/react` | 5 | ausente | instalar somente ao promover Number Ticker/Slider dependentes |
| `react-hook-form` | 1 | ausente | instalar somente ao promover Radio Group 02 |
| `@hookform/resolvers/zod` | 1 | ausente | instalar junto com `react-hook-form` e `zod` |
| `zod` | 1 | ausente | instalar junto com o formulário promovido |
| `shiki` | 1 suporte | ausente | instalar somente ao promover Code Block |
| `canvas-confetti` | 1 suporte | ausente | instalar somente ao promover Alert 03/Confetti |

## Primitives e aliases locais

| Import de origem | Situação | Tratamento |
|---|---|---|
| `@/components/ui/*` | maioria disponível | usar o primitive local sem sobrescrever |
| `@/lib/utils` | disponível | usar `cn` local |
| `@/components/ui/autocomplete` | ausente | manter suporte oficial isolado; criar adaptação antes da promoção |
| `@/components/ui/code-block` | ausente | manter suporte oficial isolado; criar adaptação antes da promoção |
| `@/components/ui/confetti` | ausente | manter suporte oficial isolado; criar adaptação antes da promoção |
| `@/components/ui/multi-select` | ausente | criar sobre Base UI somente ao promover Select 06 |
| `@/components/website-ui/button` | ausente nos suportes oficiais | mapear para o Button local em uma cópia adaptada |
| `@/app/hooks/use-toast` | ausente em Radio Group 02 | mapear para o mecanismo de toast existente ou remover apenas em cópia adaptada |

## Incompatibilidades observadas

- Alguns exemplos possuem imports não usados; isso é ruído do snapshot oficial e não deve ser corrigido na cópia original.
- Alguns exemplos importam ícones sociais que não existem na versão instalada de `lucide-react`; usar ícone equivalente do projeto somente na variante adaptada.
- Exemplos com `code-block` dependem de `shiki` e de um primitive não publicado no registry base.
- Exemplos com `autocomplete` e `multi-select` retornam código oficial, mas seus primitives não estão publicados no endpoint base usado pelo CLI.
- A biblioteca permanece fora do `tsconfig` principal até a promoção individual; o build do produto não pode depender de exemplos não adaptados.

## Regra de promoção

1. Não instalar dependência apenas para fazer a coleta compilar.
2. Selecionar uma variante para uso real.
3. Copiar para `src/components/shadcn-dashboard-library/adapted/<categoria>/`.
4. Resolver imports e dependências na cópia adaptada.
5. Executar build, lint e teste visual.
6. Só então registrar a variante como `adapted`/`validated` em `registry.ts`.

## Resultado do Plano 1

O inventário de dependências está completo. Nenhuma dependência nova foi instalada e nenhum primitive existente foi sobrescrito. O próximo plano pode criar o showcase usando os componentes que já compilam e sinalizar visualmente os itens que aguardam adaptação.
