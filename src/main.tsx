import { renderApp } from './app/render'
import { env } from './config/env'
import { markNetworkReady } from './lib/network-ready'

const mocks = env.mocksEnabled
  ? import('./mocks/browser').then(({ startMocks }) => startMocks())
  : Promise.resolve()

mocks.then(markNetworkReady)
renderApp()
