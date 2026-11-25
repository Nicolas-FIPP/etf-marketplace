import { expect, type Page, test } from '@playwright/test'

function get(page: Page, path: string) {
  return page.evaluate(async (url) => {
    const response = await fetch(url)
    return { status: response.status, body: await response.json() }
  }, `/api${path}`)
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('list', { name: 'NFTs' })).toBeVisible()
})

test('paginates the catalog', async ({ page }) => {
  const { body } = await get(page, '/nfts?page=4')

  expect(body).toMatchObject({ page: 4, totalPages: 4, total: 36 })
  expect(body.items).toHaveLength(9)
})

test('combines filters and sorts by price', async ({ page }) => {
  const query = 'collections=music&collections=gaming&networks=polygon&sort=price-desc'
  const { body } = await get(page, `/nfts?${query}`)
  const prices = body.items.map((nft: { price: string }) => Number(nft.price))

  expect(body.total).toBeGreaterThan(0)
  expect(prices).toEqual([...prices].sort((a, b) => b - a))
  for (const nft of body.items) {
    expect(['music', 'gaming']).toContain(nft.collection)
    expect(nft.network).toBe('polygon')
  }
})

test('returns an empty page when nothing matches', async ({ page }) => {
  const { body } = await get(page, '/nfts?search=inexistente')

  expect(body).toMatchObject({ items: [], total: 0 })
})

test('answers 404 for an unknown NFT', async ({ page }) => {
  const { status, body } = await get(page, '/nfts/unknown')

  expect(status).toBe(404)
  expect(body.code).toBe('not_found')
})

test('keeps changes after refresh and restores them on reset', async ({ page }) => {
  await page.evaluate(() => window.mockServer.changeNft('nft-001', { price: '2.5' }))
  await page.reload()
  await expect(page.getByRole('list', { name: 'NFTs' })).toBeVisible()
  expect((await get(page, '/nfts/nft-001')).body).toMatchObject({
    price: '2.5',
    version: 2,
  })

  await page.evaluate(() => window.mockServer.resetDb())
  expect((await get(page, '/nfts/nft-001')).body).toMatchObject({
    price: '1.19',
    version: 1,
  })
})
