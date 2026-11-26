# Arquitetura

## Organização do código

| Pasta | Conteúdo |
| --- | --- |
| `src/contracts` | Schemas zod usados pelo app, pelos mocks e pelos testes |
| `src/features` | Um diretório por domínio, com consultas, mutations, hooks e componentes |
| `src/components` | Componentes compartilhados; `ui` guarda os componentes do shadcn/ui |
| `src/lib` | Axios, Query Client, socket, formatação e hooks genéricos |
| `src/mocks` | Banco simulado, handlers REST, servidor de eventos e cenários de rede |
| `src/routes` | Rotas do TanStack Router (file-based) |
| `build` | Plugin do Vite que pré-carrega o chunk dos mocks |

Os contratos são a peça central. Cada resposta da API passa por um schema zod antes de chegar ao cache, e os handlers do MSW usam os mesmos tipos para montar as respostas. Assim, transporte, estado e interface compartilham uma única definição.

## Como o app sobe

O app não sabe que os mocks existem. O `main.tsx` renderiza a aplicação na hora e, em paralelo, carrega e inicia o MSW quando `VITE_ENABLE_MOCKS` é `true`. Enquanto o worker não fica pronto, o interceptor do Axios segura as requisições numa promessa (`networkReady`) e o socket espera para conectar. Por isso o conteúdo estático, como o hero, aparece antes de qualquer dado.

Esse paralelismo exigiu um cuidado com o Socket.IO. O `engine.io-client` guarda uma referência ao `WebSocket` global quando o módulo é importado, ou seja, antes de o MSW trocar essa referência. O socket usa então um transporte próprio (`LateBoundWebSocket`, em `src/lib/socket.ts`) que lê `globalThis.WebSocket` no momento da conexão. Sem isso, os eventos simulados nunca chegariam ao cliente.

## Contratos REST

| Recurso | Endpoints |
| --- | --- |
| Conta | `POST /users`, `POST /session`, `GET /session`, `DELETE /session` |
| NFTs | `GET /nfts`, `GET /nfts/:id`, `GET /nfts/:id/related` |
| Favoritos | `GET /favorites`, `PUT /favorites/:nftId`, `DELETE /favorites/:nftId` |
| Carrinho | `GET /cart`, `POST /cart/items`, `PATCH /cart/items/:id`, `DELETE /cart/items/:id` |
| Cupom | `PUT /cart/coupon`, `DELETE /cart/coupon` |
| Cotação | `GET /cart/quote?network=` |
| Carteiras | `GET /wallets`, `PUT /wallets/:id` |
| Conexão da carteira | `GET`, `PUT` e `DELETE /wallet-connection` |
| Pedidos | `GET /orders`, `GET /orders/:id`, `POST /orders` com `Idempotency-Key` |
| Perfil | `GET /profile`, `PUT /profile`, `PUT /profile/password` |

Todas as rotas ficam sob `/api`. Os erros têm sempre o formato `{ code, message, fields? }`, e os códigos possíveis estão em `src/contracts/error.ts`: validação, sessão inválida ou expirada, falta de permissão, recurso inexistente, conflito de estoque, conflito de idempotência e falha transitória. Valores em ETH trafegam como strings decimais e todo cálculo usa `big.js`, tanto no mock quanto na interface.

## Eventos em tempo real

| Evento | Direção | Payload |
| --- | --- | --- |
| `nft.updated` | servidor para todos | `{ id, resourceId, version, data: Nft }` |
| `order.updated` | servidor para o dono do pedido | `{ id, resourceId, version, data: Order }` |
| `session.start` | cliente para servidor | Token que identifica a conexão |

O transporte é o WebSocket do `socket.io-client`, interceptado pelo `@mswjs/socket.io-binding`. O binding não suporta polling nem namespaces e não implementa o heartbeat, então o servidor simulado envia o ping do Engine.IO a cada 20 s. Como os mocks rodam dentro da página, duas abas não trocam eventos entre si.

## Sessão

O token fica em `kurio-session` no `localStorage` e vai em cada requisição como Bearer. No mock, as senhas são guardadas como hash bcrypt, nunca em texto puro. Login e cadastro abrem num modal controlado pelo parâmetro `?auth=`, então a pessoa continua onde estava e, se tentou entrar numa rota privada, volta para ela depois de autenticar.

