import { expect, type Page, test } from '@playwright/test'

const button = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true })
const badge = (page: Page, count: number) =>
  page.getByRole('link', { name: `Carrinho, ${count} itens` }).first()

async function login(page: Page) {
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('E-mail').fill('ana@kurio.test')
  await dialog.getByLabel('Senha', { exact: true }).fill('Kurio@123')
  await dialog.getByRole('button', { name: 'Entrar', exact: true }).last().click()
  await expect(dialog).toBeHidden()
}

async function openReview(page: Page) {
  await button(page, 'Confirmar compra').click()
  await button(page, 'Aprovar conexão').click()
  await expect(page.getByText('Revise sua compra')).toBeVisible()
}

function countOrders(page: Page) {
  return page.evaluate(async () => {
    const { state } = JSON.parse(localStorage.getItem('kurio-session') ?? '')
    const response = await fetch('/api/orders', {
      headers: { Authorization: `Bearer ${state.token}` },
    })
    return (await response.json()).length
  })
}

test.beforeEach(async ({ page }) => {
  await page.goto('/nfts/nft-1')
  await button(page, 'COMPRAR').click()
  await button(page, 'Conectar e finalizar').click()
  await login(page)
  await button(page, 'Conectar e finalizar').click()
  await expect(page).toHaveURL('/pagamento')
  await expect(button(page, 'Confirmar compra')).toBeEnabled()
})

test('buys and shows the receipt only after confirmation', async ({ page }) => {
  await openReview(page)
  await button(page, 'Assinar e enviar').click()

  await expect(page.getByText('Aguardando confirmação')).toBeVisible()
  await expect(page.getByText('Seus NFTs agora estão na sua carteira')).toBeVisible()
  await expect(page.getByRole('dialog')).toContainText('1.206 ETH')

  await page.evaluate(() => window.mockServer.changeNft('nft-1', { price: '9' }))
  await page.reload()
  await expect(page.getByRole('dialog')).toContainText('1.206 ETH')

  await button(page, 'Fechar').click()
  await expect(badge(page, 0)).toBeVisible()
})

test('keeps the items when the payment is rejected', async ({ page }) => {
  await page.evaluate(() => window.mockServer.setPaymentOutcome('rejected'))
  await openReview(page)
  await button(page, 'Assinar e enviar').click()

  await expect(page.getByText('Pagamento recusado')).toBeVisible()
  await expect(badge(page, 1)).toBeVisible()
})

test('handles wallet refusal and disconnection', async ({ page }) => {
  await button(page, 'Confirmar compra').click()
  await button(page, 'Recusar').click()
  await expect(page.getByText('A conexão foi recusada pela carteira.')).toBeVisible()

  await button(page, 'Aprovar conexão').click()
  await expect(page.getByText('Revise sua compra')).toBeVisible()
  await page.keyboard.press('Escape')
  await button(page, 'Desconectar').click()
  await expect(button(page, 'Desconectar')).toBeHidden()
})

test('validates the form', async ({ page }) => {
  await page.getByLabel('Endereço da carteira').fill('0x123')
  await button(page, 'Confirmar compra').click()

  await expect(page.getByText('Informe um endereço 0x')).toBeVisible()
  await expect(page.getByRole('dialog')).toBeHidden()
})

test('requires a new confirmation when the price changes', async ({ page }) => {
  await page.waitForFunction(() => window.mockServer.connectedClients() > 0)
  await openReview(page)
  await page.evaluate(() => window.mockServer.changeNft('nft-1', { price: '2' }))

  await expect(page.getByRole('dialog')).toContainText('A cotação mudou')
  await button(page, 'Aceitar nova cotação').click()
  await button(page, 'Assinar e enviar').click()
  await expect(page.getByRole('dialog')).toContainText('2.016 ETH')
  await expect(page.getByText('Seus NFTs agora estão na sua carteira')).toBeVisible()
})

test('recovers a lost response without duplicating the order', async ({ page }) => {
  await openReview(page)
  await page.evaluate(() => window.mockServer.loseResponseOnce('/api/orders'))
  await button(page, 'Assinar e enviar').click()

  await expect(page).toHaveURL(/pedidos/)
  expect(await countOrders(page)).toBe(1)
})

test('rejects the same key with different content', async ({ page }) => {
  await openReview(page)
  await button(page, 'Assinar e enviar').click()
  await expect(page).toHaveURL(/pedidos/)

  const code = await page.evaluate(async () => {
    const session = JSON.parse(localStorage.getItem('kurio-session') ?? '').state
    const [order] = JSON.parse(localStorage.getItem('kurio-mock-db') ?? '').state.orders
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session.token}`,
        'Idempotency-Key': order.idempotencyKey,
      },
      body: JSON.stringify({ ...order.request, note: 'outra compra' }),
    })
    return (await response.json()).code
  })
  expect(code).toBe('idempotency_conflict')
})

test('recovers a pending order after refresh and reconnection', async ({ page }) => {
  await page.evaluate(() => window.mockServer.setPaymentOutcome('pending'))
  await openReview(page)
  await button(page, 'Assinar e enviar').click()
  await expect(page.getByText('Aguardando confirmação')).toBeVisible()

  await page.goto('/pagamento')
  await expect(page).toHaveURL(/pedidos/)

  await page.evaluate(() => {
    window.mockServer.disconnectClients()
    window.mockServer.settlePayments('confirmed')
  })
  await expect(page.getByText('Seus NFTs agora estão na sua carteira')).toBeVisible()
})

test('keeps the typed data when the session expires', async ({ page }) => {
  await page.getByLabel('Nome do perfil').fill('perfil editado')
  await page.evaluate(() => window.mockServer.expireSessions())
  await button(page, 'Confirmar compra').click()
  await button(page, 'Aprovar conexão').click()

  await expect(page.getByText('Sua sessão expirou')).toBeVisible()
  await login(page)
  await expect(page).toHaveURL('/pagamento')
  await expect(page.getByLabel('Nome do perfil')).toHaveValue('perfil editado')
})

test('asks for login on direct access', async ({ page }) => {
  await page.evaluate(() => localStorage.removeItem('kurio-session'))
  await page.goto('/pagamento')
  await expect(page).toHaveURL('/pagamento?auth=login')
  await expect(page.getByRole('dialog')).toBeVisible()
})
