# Contrato de execução — Claude Design System global

## Objetivo obrigatório

Criar um **Design System global e reutilizável no Claude Design**, associado à conta/equipe do usuário, para ser aplicado a vários projetos futuros.

O resultado não pode ser apenas:

- um projeto em `claude.ai/design/p/...`;
- um artefato visual isolado;
- uma pasta `ds/` dentro de um projeto consumidor;
- um HTML, React ou screenshot local;
- uma documentação sem registro nativo no Claude Design.

## Ordem correta

```text
fonte Shadcn Dashboard
        ↓
inventário completo + tokens + componentes + estados + assets
        ↓
Design System global no Claude Design
        ↓
projeto consumidor 1
        ↓
projeto consumidor 2, 3, ...
```

## Conteúdo que deve entrar no Design System global

1. Tokens raw e semânticos de cor, tipografia, spacing, sizing, breakpoint, radius, border, shadow, elevation, motion e iconografia.
2. Geist e Geist Mono, com a escala tipográfica original preservada pixel perfect.
3. Os 55 primitives de `src/components/ui`.
4. Os componentes animados e seus contratos de motion/reduced motion.
5. Componentes compostos de Blog, Notes, Tickets, Dashboard, tabelas, formulários, perfil e upload.
6. Application shell: layouts, header, sidebar, navegação, logos, tema e breadcrumbs.
7. Estados: default, hover, focus-visible, pressed, selected, expanded, disabled, loading, empty, error, success e responsive quando aplicável.
8. Todos os 192 assets visuais e tipográficos catalogados, sem transformar conteúdo demonstrativo automaticamente em token de marca.
9. CSS integral do sistema, incluindo `globals.css`, `app.css`, `style-lyra.css`, TipTap e spinner.
10. Assemblies de Dashboard, Blog, Notes, Tickets e Auth como exemplos de composição, sem substituir os primitives.

## Prova obrigatória de criação global

Após a execução nativa, a resposta só será aceita se retornar:

| Campo | Obrigatório |
|---|---|
| `design_system_id` | Sim |
| Nome do design system | Sim |
| URL do design system ou referência nativa equivalente | Sim |
| Status `published`/`available` | Sim |
| Lista de tokens e componentes registrados | Sim |
| Projeto consumidor separado | Sim, na etapa seguinte |
| Relação `consumer_project → global_design_system` | Sim |

Se retornar somente `project_id`, `project_url`, `artifact_id` ou uma pasta `ds/`, classificar como **artefato/projeto incorreto**, não como Design System concluído.

## Validação após a criação

1. Reabrir a área de Design Systems do Claude Design e confirmar que o sistema aparece fora da lista de projetos.
2. Confirmar o `design_system_id` nativo.
3. Criar um projeto consumidor separado.
4. Selecionar/aplicar explicitamente o Design System global.
5. Verificar que tokens, componentes, tipografia, tema e padrões aparecem no projeto consumidor.
6. Criar um segundo projeto consumidor para provar reutilização real.
7. Comparar previews com a evidência do Shadcn Dashboard em desktop, tablet e mobile.

## Estado atual

O pacote local está pronto e contém a coleta completa. O projeto nativo criado anteriormente permanece apenas como evidência/protótipo. O Design System global ainda não foi publicado porque o `claude-pessoal` está bloqueado pela cota mensal.
