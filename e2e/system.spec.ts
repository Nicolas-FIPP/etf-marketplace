import { expect, test } from '@playwright/test'

declare global {
  interface Window {
    mockServer: { disconnectClients: () => void }
  }
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Socket: online')).toBeVisible()
})

test('serves REST through MSW', async ({ page }) => {
  await expect(page.getByText('API: ok')).toBeVisible()
})

test('reconnects after losing the connection', async ({ page }) => {
  await page.evaluate(() => window.mockServer.disconnectClients())

  await expect(page.getByText('Socket: offline')).toBeVisible()
  await expect(page.getByText('Socket: online')).toBeVisible()
})

test('stays connected past the ping timeout', async ({ page }) => {
  test.slow()
  const offline = page.getByText('Socket: offline').waitFor({ timeout: 35_000 })

  await expect(offline).rejects.toThrow('Timeout')
})
