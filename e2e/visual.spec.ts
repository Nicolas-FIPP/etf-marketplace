import { expect, type Page, test } from '@playwright/test'
import { fillLogin } from './helpers'

test.use({ reducedMotion: 'reduce' })

async function ready(page: Page, text: string) {
  await expect(page.getByText(text).filter({ visible: true }).first()).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
}

async function fillCart(page: Page) {
  await page.goto('/login')
  await fillLogin(page)
  await page.evaluate(async () => {
    const { token } = JSON.parse(localStorage.getItem('kurio-session') ?? '').state
    for (const [nftId, quantity] of [
      ['nft-1', 2],
      ['nft-5', 6],
      ['nft-6', 9],
    ]) {
      await fetch('/api/cart/items', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ nftId, editionId: 'fifty', quantity }),
      })
    }
  })
}

test('matches the home page', async ({ page }) => {
  await page.goto('/')
  await ready(page, 'Emerald Ape #042')
  await expect(page).toHaveScreenshot('inicio.png')
})

test('matches the detail page', async ({ page }) => {
  await page.goto('/nfts/nft-1')
  await ready(page, 'Emerald Ape #042')
  await expect(page).toHaveScreenshot('detalhe.png')
})

test('matches the cart page', async ({ page }) => {
  await fillCart(page)
  await page.goto('/carrinho')
  await ready(page, '26.846 ETH')
  await expect(page).toHaveScreenshot('carrinho.png')
})

test('matches the payment page', async ({ page }) => {
  await fillCart(page)
  await page.goto('/pagamento')
  await ready(page, '26.846 ETH')
  await expect(page).toHaveScreenshot('pagamento.png')
})