Um `401 session_expired` só derruba a sessão quando a requisição saiu com o token atual; uma resposta atrasada da sessão anterior não desloga ninguém. No logout ou na expiração, as consultas privadas são canceladas e removidas e o socket reinicia. As chaves de cache privadas incluem o token, o que impede que dados de um usuário apareçam para outro. Se a sessão expira no meio do checkout, o que foi digitado fica em memória e é restaurado quando o mesmo usuário entra de novo. No logout, esses dados são apagados.

## Carrinho e cotação

O carrinho pertence ao usuário logado ou a um visitante identificado pelo cabeçalho `X-Guest-Id`. No login, o servidor junta os itens do visitante aos do usuário, respeitando o estoque, e o cliente passa a usar um novo identificador de visitante.

Adicionar, alterar e remover itens usa atualização otimista com rollback. As mutations rodam em fila (`scope` do TanStack Query) e o carrinho é revalidado depois da última, para que cliques rápidos não embaralhem o resultado. A cotação vinda da API é sempre a referência do valor final. O `id` dela muda sempre que itens, versões dos NFTs, cupom ou rede mudam, e qualquer mudança obriga a pessoa a confirmar de novo antes de pagar.

## Pedidos e idempotência

A chave de idempotência é o `checkoutId` da cotação, que só muda quando um pedido termina. Ela sobrevive a cliques repetidos, a timeouts e a um refresh. Se a resposta se perde (sem resposta HTTP), o app reenvia sozinho com a mesma chave. A mesma chave com o mesmo conteúdo devolve o mesmo pedido; com conteúdo diferente, o servidor responde `409 idempotency_conflict`.

Enquanto um pedido está pendente, `/pagamento` redireciona para `/pedidos/:id`. Confirmado e recusado são estados terminais. O recibo mostra o snapshot gravado no pedido, então mudanças posteriores no catálogo não alteram valores já pagos. Depois da confirmação, só as quantidades compradas saem do carrinho.

## Cache e reconciliação

Busca, filtros, ordenação e página moram na URL, e cada combinação tem sua própria chave de cache. O `signal` do TanStack Query cancela as requisições que ficaram obsoletas, o que resolve respostas fora de ordem. O detalhe usa o item da listagem como placeholder enquanto a API responde.

Um evento só substitui o que está no cache se trouxer uma versão maior, e isso descarta tanto duplicatas quanto eventos antigos. Se um evento chega enquanto uma consulta do mesmo recurso está em andamento, essa consulta é cancelada e refeita, para que a resposta antiga não sobrescreva o dado novo. A cada conexão ou reconexão do socket, as consultas ativas são revalidadas pela API REST.

As consultas tentam de novo até duas vezes em falhas de rede e 5xx, mas não em 4xx. O `staleTime` padrão é de 30 s.

## Mocks e persistência

O banco simulado é um store zustand persistido em `kurio-mock-db`, e REST e eventos leem e escrevem no mesmo lugar. Mudar a versão do schema recria o estado inicial, e `mockServer.resetDb()` faz o mesmo sob demanda. Os cenários de rede ficam em `src/mocks/network.ts` e as falhas pontuais em `src/mocks/failures.ts`, ambos reaproveitados pelos testes.

O MSW importa o `tough-cookie` para manter um pote de cookies, e esse pacote, junto com o `tldts`, representava mais da metade do chunk dos mocks. Como a autenticação usa Bearer e nenhum handler lê cookies, o Vite troca esse pacote por uma implementação vazia (`src/mocks/cookie-jar.ts`). O chunk caiu de cerca de 170 KB para 49 KB comprimidos.

## Animações

A troca de página usa a View Transitions API pelo TanStack Router: a página antiga sai e a nova sobe, enquanto cabeçalho e tab bar ficam parados. A imagem do card se transforma na imagem do detalhe. Os carrosséis usam o Carousel do shadcn/ui (Embla) com autoplay, que pausa quando o ponteiro ou o foco entram nele. O resto é CSS: cards que sobem em sequência na troca de página ou filtro, sublinhado deslizante nas abas, elevação no hover, pulso no favorito e nos contadores e destaque no preço que muda ao vivo. Listas do carrinho e dos favoritos usam `@formkit/auto-animate`.

