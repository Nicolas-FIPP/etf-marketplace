import { expect, type Page } from '@playwright/test'

export const button = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true })

export async function fillLogin(page: Page, email = 'ana', password = 'Kurio@123') {
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('E-mail').fill(`${email}@kurio.test`)
  await dialog.getByLabel('Senha', { exact: true }).fill(password)
  await dialog.getByRole('button', { name: 'Entrar', exact: true }).last().click()
  await expect(dialog).toBeHidden()
}

export async function connected(page: Page) {
  await page.waitForFunction(() => window.mockServer?.connectedClients() > 0)
}
