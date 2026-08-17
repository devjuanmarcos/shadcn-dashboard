# Checklist de fechamento — biblioteca Shadcn Dashboard

Data: 2026-08-16

## Resultado atual

- [x] 307 variantes coletadas.
- [x] Matriz de dependências criada.
- [x] Showcase `/component-library` criado.
- [x] Build principal executado com sucesso.
- [x] Smoke visual desktop executado.
- [x] Smoke visual mobile executado sem overflow horizontal.
- [x] Filtros Pro, Free e busca validados.
- [x] Tokens e regra de promoção documentados.
- [ ] Validar visualmente cada variante renderizada, além do catálogo.
- [x] Executar a suíte `@playwright/test` após instalar/configurar o pacote.
- [x] Corrigir o comando de lint para a configuração flat exigida pelo ESLint 10.
- [x] Promover 30 variantes para a camada `adapted/` e renderizá-las no showcase.
- [ ] Promover as demais variantes adaptáveis para uso nas telas de produção.

## Evidências

- Build: `npm run build` — PASS.
- Lint: `npm run lint` — PASS após adicionar flat config e dependências de lint; os snapshots oficiais ficam fora do lint de produção.
- Smoke Playwright CLI: PASS para 307 total, 300 Free, 7 Pro, busca com 9 resultados e mobile 390×844 sem overflow.
- Suíte Playwright: 4 testes PASS em `tests/component-library/`.
- Fundação adaptada: 11 primitives/overlays, 6 gráficos, 7 componentes compostos e 6 componentes de formulário, incluindo três variantes Pro, renderizados e cobertos pelos testes do showcase.

## Critério para considerar encerrado

O fluxo só será considerado fechado quando o lint estiver verde, a suíte de browser estiver executável e as variantes promovidas tiverem validação de interação e screenshot contra a fonte oficial.