Com movimento reduzido ativado no sistema, todas as animações e o autoplay ficam desligados.

## Performance

A tabela completa está em `lighthouse/SUMMARY.md`. Acessibilidade, boas práticas e SEO passam das metas nos dois perfis, e performance passa no desktop e no detalhe mobile. A home mobile fica um pouco abaixo de 90, e o motivo é o LCP. A maior imagem acima da dobra é um card do catálogo, que depende dos dados da API. Antes desses dados existe uma cadeia obrigatória: baixar o app e os mocks, registrar o service worker e só então responder a requisição. Os mocks são exigidos no build auditado, então essa etapa não tem como sumir.

O que foi feito para chegar lá: o app renderiza sem esperar o MSW; o chunk dos mocks entra como `modulepreload` no HTML e baixa junto com o app; o pote de cookies do MSW foi removido; home e detalhe ficam no bundle principal, enquanto as outras rotas são carregadas sob demanda; as imagens têm versão de 400 px com `srcset`; os primeiros cards têm prioridade alta; o hero desktop não é montado no mobile; e os slides seguintes do destaque só carregam perto da primeira troca. A busca deixou de usar react-hook-form, e o menu do usuário, o diálogo de login e o bcrypt saíram do carregamento inicial.

## Decisões de UX e desvios do Figma

A "Lista de interesse" do menu da conta, do rodapé e da tab bar abre os favoritos. Não existe frame para essa tela, então ela reaproveita os cards do catálogo. Ações fora do escopo, como Criadores, Aprenda, login social, newsletter e páginas editoriais, avisam que o recurso não está disponível em vez de fingir sucesso.

Os pontos que o Figma desenha no hero, em "Mais desta coleção", no carrinho e no detalhe mobile viraram carrosséis de verdade. Cada ponto tem uma área de clique de 24 px, como pede a WCAG 2.5.8, então o espaçamento entre eles ficou um pouco maior que no layout. O destaque da home alterna três NFTs; no Figma aparece só o primeiro. No detalhe mobile, a imagem virou uma galeria deslizante com os pontos do layout. "Mais desta coleção" também aparece no mobile e no tablet, e o diário da home vira um carrossel no mobile, já que o Figma não tem essas seções nesse tamanho e elas deixariam a página mais pobre do que o desktop.

Os filtros mostram as contagens reais do catálogo, as imagens são quadradas e textos trocados no layout (contrato e direitos autorais) foram corrigidos. No mobile, a ordenação fica dentro do painel de filtros, e o tablet usa o layout mobile. Os modais de acesso escurecem o fundo e ganham botão de fechar no mobile. Com a sessão ativa, o cabeçalho mostra o nome do usuário no lugar de "Entrar".

No carrinho, a edição aparece ao lado do token e o contador do ícone soma as quantidades. No mobile, a lixeira foi para o canto do card, porque no Figma ela fica em cima do botão de aumentar. Conexão da carteira e revisão do pedido são diálogos extras que o fluxo exige. No pagamento mobile, a pessoa escolhe entre as carteiras cadastradas e, se não tiver nenhuma, vê o formulário. A opção WalletConnect mostra o nome completo em vez da etiqueta cortada, e a taxa varia com a rede escolhida.

O Figma define só 390 e 1440 px, e o layout foi verificado de 320 a 1440 px. Entre 1024 e 1280 px, a coluna de filtros fica mais estreita e a ordenação desce para baixo das abas. Abaixo de 390 px, o hero mobile, as abas e o card do carrinho reduzem fonte e imagem para caber sem cortar nada.

Perfil, carteiras e confirmação não têm frame mobile e foram reorganizados em uma coluna. Alguns ícones foram substituídos por equivalentes do Lucide e do `react-icons`. Na simulação, a rede do NFT e a rede da carteira são independentes. Os painéis fixos do mobile (resumo do carrinho e barra de compra) só ficam presos em telas com pelo menos 640 px de altura, para não esconder conteúdo com zoom.

## Limitações conhecidas

Os testes rodam só no Chromium; Safari e Firefox não foram verificados, assim como leitores de tela reais. O avatar aceita até 500 KB porque fica salvo no `localStorage`. As baselines visuais foram geradas em macOS. Fechar o modal de login cria uma entrada a mais no histórico, então o botão voltar precisa de um toque extra logo depois.
