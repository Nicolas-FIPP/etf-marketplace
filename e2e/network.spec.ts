import { expect, test } from '@playwright/test'
import { button, connected } from './helpers'

test('shows skeletons while the catalog is slow', async ({ page }) => {
  await page.goto('/?scenario=slow')
  await expect(page.locator('[data-slot=skeleton]').first()).toBeVisible()
  await expect(page.getByRole('link', { name: /Emerald Ape/ })).toBeVisible()
  await expect(page.locator('[data-slot=skeleton]')).toHaveCount(0)
})

test('shows skeletons in the detail and in the cart', async ({ page }) => {
  await page.goto('/nfts/nft-1?scenario=slow')
  await expect(page.getByRole('status', { name: 'Carregando NFT' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Emerald Ape #042' })).toBeVisible()

  await page.goto('/carrinho')
  await expect(page.getByRole('status', { name: 'Carregando carrinho' })).toBeVisible()
})

for (const scenario of ['offline', 'unavailable']) {
  test(`recovers from ${scenario} after retrying`, async ({ page }) => {
    await page.clock.install()
    await page.goto(`/?scenario=${scenario}`)
    await page.clock.runFor(5_000)
    await expect(page.getByText('Não foi possível carregar os dados.')).toBeVisible()

    await page.evaluate(() => window.mockServer.setNetwork('normal'))
    await button(page, 'Tentar novamente').click()
    await expect(page.getByRole('link', { name: /Emerald Ape/ })).toBeVisible()
  })
}

test('gives up after a timeout and recovers', async ({ page }) => {
  await page.clock.install()
  await page.goto('/?scenario=timeout')
  await expect(page.locator('[data-slot=skeleton]').first()).toBeVisible()
  for (let attempt = 0; attempt < 5; attempt++) await page.clock.runFor(10_000)
  await expect(page.getByText('Não foi possível carregar os dados.')).toBeVisible()

  await page.evaluate(() => window.mockServer.setNetwork('normal'))
  await button(page, 'Tentar novamente').click()
  await expect(page.getByRole('link', { name: /Emerald Ape/ })).toBeVisible()
})

test('ignores responses that arrive out of order', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('link', { name: /Emerald Ape/ })).toBeVisible()
  await page.evaluate(() => window.mockServer.setNetwork('variable'))

  await button(page, 'Novos lançamentos').first().click()
  await button(page, 'Em alta').first().click()
  await expect(page).toHaveURL(/tab=trending/)
  await page.waitForTimeout(2_000)
  await expect(page.getByRole('link', { name: /Sage Nomad #009/ })).toHaveCount(1)
})

test('keeps the socket alive beyond the heartbeat timeout', async ({ page }) => {
  test.setTimeout(60_000)
  await page.goto('/nfts/nft-1')
  await connected(page)
  await page.waitForTimeout(48_000)

  await page.evaluate(() => window.mockServer.changeNft('nft-1', { price: '5' }))
  await expect(page.getByText('5.00 ETH').first()).toBeVisible()
})

test('ignores duplicated and stale events', async ({ page }) => {
  await page.goto('/nfts/nft-1')
  await connected(page)
  await page.evaluate(() => window.mockServer.changeNft('nft-1', { price: '5' }))
  await expect(page.getByText('5.00 ETH').first()).toBeVisible()

  await page.evaluate(async () => {
    const nft = await (await fetch('/api/nfts/nft-1')).json()
    const stale = { ...nft, version: 1, price: '1' }
    for (const data of [nft, stale]) {
      window.mockServer.broadcast('nft.updated', {
        id: `${data.id}:${data.version}`,
        resourceId: data.id,
        version: data.version,
        data,
      })
    }
    window.mockServer.changeNft('nft-2', { price: '8' })
  })
  await expect(page.getByText('8.00 ETH').first()).toBeVisible()
  await expect(page.getByText('5.00 ETH').first()).toBeVisible()
})
