import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { button, fillLogin } from './helpers'

const pages = [
  '/',
  '/nfts/nft-1',
  '/carrinho',
  '/pagamento',
  '/perfil',
  '/carteiras',
  '/favoritos',
]

test('has no serious accessibility violations', async ({ page }) => {
  test.setTimeout(60_000)
  await page.goto('/login')
  await fillLogin(page)
  await page.goto('/nfts/nft-1')
  await button(page, 'COMPRAR').click()
  await expect(page).toHaveURL('/carrinho')

  for (const path of pages) {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    const { violations } = await new AxeBuilder({ page }).analyze()
    const serious = violations.filter(({ impact }) =>
      ['serious', 'critical'].includes(impact ?? ''),
    )
    expect
      .soft(
        serious.map(({ id, nodes }) => [id, nodes[0]?.html]),
        path,
      )
      .toEqual([])
  }
})

test('traps and restores focus in the login dialog', async ({ page }) => {
  await page.goto('/')
  const open = button(page, 'Entrar')
  await open.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog').getByLabel('E-mail')).toBeFocused()

  for (let presses = 0; presses < 12; presses++) await page.keyboard.press('Tab')
  await expect(page.locator('[role=dialog] :focus')).toHaveCount(1)

  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(open).toBeFocused()
})

test('buys using only the keyboard', async ({ page }) => {
  await page.goto('/nfts/nft-1')
  await button(page, 'COMPRAR').focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/carrinho')

  await expect(page.getByText('Resumo da carteira')).toBeVisible()
  await button(page, 'Aumentar quantidade').focus()
  await page.keyboard.press('Space')
  await expect(page.getByRole('status', { name: 'Quantidade' })).toHaveText('2')
})

test('focuses the first invalid field', async ({ page }) => {
  await page.goto('/cadastro')
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Criar conta' })
    .last()
    .click()
  await expect(page.getByRole('dialog').getByLabel('Nome de usuário')).toBeFocused()
})
