import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/nfts/nft-001')
  await expect(page.getByRole('heading', { name: 'Emerald Ape #042' })).toBeVisible()
  await page.waitForFunction(() => window.mockServer.connectedClients() > 0)
})

test('limits the quantity to the selected edition', async ({ page }) => {
  await page.getByText('1/10', { exact: true }).first().click()
  const increase = page.getByRole('button', { name: 'Aumentar quantidade' })
  for (let clicks = 0; clicks < 3; clicks++) await increase.click()

  await expect(page.getByRole('status', { name: 'Quantidade' })).toHaveText('4')
  await expect(increase).toBeDisabled()
})

test('blocks unavailable editions', async ({ page }) => {
  await page.goto('/nfts/nft-002')

  await expect(page.getByRole('radio', { name: '1/1 esgotada' })).toBeDisabled()
  await expect(page.getByRole('radio', { name: '1/50' })).toBeChecked()
})

test('reacts to price and availability changes', async ({ page }) => {
  await page.evaluate(() =>
    window.mockServer.changeNft('nft-001', {
      price: '2.75',
      editions: [{ id: 'fifty', name: '1/50', available: 0 }],
    }),
  )

  await expect(page.getByText('2.75 ETH').first()).toBeVisible()
  await expect(page.getByRole('button', { name: 'ESGOTADO' })).toBeDisabled()
})

test('zooms the image and returns focus', async ({ page }) => {
  const zoom = page.getByRole('button', { name: 'Ampliar imagem' })
  await zoom.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(zoom).toBeFocused()
})

test('opens another NFT from the collection', async ({ page }) => {
  await page.getByRole('link', { name: /Sage Nomad/ }).click()
  await expect(
    page.getByRole('heading', { level: 1, name: 'Sage Nomad #009' }),
  ).toBeVisible()
})
