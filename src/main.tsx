import { env } from './config/env'

if (env.mocksEnabled) {
  const { startMocks } = await import('./mocks/browser')
  await startMocks()
}

const { renderApp } = await import('./app/render')
renderApp()
