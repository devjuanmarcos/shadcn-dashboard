# Status da coleta e inserção — Shadcn Dashboard

Data: 2026-08-16

## Resultado

| Item | Quantidade | Estado |
|---|---:|---|
| Componentes do catálogo oficial | 49 | auditados |
| Variantes Free | 300 | coletadas e inseridas |
| Variantes Pro | 7 | coletadas e inseridas com acesso oficial |
| Variantes totais | 307 | coletadas e inseridas |
| Variantes adaptadas | 30 | Foundation, overlays, gráficos, componentes compostos e formulários |
| Primitives auxiliares ausentes no registry base | 3 | preservados em `src/components/shadcn-dashboard-library/support/ui` |

As 307 variantes estão em `src/components/shadcn-dashboard-library/variants`. Cada arquivo mantém o identificador oficial, por exemplo `button-01.tsx`, `area-chart-07.tsx`, `bar-chart-05.tsx` e `input-otp-09.tsx`. Arquivos CSS fornecidos pelo registry também foram preservados ao lado da variante.

## Variantes Pro

As variantes Pro foram coletadas pelo registry oficial com acesso disponível:

- Bar Chart: `05 - Active`, `06 - Horizontal`, `07 - Multiple`.
- Line Chart: `03 - Area`, `04 - Language Trends`.
- Pie Chart: `04 - Simple`, `05 - Half Donut`.

## Registry com dependências ausentes

O registry oficial retorna o código das variantes abaixo, mas tenta resolver primitives que não estão publicados no registry base utilizado pelo CLI:

- `alert-03` → `confetti`.
- `code-block-01` a `code-block-07` → `code-block`.
- `select-06` → `multi-select`.
- `autocomplete-01` a `autocomplete-06` → `autocomplete`.

O código das variantes foi coletado integralmente. Os auxiliares oficiais disponíveis foram preservados em `support/ui`; eles não substituem os primitives já existentes no produto.

## Validação

- O inventário foi confrontado com o catálogo oficial e totaliza 307/307 variantes.
- O primeiro lote adaptado foi renderizado no showcase em `Foundation adaptada`.
- O segundo lote também está renderizado no mesmo showcase e coberto por testes de abertura do Dialog.
- O lote de gráficos inclui Area 01, Bar 05 Pro, Line 03 Pro, Pie 04 Pro, Radar 01 e Radial 01, com Recharts e `src/components/ui/chart.tsx`.
- O lote composto inclui Accordion 01, Alert 01, Carousel 01, Progress 01, Skeleton 02, Spinner 01 e Sonner 03.
- O lote de formulários inclui Radio Group 03, Combobox 01, Date Picker 01, Input Mask 01, Input OTP 01 e File Upload 01.
- O build do aplicativo principal é validado com a biblioteca excluída do `tsconfig`, porque a coleção oficial contém dependências opcionais e exemplos com imports específicos ainda não adotados pelo produto.
- A exclusão não esconde componentes usados pela aplicação: a biblioteca não é importada por nenhuma rota existente nesta fase.

## Próximo passo seguro

Para usar uma variante em produção, importar uma por vez a partir de `variants/`, instalar/adaptar as dependências indicadas no código oficial e então mover o primitive necessário para `src/components/ui` somente após validação visual e TypeScript.
