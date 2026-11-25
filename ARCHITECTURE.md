# Arquitetura

## Organização

| Pasta | Responsabilidade |
| --- | --- |
| `src/contracts` | Schemas zod compartilhados entre app, mocks e testes |
| `src/features` | Domínios: consultas, mutations e componentes |
| `src/components` | UI reutilizável; `ui` contém os componentes shadcn/ui |
| `src/lib` | Axios, Query Client, Socket.IO e formatação |
| `src/mocks` | Banco, handlers REST, realtime e cenários |
| `src/routes` | Rotas do TanStack Router |

O app não conhece os mocks. `main.tsx` inicia o MSW quando `VITE_ENABLE_MOCKS` é `true` e só depois importa a aplicação, porque o `engine.io-client` captura o `WebSocket` global na importação.

## Contratos REST

| Recurso | Operações |
| --- | --- |
| Conta | `POST /users`, `POST /session`, `GET /session`, `DELETE /session` |
| NFTs | `GET /nfts`, `GET /nfts/:id`, `GET /nfts/:id/related` |
| Favoritos | `GET /favorites`, `PUT /favorites/:nftId`, `DELETE /favorites/:nftId` |
| Carrinho | `GET /cart`, `POST /cart/items`, `PATCH /cart/items/:id`, `DELETE /cart/items/:id` |
| Cupom | `PUT /cart/coupon`, `DELETE /cart/coupon` |
| Cotação | `GET /cart/quote?network=` |
| Carteiras | `GET /wallets`, `PUT /wallets/:id` |
| Conexão | `GET`, `PUT` e `DELETE /wallet-connection` |
| Pedidos | `GET /orders`, `GET /orders/:id`, `POST /orders` com `Idempotency-Key` |
| Perfil | `GET /profile`, `PUT /profile`, `PUT /profile/password` |

Todas usam o prefixo `/api`. Erros seguem `{ code, message, fields? }`; a lista de códigos está em `src/contracts/error.ts`. Valores em ETH trafegam como strings decimais e são calculados com `big.js`.

## Eventos

| Evento | Direção | Conteúdo |
| --- | --- | --- |
| `nft.updated` | servidor → todos | `{ id, resourceId, version, data: Nft }` |
| `order.updated` | servidor → dono do pedido | `{ id, resourceId, version, data: Order }` |
| `session.start` | cliente → servidor | Token que identifica a conexão |

Transporte: WebSocket do `socket.io-client`, interceptado por `@mswjs/socket.io-binding`. Limitações: sem polling, sem namespaces e sem heartbeat do binding. O mock envia o ping do Engine.IO a cada 20 s.

## Sessão

- O token fica em `kurio-session` no `localStorage` e é enviado como Bearer. Senhas são guardadas como hash bcrypt.
- Login e cadastro são um modal controlado por `?auth=`. A pessoa continua na mesma página, e a rota privada retoma depois do login.
- Um `401 session_expired` só encerra a sessão se a requisição foi enviada com o token atual.
- Logout e expiração cancelam e removem as consultas privadas e reiniciam o socket. A chave de cache privada inclui o token.
- Se a sessão expira no checkout, os dados digitados ficam em memória para o mesmo usuário. No logout, são apagados.

## Carrinho e cotação

- O carrinho pertence ao usuário ou a um visitante identificado por `X-Guest-Id`. No login, o servidor soma os itens do visitante, limitados ao estoque, e o cliente recebe outro identificador.
- Alterações usam atualização otimista, são executadas em fila e revalidam o servidor após a última.
- A cotação da API é a referência. Seu `id` representa itens, versões, cupom e rede; qualquer mudança exige nova confirmação.

## Pedidos e idempotência

- A chave de idempotência é o `checkoutId` da cotação, que só muda quando o pedido termina. Por isso ela sobrevive a cliques repetidos, timeout e refresh.
- A mesma chave com o mesmo conteúdo devolve o mesmo pedido; com outro conteúdo, `409 idempotency_conflict`.
- Um pedido pendente redireciona `/pagamento` para `/pedidos/:id`. Estados terminais não mudam.
- O recibo é um snapshot. A confirmação remove do carrinho só as quantidades compradas.

