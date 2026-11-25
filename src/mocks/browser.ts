import { setupWorker } from 'msw/browser'
import { mockServer } from './control'
import { healthHandlers } from './handlers/health'
import { nftHandlers } from './handlers/nfts'
import { realtimeHandlers } from './realtime/server'

const worker = setupWorker(...healthHandlers, ...nftHandlers, ...realtimeHandlers)

export async function startMocks() {
  await worker.start({ onUnhandledRequest: 'bypass', quiet: true })
  Object.assign(window, { mockServer })
}
