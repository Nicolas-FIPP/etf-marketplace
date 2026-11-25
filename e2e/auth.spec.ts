import { expect, type Page, test } from '@playwright/test'

async function login(page: Page, email: string) {
  await page.getByRole('button', { name: 'Entrar', exact: true }).first().click()
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('E-mail').fill(email)
  await dialog.getByLabel('Senha', { exact: true }).fill('Kurio@123')
  await dialog.getByRole('button', { name: 'Entrar', exact: true }).last().click()
  await expect(dialog).toBeHidden()
}

async function logout(page: Page, username: string) {
  await page.getByRole('button', { name: username }).click()
  await page.getByRole('menuitem', { name: 'Sair' }).click()
  await expect(page.getByRole('button', { name: 'Entrar' })).toBeVisible()
}

const favorite = (page: Page) => page.getByRole('button', { name: 'Favoritar' })

test.beforeEach(async ({ page }) => {
  await page.goto('/nfts/nft-1')
  await expect(page.getByRole('heading', { name: 'Emerald Ape #042' })).toBeVisible()
})

test('validates the form and rejects wrong credentials', async ({ page }) => {
  await page.goto('/login')
  const dialog = page.getByRole('dialog')
  const submit = dialog.getByRole('button', { name: 'Entrar', exact: true }).last()

  await submit.click()
  await expect(dialog.getByText('Informe um e-mail válido.')).toBeVisible()
  await expect(dialog.getByLabel('E-mail')).toBeFocused()

  await dialog.getByLabel('E-mail').fill('ana@kurio.test')
  await dialog.getByLabel('Senha', { exact: true }).fill('errada')
  await submit.click()
  await expect(dialog.getByRole('alert')).toHaveText('E-mail ou senha incorretos.')
})

test('signs up and reports conflicts', async ({ page }) => {
  await page.goto('/cadastro')
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('Nome de usuário').fill('ana')
  await dialog.getByLabel('Digite seu e-mail').fill('nova@kurio.test')
  await dialog.getByLabel('Senha', { exact: true }).fill('Kurio@456')
  await dialog.getByLabel('Confirmar senha').fill('Kurio@456')
  const submit = dialog.getByRole('button', { name: 'Criar conta' }).last()

  await submit.click()
  await expect(dialog.getByText('Este nome já está em uso.')).toBeVisible()

  await dialog.getByLabel('Nome de usuário').fill('nova')
  await submit.click()
  await expect(page.getByRole('button', { name: 'nova' })).toBeVisible()
})

test('returns to the same page and keeps the session after refresh', async ({ page }) => {
  await login(page, 'ana@kurio.test')
  await expect(page).toHaveURL(/nfts\/nft-1$/)

  await page.reload()
  await expect(page.getByRole('button', { name: 'ana' })).toBeVisible()
})

test('asks visitors to log in before favoriting', async ({ page }) => {
  await favorite(page).click()
  await expect(page.getByRole('dialog')).toBeVisible()
})

test('isolates favorites between users', async ({ page }) => {
  await login(page, 'ana@kurio.test')
  await favorite(page).click()
  await expect(favorite(page)).toHaveAttribute('aria-pressed', 'true')
  await logout(page, 'ana')
  await expect(favorite(page)).toHaveAttribute('aria-pressed', 'false')

  await login(page, 'bruno@kurio.test')
  await expect(favorite(page)).toHaveAttribute('aria-pressed', 'false')
  await logout(page, 'bruno')

  await login(page, 'ana@kurio.test')
  await expect(favorite(page)).toHaveAttribute('aria-pressed', 'true')
})

test('rolls back a favorite when the request fails', async ({ page }) => {
  await login(page, 'ana@kurio.test')
  await page.evaluate(() => window.mockServer.failOnce('/api/favorites/:nftId'))
  await favorite(page).click()

  await expect(page.getByText('Não foi possível atualizar')).toBeVisible()
  await expect(favorite(page)).toHaveAttribute('aria-pressed', 'false')
})

test('recovers from an expired session in place', async ({ page }) => {
  await login(page, 'ana@kurio.test')
  await page.evaluate(() => window.mockServer.expireSessions())
  await favorite(page).click()

  await expect(page.getByText('Sua sessão expirou')).toBeVisible()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page).toHaveURL(/nfts\/nft-1\?auth=login/)
})
