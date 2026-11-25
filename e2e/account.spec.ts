import { expect, type Page, test } from '@playwright/test'

const button = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true })

async function login(page: Page, password = 'Kurio@123') {
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('E-mail').fill('ana@kurio.test')
  await dialog.getByLabel('Senha', { exact: true }).fill(password)
  await dialog.getByRole('button', { name: 'Entrar', exact: true }).last().click()
  await expect(dialog).toBeHidden()
}

async function fillPasswords(page: Page, current: string, next: string, repeat = next) {
  await page.getByLabel('Senha atual').fill(current)
  await page.getByLabel('Nova senha', { exact: true }).fill(next)
  await page.getByLabel('Confirmar nova senha').fill(repeat)
  await button(page, 'Salvar').click()
}

test.describe('profile', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/perfil')
    await login(page)
    await expect(page.getByLabel('Nome de usuário')).toHaveValue('ana')
  })

  test('saves the data and the avatar', async ({ page }) => {
    await page.getByLabel('Nome de usuário').fill('ana.nova')
    await page.getByLabel('Escolher avatar').setInputFiles('public/nfts/emerald-ape.webp')
    await button(page, 'Salvar').click()
    await expect(page.getByText('Perfil atualizado.')).toBeVisible()

    await page.reload()
    await expect(button(page, 'ana.nova')).toBeVisible()
    await expect(page.getByAltText('Seu avatar')).toBeVisible()
  })

  test('validates fields and reports conflicts', async ({ page }) => {
    await page.getByLabel('Nome de exibição').fill('')
    await button(page, 'Salvar').click()
    await expect(page.getByText('Preencha este campo.')).toBeVisible()

    await page.getByLabel('Nome de exibição').fill('Ana')
    await page
      .getByRole('textbox', { name: 'E-mail', exact: true })
      .fill('bruno@kurio.test')
    await button(page, 'Salvar').click()
    await expect(page.getByText('Este e-mail já está cadastrado.')).toBeVisible()
  })

  test('changes the password', async ({ page }) => {
    await fillPasswords(page, 'errada', 'Kurio@456', 'diferente')
    await expect(page.getByText('As senhas não coincidem.')).toBeVisible()

    await fillPasswords(page, 'errada', 'Kurio@456')
    await expect(page.getByText('Senha atual incorreta.')).toBeVisible()

    await fillPasswords(page, 'Kurio@123', 'Kurio@456')
    await expect(page.getByText('Perfil atualizado.')).toBeVisible()

    await button(page, 'Sair').click()
    await expect(button(page, 'Entrar')).toBeVisible()
    await expect(page).toHaveURL('/')
    await page.goto('/perfil')
    await login(page, 'Kurio@456')
    await expect(page.getByLabel('Nome de usuário')).toHaveValue('ana')
  })
})

test.describe('wallets', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/carteiras')
    await login(page)
    await expect(page.getByLabel('Apelido da carteira')).toHaveValue('Principal')
  })

  test('updates the primary wallet used in the payment', async ({ page }) => {
    await page.getByLabel('Nome do perfil').fill('perfil salvo')
    await button(page, 'Salvar carteira').click()
    await expect(page.getByText('Carteira salva.')).toBeVisible()

    await page.goto('/nfts/nft-1')
    await button(page, 'COMPRAR').click()
    await button(page, 'Conectar e finalizar').click()
    await expect(page.getByLabel('Nome do perfil')).toHaveValue('perfil salvo')
  })

  test('validates the address and reports conflicts', async ({ page }) => {
    await page.getByLabel('Endereço da carteira').fill('0x123')
    await button(page, 'Salvar carteira').click()
    await expect(page.getByText('Informe um endereço 0x')).toBeVisible()

    await page
      .getByLabel('Endereço da carteira')
      .fill('0x3C91a7D2b5E8f0146C9d3A7b2E5f8D0136a4B9c7')
    await button(page, 'Salvar carteira').click()
    await expect(page.getByText('pertence a outra conta')).toBeVisible()
  })

  test('copies the primary wallet into the secondary one', async ({ page }) => {
    await page.getByLabel('Igual à carteira principal').check()
    await button(page, 'Salvar carteira').last().click()
    await expect(page.getByText('Carteira salva.')).toBeVisible()

    await page.reload()
    await expect(page.getByText(/Principal · 0xA91F/)).toBeVisible()
  })
})
