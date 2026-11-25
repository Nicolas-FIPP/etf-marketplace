import { expect, test } from '@playwright/test'
import { button, fillLogin } from './helpers'

test('filters the catalog in the sheet', async ({ page }) => {
  await page.goto('/')
  await page
    .getByRole('button', { name: /filtros/i })
    .first()
    .click()
  const sheet = page.getByRole('dialog')
  await sheet.getByText('Polygon').click()
  await expect(page).toHaveURL(/networks/)
  await page.keyboard.press('Escape')
  await expect(sheet).toBeHidden()
})

test('buys from the catalog to the receipt', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /Emerald Ape #042/ }).click()
  await page.getByRole('button', { name: 'Comprar NFT', exact: true }).click()
  await expect(page).toHaveURL('/carrinho')

  await button(page, 'Conectar e finalizar').click()
  await fillLogin(page)
  await button(page, 'Conectar e finalizar').click()
  await page.getByText('Reserva').click()
  await expect(
    page.getByText('1.194 ETH').filter({ visible: true }).first(),
  ).toBeVisible()

  await button(page, 'Confirmar compra').click()
  await button(page, 'Aprovar conexão').click()
  await button(page, 'Assinar e enviar').click()
  await expect(page.getByText('Seus NFTs agora estão na sua carteira')).toBeVisible()
})

test('changes quantities and removes items', async ({ page }) => {
  await page.goto('/nfts/nft-1')
  await page.getByRole('button', { name: 'Adicionar ao carrinho' }).click()
  await expect(page.getByText('NFT adicionado ao carrinho.')).toBeVisible()

  await page.goto('/carrinho')
  await button(page, 'Aumentar quantidade').click()
  await expect(page.getByText('2.396 ETH')).toBeVisible()
  await page.getByRole('button', { name: /Remover/ }).click()
  await expect(page.getByText('Seu carrinho está vazio')).toBeVisible()
})

test('signs in from the tab bar and edits the profile', async ({ page }) => {
  await page.goto('/perfil')
  await fillLogin(page)
  await page.getByLabel('Nome de exibição').fill('Ana Mobile')
  await button(page, 'Salvar').click()
  await expect(page.getByText('Perfil atualizado.')).toBeVisible()
})

test('shows the fields with errors in the payment', async ({ page }) => {
  await page.goto('/nfts/nft-1')
  await page.getByRole('button', { name: 'Comprar NFT', exact: true }).click()
  await button(page, 'Conectar e finalizar').click()
  await fillLogin(page)
  await button(page, 'Conectar e finalizar').click()

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.getByLabel('Endereço da carteira').fill('0x123')
  await page.setViewportSize({ width: 390, height: 844 })
  await button(page, 'Confirmar compra').click()
  await expect(page.getByText('Informe um endereço 0x')).toBeVisible()
})

test('keeps the content reachable on short screens', async ({ page }) => {
  await page.setViewportSize({ width: 720, height: 450 })
  await page.goto('/nfts/nft-1')
  await page.getByRole('button', { name: 'Comprar NFT', exact: true }).click()
  await expect(page).toHaveURL('/carrinho')
  await expect(page.getByRole('complementary', { name: 'Resumo' })).not.toHaveCSS(
    'position',
    'fixed',
  )
})
