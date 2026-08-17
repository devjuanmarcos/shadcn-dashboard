# Ponto de retomada — Claude Design

Última atualização: 16/08/2026

## Projeto nativo atual

- Nome: Shadcn Dashboard Design System
- Tipo validado: `PROJECT_TYPE_DESIGN_SYSTEM`
- `project_id`: `792104b8-4262-4611-9351-8ef5a0fc1374`
- URL: https://claude.ai/design/p/792104b8-4262-4611-9351-8ef5a0fc1374
- Manifesto: `handoff-manifest.json`
- Status correto: `needs_revision`
- Não criar outro projeto.

## Onde paramos

O Design System inicial foi criado e visualmente verificado no Claude Design. Ele contém tokens, guidelines, cards de componentes e UI kits iniciais. A ressincronização do código-fonte foi iniciada no mesmo projeto.

Confirmado no projeto nativo (atualizado 16/08/2026, sessão de continuação):

- **55 de 55 arquivos-fonte de primitives gravados** em `uploads/source/src/components/components/ui/` — cobertura completa. Os 27 que faltavam (input-group, input-otp, item, kbd, label, menubar, native-select, navigation-menu, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, spinner, switch, table, tabs, textarea, toggle, toggle-group, tooltip) foram enviados nesta sessão via `write_files` com `plan_token` de escopo `project`.
- O limite de gasto mencionado na sessão anterior estava liberado; a chamada `get_project` e as 5 rodadas de `write_files` funcionaram sem erro 429.
- **Bloqueio técnico novo, não de spend**: as fontes Geist Sans/Mono (`public/fonts/geist-sans/Geist-Variable.woff2` ~70KB, `public/fonts/geist-mono/GeistMono-Variable.woff2` ~72KB) e os 190 assets de `src/assets/` (42MB) são binários. `write_files` só aceita `local_path` como "not yet implemented" — só functiona `data` inline, que exige base64. Testado com a fonte Geist Sans: o base64 de ~93KB de texto estourou o orçamento de contexto da sessão de chat (dezenas de milhares de tokens só para *ler* o base64 de volta antes de enviar). Não é viável fazer upload de binários um a um por este canal em uma sessão de chat comum.
- O projeto ainda não possui a pasta `ds/` concluída.
- Fontes Geist, conjunto completo de assets, UI kits completos e preview final ainda não estão validados.

### Como desbloquear o upload de binários

Uma destas rotas, não tentadas ainda:
1. Upload manual pela UI nativa do Claude Design (drag-and-drop na pasta `uploads/source/`) — mais simples, feito pelo usuário.
2. Uma sessão/agente com `local_path` funcional em `write_files` (still not implemented per schema) — aguardar suporte da ferramenta.
3. Rodar o upload em um ambiente com CLI dedicado que faça a chamada MCP fora do contexto de chat (sem custo de tokens de leitura), se existir.

## Evidência local disponível

- Repositório: `D:\DEVJUANMARCOS\PROJETOS\TEMPLATES\shadcndashboard`
- Commit analisado: `89ef030`
- Inventário-fonte: `source-manifest.json`
- Inventário de componentes: `components/component-inventory.md`
- Auditoria de cobertura: `validation/coverage-audit.md`
- Contrato nativo: `NATIVE-DESIGN-SYSTEM-CONTRACT.md`
- Pacote preparado para ressincronização: `claude-resync-package-v1/`
- Pacote local contém 370 arquivos filtrados.
- Fonte completa contém 374 arquivos; 55 primitives UI e 192 assets/fontes visuais.

## Próxima sequência obrigatória

1. ~~Verificar se o limite de uso do Claude foi liberado.~~ Liberado, confirmado 16/08/2026.
2. ~~Retomar a requisição interrompida no Claude Design; não iniciar uma nova conversa/projeto.~~ Retomado no mesmo `project_id`.
3. ~~Completar os arquivos-fonte de primitives restantes em `uploads/source/`.~~ **Concluído: 55/55.**
4. Gravar as fontes Geist Sans/Mono reais e todos os assets relevantes — **bloqueado, ver seção "Como desbloquear o upload de binários" acima.**
5. Gerar/reconstruir os artefatos nativos e a pasta `ds/` exigida pelo handoff consumidor.
6. Completar UI kits para `admin/dashboard`, `blog/manage-blog`, `notes`, `tickets` e `auth`.
7. Renderizar preview desktop, tablet e mobile.
8. Validar tokens, tipografia, estados, responsividade, motion, assets, console e matriz source → destino nativo.
9. Atualizar `handoff-manifest.json` para `approved` somente com evidência de todos os gates.

## Bloqueio registrado

O Claude Code e o Claude Design exibiram `HTTP 429 — monthly spend limit` / `Spend limit reached`. A execução foi retomada visualmente, mas o limite impediu novas escritas. Não clicar em “Raise spend limit” ou alterar o plano sem autorização explícita do usuário.

## Novas telas externas do mesmo repositório

Quando o usuário enviar URLs adicionais:

1. Usar a skill `design-harvest` em modo `template integration harvest`.
2. Capturar HTML/CSS/DOM, assets, fontes, breakpoints, estados, motion e screenshots da URL.
3. Salvar a coleta em uma subpasta do pacote, com fatos observados separados de recomendações.
4. Mapear cada elemento para os primitives e tokens já catalogados do Shadcn Dashboard.
5. Preservar os valores medidos para permitir comparação pixel-perfect; não substituir por um HTML solto sem provenance.
6. Incorporar as telas ao pacote de ressincronização e ao UI kit nativo somente após o limite do Claude ser liberado.

## Skills disponíveis para a próxima etapa

- `design-harvest`: coleta uma URL, extrai estrutura visual/interativa, assets, estados, motion e faz integração com um design system existente.
- `html-to-nextjs-pixel-perfect`: converte um HTML/artefato aprovado para Next.js preservando tokens, componentes, responsividade e motion. Não é a skill primária para o primeiro harvest das URLs.

## Regra de conclusão

Não declarar o handoff concluído enquanto o projeto nativo não tiver a cobertura completa, `ds/`, preview responsivo e matriz de validação aprovados. O HTML local é apenas evidência/transportador e não substitui o projeto nativo.
