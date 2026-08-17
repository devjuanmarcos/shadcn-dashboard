# Roteamento de agentes Claude — Design System Shadcn Dashboard

Fable não participa deste fluxo.

## Regra principal

O modelo não deve ser trocado durante uma operação nativa de escrita. O projeto Claude Design precisa ser atualizado por uma única sessão persistida, porque o plano, o `project_id` e o contexto de escrita devem permanecer coerentes.

## Matriz de decisão

| Tarefa | Modelo | Papel do agente | Execução |
|---|---|---|---|
| Definir arquitetura do design system | Opus | Arquiteto de sistema | Sessão principal, sequencial |
| Interpretar o inventário completo | Opus | Curador/estrategista | Uma chamada com contexto resumido |
| Criar `ds/README`, tokens e guidelines | Opus | Design-system writer | Mesma sessão nativa |
| Criar índice dos 307 IDs | Sonnet | Catalogador | Lote único, usando JSON local |
| Documentar variantes em lotes de 25–35 | Sonnet | Documentador de componentes | Chamadas independentes e verificáveis |
| Mapear Free/Pro e dependências | Sonnet | Auditor de proveniência | Leitura local, sem enviar código completo |
| Extrair estados e acessibilidade | Sonnet | Auditor de estados | Lotes por família |
| Criar padrões de dashboard/tabela/formulário | Opus | Pattern designer | Uma família por chamada |
| Escrever previews nativos | Opus | Implementador Claude Design | Mesma sessão do projeto |
| Validar presença de arquivos e contagens | Sonnet | Verificador | Leitura curta, sem escrita |
| Validar visual, responsive e dark mode | Opus | Revisor visual | Uma página/viewport por chamada |
| Validar lint, build e catálogo local | Sonnet | QA técnico | Local, via scripts e Playwright |

## Papéis customizados recomendados

Se forem usados agentes customizados no Claude Code, usar estes papéis, sem paralelizar escritas no mesmo projeto:

### `catalog-auditor`

Somente leitura. Conta IDs, confirma Free/Pro, compara `component-registry.json` com `variants/` e retorna divergências. Não chama Claude Design para escrever.

### `batch-documenter`

Recebe um lote explícito de IDs. Gera documentação observed/adapted/recommended, dependências e estados. Não relê o repositório inteiro e não altera o código do produto.

### `native-ds-writer`

Único agente autorizado a escrever no projeto Claude Design. Trabalha em um `project_id` específico, em lotes pequenos, valida cada lote e nunca cria projeto duplicado.

### `visual-reviewer`

Somente revisão. Verifica uma página por vez nos viewports definidos, incluindo estados interativos. Não corrige nem escreve sem uma nova instrução explícita.

### `local-qa`

Executa lint, build, Playwright, contagem do catálogo e verificações de overflow no repositório local. Não usa o MCP nativo.

## Fluxo de baixo custo

1. `local-qa` confirma inventário e contagens localmente.
2. `catalog-auditor` confirma somente o lote que será enviado.
3. `native-ds-writer` usa Opus para criar o núcleo `ds/`.
4. `batch-documenter` usa Sonnet para preparar lotes de componentes.
5. `native-ds-writer` grava um lote por chamada.
6. `visual-reviewer` usa Opus apenas para páginas que realmente foram criadas.
7. `local-qa` fecha a validação técnica.

## O que não fazer

- Não usar Opus para contar arquivos ou repetir inventários.
- Não usar Sonnet para decidir a arquitetura global do sistema.
- Não criar vários agentes escrevendo simultaneamente no mesmo projeto Claude Design.
- Não reenviar os 307 snapshots em cada chamada.
- Não iniciar uma nova sessão para cada lote nativo; retomar a sessão persistida.
- Não interpretar uma resposta bem-sucedida como prova de gravação: sempre reler o projeto.

## Referência operacional

O CLI local suporta seleção explícita de modelo (`--model`), esforço (`--effort`), agentes customizados (`--agents`), execução em background e retomada (`--continue`/`--resume`). A documentação oficial recomenda reservar modelos mais capazes para raciocínio complexo e modelos mais econômicos para tarefas simples/repetitivas. Fable permanece excluído por decisão do projeto.