## Cache e reconciliação

- A URL guarda filtros, ordenação e página. Cada combinação tem sua chave e o `signal` cancela respostas obsoletas.
- Eventos só substituem o cache quando a versão é maior, o que descarta duplicatas e eventos antigos.
- O socket só conecta depois que os listeners estão registrados. Ao conectar ou reconectar, as consultas ativas são revalidadas via REST.
- Um evento recebido durante uma consulta reinicia essa consulta, para que uma resposta anterior não o sobrescreva.
- Consultas têm até duas novas tentativas, exceto em erros 4xx.
- Pedidos são reenviados automaticamente apenas quando a resposta se perde, sempre com a mesma chave.

## Cenários e persistência

O banco simulado é um store zustand persistido em `kurio-mock-db`, usado por REST e eventos. Trocar a versão do schema recria o estado inicial. Os mocks são executados na página, então abas diferentes não trocam eventos entre si.

## Decisões de UX e desvios do Figma

- A "Lista de interesse" do menu da conta, do rodapé e da aba mobile abre os favoritos. Não há frame para essa tela, então ela reutiliza os cartões do catálogo.
- Ações fora do escopo, como Criadores, Aprenda, login social, newsletter e páginas editoriais, informam que o recurso não está disponível.
- Os pontos do destaque inicial trocam entre três NFTs; o Figma mostra apenas o primeiro.
- Filtros mostram contagens reais; imagens são quadradas; textos trocados de contrato e direitos autorais foram corrigidos.
- A ordenação mobile fica no painel de filtros. Tablet usa o layout mobile.
- Os modais de acesso escurecem o fundo e têm botão de fechar no mobile.
- O cabeçalho autenticado mostra o usuário no lugar de "Entrar".
- O carrinho mostra a edição ao lado do token e o contador soma quantidades. No mobile, a lixeira fica no canto do cartão, porque no Figma ela sobrepõe o botão de aumentar.
- Conexão e revisão são diálogos adicionais exigidos pelo fluxo. No mobile, o pagamento usa as carteiras cadastradas; sem carteira, exibe o formulário.
- A opção WalletConnect usa o nome em vez da etiqueta cortada. A taxa varia com a rede.
- Perfil, carteiras e confirmação em mobile não têm frame e reorganizam o conteúdo em uma coluna.
- Alguns ícones foram substituídos por Lucide e `react-icons`.
- O nome da rede do NFT e a rede da carteira são independentes na simulação.

## Animações

Transições entre páginas usam a View Transitions API pelo TanStack Router, com a imagem do cartão se transformando na imagem do detalhe. As demais usam CSS e `@formkit/auto-animate` nas listas. Navegadores sem suporte mostram a troca direta, e a preferência por movimento reduzido desativa tudo.

O detalhe abre com os dados já carregados no catálogo enquanto a API responde, e rotas e dados são pré-carregados ao passar o ponteiro sobre um link.

Painéis fixos no mobile só são fixados em telas com pelo menos 640 px de altura, para não cobrir o conteúdo com zoom.

## Performance

Os resultados estão em `lighthouse/SUMMARY.md`. Acessibilidade, boas práticas e SEO atingem as metas nos dois perfis; performance atinge no desktop.

No mobile, a performance fica abaixo de 90 por causa do LCP. O MSW precisa ser baixado e registrado antes da aplicação e pesa cerca de 170 KB comprimidos, dos quais cerca de 40% não são executados. Só então a aplicação é carregada e os dados são solicitados. TBT e CLS estão dentro das metas. Sem os mocks no build, essa etapa deixaria de existir, mas o desafio exige que eles estejam presentes.

Medidas adotadas: bcrypt e diálogo de acesso carregados sob demanda, divisão de código por rota, imagens WebP com dimensões e carregamento tardio. Pré-carregar os chunks, pré-carregar a imagem principal e agrupar bibliotecas foram testados e não melhoraram a pontuação.

## Limitações

- Testes executados em Chromium. Safari e Firefox não foram verificados.
- O avatar aceita até 500 KB por ser persistido no `localStorage`.
- Os testes visuais foram gerados em macOS e podem diferir em outros sistemas.
