# Showcase interno da biblioteca

## Rota

`http://127.0.0.1:5173/component-library`

## O que a rota valida

- catálogo completo com 307 variantes;
- filtro por nome/ID;
- filtro por categoria: visualização, interface e inputs;
- filtro por licença: Free e Pro;
- filtro por estado: coletado e requer adaptação;
- link de origem oficial por variante;
- tema atual do projeto e layout responsivo.

## Evidência inicial

- 307 cards renderizados no estado inicial;
- 7 cards renderizados ao filtrar `Pro`;
- 300 cards renderizados ao filtrar `Free`;
- 9 cards renderizados ao pesquisar `input-otp`;
- screenshot de referência: `validation/component-library-full.png`.

O showcase é um catálogo de referência nesta fase. As variantes ainda não são importadas diretamente nos cards, porque a matriz de dependências precisa ser resolvida individualmente antes da promoção para produção.
