import { expect, type Page, test } from '@playwright/test'

const increase = (page: Page) => page.getByRole('button', { name: 'Aumentar quantidade' })
const quantity = (page: Page) => page.getByRole('status', { name: 'Quantidade' })
const summary = (page: Page) => page.getByRole('complementary', { name: 'Resumo' })
const coupon = (page: Page) => page.getByLabel('Digite o código promocional...')

async function applyCoupon(page: Page, code: string) {
  await coupon(page).fill(code)
  await page.getByRole('button', { name: 'Aplicar' }).click()
}

async function login(page: Page, email: string) {
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('E-mail').fill(email)
  await dialog.getByLabel('Senha', { exact: true }).fill('Kurio@123')
  await dialog.getByRole('button', { name: 'Entrar', exact: true }).last().click()
  await expect(dialog).toBeHidden()
}

test.beforeEach(async ({ page }) => {
  await page.goto('/nfts/nft-1')
  await page.getByRole('button', { name: 'COMPRAR', exact: true }).click()
  await expect(page).toHaveURL('/carrinho')
  await expect(summary(page)).toContainText('1.206 ETH')
})

test('keeps quantities and totals after refresh', async ({ page }) => {
  await increase(page).click()
  await increase(page).click()
  await expect(summary(page)).toContainText('3.586 ETH')

  await page.reload()
  await expect(quantity(page)).toHaveText('3')
  await expect(summary(page)).toContainText('3.586 ETH')
  await expect(
    page.getByRole('link', { name: 'Carrinho, 3 itens' }).first(),
  ).toBeVisible()
})

test('removes the last item', async ({ page }) => {
  await page.getByRole('button', { name: 'Remover Emerald Ape #042' }).click()
  await expect(page.getByText('Seu carrinho está vazio')).toBeVisible()
})

test('rolls back the quantity when the request fails', async ({ page }) => {
  await page.evaluate(() => window.mockServer.failOnce('/api/cart/items/:id'))
  await increase(page).click()

  await expect(page.getByText('Serviço indisponível')).toBeVisible()
  await expect(quantity(page)).toHaveText('1')
})

test('rejects additions above the stock', async ({ page }) => {
  await page.goto('/nfts/nft-1')
  for (let clicks = 0; clicks < 11; clicks++) await increase(page).click()
  await page.getByRole('button', { name: 'COMPRAR', exact: true }).click()

  await expect(page.getByText('Estoque insuficiente. Limite: 12.')).toBeVisible()
})

test('applies and removes coupons', async ({ page }) => {
  await applyCoupon(page, 'INEXISTENTE')
  await expect(page.getByText('Código promocional inválido.')).toBeVisible()

  await applyCoupon(page, 'GENESIS20')
  await expect(page.getByText('Este código promocional expirou.')).toBeVisible()

  await applyCoupon(page, 'kurio10')
  await expect(summary(page)).toContainText('(-) 0.119')
  await expect(summary(page)).toContainText('1.087 ETH')

  await page.getByRole('button', { name: 'Remover', exact: true }).click()
  await expect(summary(page)).toContainText('1.206 ETH')
})

test('merges the visitor cart after login and isolates it on logout', async ({
  page,
}) => {
  await page.getByRole('button', { name: 'Conectar e finalizar' }).click()
  await login(page, 'ana@kurio.test')
  await expect(page).toHaveURL('/carrinho')
  await expect(quantity(page)).toHaveText('1')

  await page.getByRole('button', { name: 'ana', exact: true }).click()
  await page.getByRole('menuitem', { name: 'Sair' }).click()
  await expect(page.getByText('Seu carrinho está vazio')).toBeVisible()

  await page.getByRole('button', { name: 'Entrar', exact: true }).first().click()
  await login(page, 'ana@kurio.test')
  await expect(quantity(page)).toHaveText('1')
})

test('warns about live price and stock changes', async ({ page }) => {
  await page.waitForFunction(() => window.mockServer.connectedClients() > 0)
  await page.evaluate(() => window.mockServer.changeNft('nft-1', { price: '2.5' }))
  await expect(page.getByText('O preço de Emerald Ape #042 mudou.')).toBeVisible()
  await expect(summary(page)).toContainText('2.516 ETH')

  await page.evaluate(() =>
    window.mockServer.changeNft('nft-1', {
      editions: [{ id: 'fifty', name: '1/50', available: 0 }],
    }),
  )
  await expect(page.getByText('Edição esgotada')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Conectar e finalizar' })).toBeDisabled()
})
