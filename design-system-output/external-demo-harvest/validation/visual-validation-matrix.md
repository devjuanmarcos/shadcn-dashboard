# Matriz de validação visual e interativa

Data inicial: 2026-08-16

## Evidências executadas

| Cenário | Viewport | Resultado |
|---|---:|---|
| Catálogo inicial | 1440×900 | 307 cards, sem erro de console bloqueante |
| Filtro Pro | 1440×900 | 7 cards |
| Filtro Free | 1440×900 | 300 cards |
| Busca `input-otp` | 1440×900 | 9 cards |
| Catálogo mobile | 390×844 | 307 cards, sem overflow horizontal |
| Screenshot full page | 1440×900 | salvo em `validation/component-library-full.png` |

## Estados pendentes por variante

As variantes ainda estão no catálogo de referência, portanto os estados abaixo serão validados quando forem promovidas para `adapted/`:

- hover, focus-visible e active;
- disabled, loading e erro;
- aberto/fechado para dialog, popover, dropdown, select e command;
- tooltip e feedback de cópia;
- tooltip, legenda, cursor e animação de entrada dos gráficos;
- drag/drop no file upload;
- reduced motion.

## Critério de aprovação

Uma variante só pode ser marcada como `validated` quando tiver screenshot no mesmo viewport da fonte oficial, teste dos estados relevantes, zero erro de console e dependências resolvidas no projeto.
