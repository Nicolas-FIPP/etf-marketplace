# Kurio — NFT Marketplace

Marketplace de NFTs em React e TypeScript, com APIs REST e eventos Socket.IO simulados na camada de rede com MSW.

## Setup

Requer Node 22 e pnpm 9.

```bash
pnpm install
pnpm exec playwright install chromium
pnpm dev
```

A aplicação abre em `http://localhost:5173`.

## Variáveis de ambiente

| Variável | Padrão | Função |
| --- | --- | --- |
| `VITE_ENABLE_MOCKS` | `true` | Ativa o MSW, inclusive no build de demonstração |

## Credenciais fictícias

| E-mail | Senha | Carteiras |
| --- | --- | --- |
| `ana@kurio.test` | `Kurio@123` | Principal (Ethereum) e Reserva (Polygon) |
| `bruno@kurio.test` | `Kurio@123` | Principal (Ethereum) |

Cupons: `KURIO10` (10%), `GENESIS20` (expirado). Qualquer outro código é inválido.

## Comandos

| Comando | Função |
| --- | --- |
| `pnpm dev` | Desenvolvimento com mocks |
| `pnpm build` | Build de produção e verificação de tipos |
| `pnpm preview` | Serve o build |
| `pnpm typecheck` | Verificação de tipos |
| `pnpm lint` | Biome |
| `pnpm test:e2e` | Playwright em desktop e mobile |
| `pnpm test:e2e --update-snapshots` | Atualiza a regressão visual |
| `pnpm lighthouse` | Auditoria: 3 medições por página e perfil |

O relatório HTML do Playwright fica em `playwright-report` e os traces das falhas em `test-results`. Os relatórios do Lighthouse ficam em `lighthouse/reports` e a mediana em `lighthouse/SUMMARY.md`. As imagens de referência foram geradas em macOS.

## Cenários de rede

Selecione pela URL, por exemplo `/?scenario=slow`. A escolha persiste até ser trocada.

| Cenário | Efeito |
| --- | --- |
| `normal` | Sem interferência |
| `slow` | 2 s por resposta |
| `variable` | Latência alternada (1,5 s, 100 ms, 700 ms), com respostas fora de ordem |
| `timeout` | A resposta nunca chega |
| `offline` | Falha de conexão |
| `unavailable` | HTTP 503 |

## Controle da simulação

Disponível no console como `mockServer`.

| Chamada | Efeito |
| --- | --- |
| `resetDb()` | Restaura o estado inicial; recarregue a página em seguida |
| `setNetwork('slow')` | Troca o cenário de rede |
| `setPaymentOutcome('rejected')` | Próximos pagamentos: `confirmed`, `rejected` ou `pending` |
| `settlePayments('confirmed')` | Conclui os pedidos pendentes |
| `changeNft('nft-1', { price: '2' })` | Altera preço ou edições e emite `nft.updated` |
| `expireSessions()` | Expira todas as sessões |
| `disconnectClients()` | Derruba o socket; o cliente reconecta |
| `failOnce('/api/favorites/:nftId')` | Responde 503 na próxima chamada |
| `loseResponseOnce('/api/orders')` | Processa o pedido e perde a resposta |
| `timeoutOnce('/api/orders')` | Processa o pedido e deixa a resposta expirar (10 s) |

## Reproduzir falhas

1. **Preço alterado no checkout:** abra a revisão da compra e rode `mockServer.changeNft('nft-1', { price: '2' })`.
2. **Edição esgotada:** com o item no carrinho, rode `mockServer.changeNft('nft-1', { editions: [{ id: 'fifty', name: '1/50', available: 0 }] })`.
3. **Pagamento recusado:** `mockServer.setPaymentOutcome('rejected')` antes de assinar.
4. **Resposta perdida:** `mockServer.loseResponseOnce('/api/orders')` antes de assinar; um único pedido é criado.
5. **Pedido pendente:** `mockServer.setPaymentOutcome('pending')`, compre, recarregue e conclua com `mockServer.settlePayments('confirmed')`.
6. **Sessão expirada:** `mockServer.expireSessions()` e execute uma ação autenticada.
7. **Rollback de favorito:** `mockServer.failOnce('/api/favorites/:nftId')` e favorite.

Arquitetura, contratos e desvios do Figma: [ARCHITECTURE.md](./ARCHITECTURE.md).
