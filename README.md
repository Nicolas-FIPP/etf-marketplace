# Kurio, marketplace de NFTs

Frontend do desafio Kurio em React e TypeScript. Não existe backend: toda a API REST e os eventos Socket.IO são simulados pelo MSW dentro do navegador, então o projeto roda igual em desenvolvimento, nos testes e na versão publicada.

A versão publicada está em https://nft-marketplace-nu-taupe.vercel.app. Os dados simulados ficam no `localStorage` de cada navegador, então cada pessoa que abre o link começa com o banco inicial.

## Como rodar

Você precisa de Node 22 e pnpm 9. Depois de clonar:

```bash
pnpm install
pnpm exec playwright install chromium
pnpm dev
```

A aplicação sobe em `http://localhost:5173`. O único ajuste de ambiente é `VITE_ENABLE_MOCKS`, que já vem como `true` no `.env` versionado. Ele liga o MSW tanto no `dev` quanto no build, e é isso que mantém a demonstração funcionando sem servidor.

## Contas e cupons de teste

| E-mail | Senha | Carteiras cadastradas |
| --- | --- | --- |
| `ana@kurio.test` | `Kurio@123` | Principal (Ethereum) e Reserva (Polygon) |
| `bruno@kurio.test` | `Kurio@123` | Principal (Ethereum) |

O cupom `KURIO10` dá 10% de desconto e `GENESIS20` está expirado de propósito. Qualquer outro código é recusado como inválido.

## Comandos

| Comando | O que faz |
| --- | --- |
| `pnpm dev` | Servidor de desenvolvimento com os mocks |
| `pnpm build` | Build de produção seguido da checagem de tipos |
| `pnpm preview` | Serve o build localmente |
| `pnpm typecheck` | Só a checagem de tipos |
| `pnpm lint` | Biome (lint e formatação) |
| `pnpm test:e2e` | Playwright em desktop e mobile |
| `pnpm test:e2e --update-snapshots` | Regenera as imagens da regressão visual |
| `pnpm lighthouse` | Build e auditoria com 3 medições por página e perfil |

O Playwright gera o relatório HTML em `playwright-report` e guarda os traces das falhas em `test-results`. O Lighthouse salva os relatórios em `lighthouse/reports` e a mediana em `lighthouse/SUMMARY.md`. As baselines visuais foram geradas em macOS, então podem divergir alguns pixels em outro sistema.

## Cenários de rede

O cenário é escolhido pela URL, por exemplo `/?scenario=slow`, e fica salvo até você trocar de novo. Para voltar ao normal, abra `/?scenario=normal`.

| Cenário | Comportamento |
| --- | --- |
| `normal` | Respostas sem atraso extra |
| `slow` | Toda resposta demora 2 s |
| `variable` | Alterna 1,5 s, 100 ms e 700 ms, o que gera respostas fora de ordem |
| `timeout` | A resposta nunca chega e o Axios desiste em 10 s |
| `offline` | Falha de conexão |
| `unavailable` | HTTP 503 em todas as chamadas |

## Controlando a simulação pelo console

No console do navegador existe o objeto `mockServer`. É com ele que dá para provocar os casos difíceis sem mexer no código.

| Chamada | Efeito |
| --- | --- |
| `resetDb()` | Volta o banco ao estado inicial (recarregue a página depois) |
| `setNetwork('slow')` | Troca o cenário de rede sem mexer na URL |
| `setPaymentOutcome('rejected')` | Define o resultado dos próximos pagamentos: `confirmed`, `rejected` ou `pending` |
| `settlePayments('confirmed')` | Conclui os pedidos que estão pendentes |
| `changeNft('nft-1', { price: '2' })` | Altera preço ou edições e emite `nft.updated` pelo socket |
| `expireSessions()` | Invalida todas as sessões abertas |
| `disconnectClients()` | Derruba o socket; o cliente reconecta sozinho |
| `failOnce('/api/favorites/:nftId')` | Responde 503 só na próxima chamada dessa rota |
| `loseResponseOnce('/api/orders')` | Cria o pedido e descarta a resposta |
| `timeoutOnce('/api/orders')` | Cria o pedido e segura a resposta até estourar o timeout |

## Reproduzindo as falhas

Para ver a troca de preço no checkout, chegue na revisão da compra e rode `mockServer.changeNft('nft-1', { price: '2' })`. A revisão bloqueia a confirmação até você aceitar a nova cotação. Para esgotar uma edição, use `mockServer.changeNft('nft-1', { editions: [{ id: 'fifty', name: '1/50', available: 0 }] })` com o item no carrinho.

Pagamento recusado sai com `mockServer.setPaymentOutcome('rejected')` antes de assinar. Para testar idempotência, rode `loseResponseOnce('/api/orders')` ou `timeoutOnce('/api/orders')` antes de assinar: o app tenta de novo com a mesma chave e só um pedido aparece. O pedido pendente funciona com `setPaymentOutcome('pending')`; depois de comprar, recarregue a página ou chame `disconnectClients()` e finalize com `settlePayments('confirmed')`.

Sessão expirada é `mockServer.expireSessions()` seguido de qualquer ação logada. O rollback do favorito aparece com `mockServer.failOnce('/api/favorites/:nftId')` e um clique no coração.

## Deploy

O projeto está pronto para a Vercel. O `vercel.json` instala com `pnpm install --frozen-lockfile`, roda `pnpm build`, publica `dist` e reescreve qualquer rota para `index.html`, então acesso direto e refresh funcionam em todas as telas. O `mockServiceWorker.js` é um arquivo real em `public`, por isso a reescrita não o afeta.

Decisões de arquitetura, contratos, política de cache e desvios do Figma estão em [ARCHITECTURE.md](./ARCHITECTURE.md).
