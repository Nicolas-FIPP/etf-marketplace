import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('list', { name: 'NFTs' })).toBeVisible()
  await page.waitForFunction(() => window.mockServer.connectedClients() > 0)
})

test('keeps combined filters in the URL across history and refresh', async ({ page }) => {
  await page.getByLabel('Página 2').click()
  await expect(page).toHaveURL(/page=2/)

  await page.getByText('Música').first().click()
  await expect(page).not.toHaveURL(/page=2/)
  await page.getByText('Polygon').click()
  await expect(page).toHaveURL(/music.*polygon/)

  await page.reload()
  await expect(page.getByRole('checkbox', { name: 'Música' })).toBeChecked()
  await expect(page.getByRole('checkbox', { name: 'Polygon' })).toBeChecked()

  await page.goBack()
  await expect(page.getByRole('checkbox', { name: 'Polygon' })).not.toBeChecked()
  await page.goBack()
  await expect(page.getByLabel('Página 2')).toHaveAttribute('aria-current', 'page')
})

test('sorts by price', async ({ page }) => {
  await page.getByRole('combobox', { name: 'Ordenar por' }).click()
  await page.getByRole('option', { name: 'Menor preço' }).click()

  await expect(
    page.getByRole('list', { name: 'NFTs' }).getByRole('listitem').first(),
  ).toContainText('0.02 ETH')
})

test('searches and shows the empty state', async ({ page }) => {
  const search = async (term: string) => {
    await page.getByRole('button', { name: 'Buscar' }).click()
    await page.getByRole('dialog').getByLabel('Buscar NFTs').fill(term)
    await page.keyboard.press('Enter')
  }

  await search('emerald')
  await expect(
    page.getByRole('list', { name: 'NFTs' }).getByRole('listitem'),
  ).toHaveCount(1)

  await search('inexistente')
  await expect(page.getByText('Nenhum NFT encontrado')).toBeVisible()
})

test('handles direct access to existing and unknown NFTs', async ({ page }) => {
  await page.goto('/nfts/nft-1')
  await expect(page.getByRole('heading', { name: 'Emerald Ape #042' })).toBeVisible()

  await page.goto('/nfts/unknown')
  await expect(page.getByText('NFT não encontrado')).toBeVisible()
})

test('updates prices in real time and ignores stale events', async ({ page }) => {
  const card = page.getByRole('link', { name: /Emerald Ape #042/ })
  await page.evaluate(() => window.mockServer.changeNft('nft-1', { price: '2.5' }))
  await expect(card).toContainText('2.50 ETH')

  await page.evaluate(async () => {
    const response = await fetch('/api/nfts/nft-1')
    const nft = await response.json()
    window.mockServer.broadcast('nft.updated', {
      id: 'stale',
      resourceId: nft.id,
      version: 1,
      data: { ...nft, price: '9.99', version: 1 },
    })
    window.mockServer.changeNft('nft-2', { price: '3.5' })
  })
  await expect(page.getByRole('link', { name: /Sage Nomad/ }).last()).toContainText(
    '3.50 ETH',
  )
  await expect(card).toContainText('2.50 ETH')
})

test('reconciles missed updates after reconnecting', async ({ page }) => {
  await page.evaluate(() => {
    window.mockServer.disconnectClients()
    window.mockServer.changeNft('nft-1', { price: '4.2' })
  })

  await expect(page.getByRole('link', { name: /Emerald Ape #042/ })).toContainText(
    '4.20 ETH',
  )
})
