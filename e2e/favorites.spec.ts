import { expect, test } from '@playwright/test'
import { button, fillLogin } from './helpers'

test.beforeEach(async ({ page }) => {
  await page.goto('/favoritos')
  await fillLogin(page)
  await expect(page.getByText('Você ainda não favoritou nenhum NFT.')).toBeVisible()
})

test('lists and removes favorites', async ({ page }) => {
  await page.goto('/nfts/nft-1')
  await button(page, 'Favoritar').click()
  await expect(button(page, 'Favoritar')).toHaveAttribute('aria-pressed', 'true')

  await page.goto('/favoritos')
  const list = page.getByRole('list', { name: 'Favoritos' })
  await expect(list).toContainText('Emerald Ape #042')

  await button(page, 'Favoritar Emerald Ape #042').click()
  await expect(page.getByText('Você ainda não favoritou nenhum NFT.')).toBeVisible()
})

test('opens the list from the footer', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('contentinfo').getByText('Lista de interesse').click()
  await expect(page).toHaveURL('/favoritos')
})
