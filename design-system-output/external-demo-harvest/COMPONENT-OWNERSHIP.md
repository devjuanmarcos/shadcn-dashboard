# Ownership e manutenção

## Camadas

| Camada | Local | Responsabilidade |
|---|---|---|
| Snapshot oficial | `src/components/shadcn-dashboard-library/variants` | preservar o código retornado pelo registry |
| Suporte oficial | `src/components/shadcn-dashboard-library/support/ui` | registrar primitives auxiliares ausentes ou não promovidos |
| Adaptação | `src/components/shadcn-dashboard-library/adapted` | resolver aliases, dependências e tokens |
| Primitive do produto | `src/components/ui` | componentes compartilhados efetivamente usados pela aplicação |
| Showcase | `src/views/component-library` | catálogo e inspeção da coleta |

## Regras

- Alterações na fonte oficial devem ser novas coletas identificadas por data, nunca edição silenciosa.
- Um componente só entra em `adapted` depois de build, lint e validação visual.
- Um primitive local nunca deve ser substituído automaticamente pelo CLI do shadcn.
- Cada promoção deve manter o ID oficial, a URL, a licença e as dependências.
- Pro e Free continuam identificados individualmente mesmo quando pertencem à mesma família.
