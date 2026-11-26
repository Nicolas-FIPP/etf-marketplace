import { expect, test } from '@playwright/test'
import { fillLogin } from './helpers'

const paths = [
  '/',
  '/nfts/nft-1',
  '/carrinho',
  '/pagamento',
  '/perfil',
  '/carteiras',
  '/favoritos',
]

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`fits the pages in ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/login')
    await fillLogin(page)

    for (const path of paths) {
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      expect.soft(overflow, path).toBeLessThanOrEqual(0)
    }
  })
}
