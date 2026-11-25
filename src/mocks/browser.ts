import { setupWorker } from 'msw/browser'
import { mockServer } from './control'
import { failingHandler, lostResponseHandler, timeoutHandler } from './failures'
import { cartHandlers } from './handlers/cart'
import { favoriteHandlers } from './handlers/favorites'
import { nftHandlers } from './handlers/nfts'
import { orderHandlers } from './handlers/orders'
import { profileHandlers } from './handlers/profile'
import { sessionHandlers } from './handlers/session'
import { walletHandlers } from './handlers/wallets'
import { applyScenarioFromUrl, networkHandlers } from './network'
import { resumePayments } from './payments'
import { realtimeHandlers } from './realtime/server'

const worker = setupWorker(
  ...networkHandlers,
  ...nftHandlers,
  ...sessionHandlers,
  ...favoriteHandlers,
  ...cartHandlers,
  ...walletHandlers,
  ...orderHandlers,
  ...profileHandlers,
  ...realtimeHandlers,
)

const failures = {
  failOnce: (path: string) => worker.use(failingHandler(path)),
  loseResponseOnce: (path: string) => worker.use(lostResponseHandler(path)),
  timeoutOnce: (path: string) => worker.use(timeoutHandler(path)),
}

export type Failures = typeof failures

export async function startMocks() {
  await worker.start({ onUnhandledRequest: 'bypass', quiet: true })
  Object.assign(window, { mockServer: { ...mockServer, ...failures } })
  applyScenarioFromUrl()
  resumePayments()
}
