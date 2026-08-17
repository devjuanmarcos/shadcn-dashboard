# Plano de envio incremental para Claude Design

Status: preparado, não executado enquanto o limite mensal estiver bloqueado.

Projeto destino único: `792104b8-4262-4611-9351-8ef5a0fc1374`.

## Regras de economia

- Não reenviar o repositório ou o brief completo em cada chamada.
- Não pedir ao Claude para reler os 307 snapshots a cada etapa.
- Referenciar o workspace e arquivos de inventário por caminho.
- Uma escrita pequena por chamada, seguida de uma leitura curta de validação.
- Não enviar código-fonte de variantes ainda; o catálogo e a documentação vêm primeiro.
- Não criar páginas de preview antes de confirmar a estrutura `ds/`.

## Sequência de chamadas

### 0. Diagnóstico — leitura, sem escrita

Confirmar o `project_id`, o estado atual e a ausência/presença de `ds/`. Não repetir se o resultado já estiver documentado.

### 1. Núcleo mínimo — uma chamada

Criar somente:

- `ds/README.md`;
- `ds/tokens.md`;
- `ds/typography.md`;
- `ds/color.md`;
- `ds/spacing-layout.md`;
- `ds/motion.md`;
- `ds/accessibility.md`.

Em seguida, validar apenas a existência desses sete arquivos.

### 2. Índice do catálogo — uma chamada

Criar `ds/components/index.md` usando somente o inventário local já preparado. O arquivo deve listar os 307 IDs, separados em Free/Pro, sem pedir análise visual dos snapshots.

Validar a contagem dos IDs antes de prosseguir.

### 3. Componentes por lotes

Criar documentação agrupada em lotes de aproximadamente 25–35 variantes:

- `ds/components/foundation-01.md` … `foundation-04.md`;
- `ds/components/forms-01.md` … `forms-03.md`;
- `ds/components/data-display-01.md` … `data-display-03.md`;
- `ds/components/charts-01.md` … `charts-03.md`;
- `ds/components/motion-01.md` … `motion-03.md`;
- `ds/components/feedback-navigation-01.md` … `feedback-navigation-03.md`.

Cada lote deve receber apenas os IDs correspondentes, com fonte, licença, estados, dependências e status. Validar cada lote por contagem.

### 4. Padrões — uma chamada por grupo

Criar:

- `ds/patterns/dashboard.md`;
- `ds/patterns/tables.md`;
- `ds/patterns/forms.md`;
- `ds/patterns/charts.md`;
- `ds/patterns/navigation-feedback.md`.

Usar somente as 30 variantes já adaptadas e o showcase local como evidência.

### 5. Preview — última etapa

Criar uma página de preview por vez: Foundation, Charts, Composite, Forms, Complete Catalog, Dashboard Assembly e Tables Assembly. Validar cada página antes da próxima.

## Critério de conclusão

Só considerar publicado quando uma leitura nativa confirmar:

- `ds/` presente;
- catálogo com exatamente 307 IDs;
- 300 Free e 7 Pro;
- tokens e padrões presentes;
- previews funcionando;
- URL do projeto e preview;
- nenhuma escrita pendente ou erro 429.

## Retomada

Quando o limite for liberado, iniciar pela etapa 0 e executar somente a etapa 1. Não usar o prompt grande anterior.
