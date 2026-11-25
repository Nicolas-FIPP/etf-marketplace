import { setupWorker } from 'msw/browser'
import { mockServer } from './control'
import { failingHandler } from './failures'
import { favoriteHandlers } from './handlers/favorites'
import { nftHandlers } from './handlers/nfts'
import { sessionHandlers } from './handlers/session'
import { realtimeHandlers } from './realtime/server'

const worker = setupWorker(
  ...nftHandlers,
  ...sessionHandlers,
  ...favoriteHandlers,
  ...realtimeHandlers,
)

const failOnce = (path: string) => worker.use(failingHandler(path))

export async function startMocks() {
  await worker.start({ onUnhandledRequest: 'bypass', quiet: true })
  Object.assign(window, { mockServer: { ...mockServer, failOnce } })
}
