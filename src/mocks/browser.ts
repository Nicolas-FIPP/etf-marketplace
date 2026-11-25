import { setupWorker } from 'msw/browser'
import { healthHandlers } from './handlers/health'
import { disconnectClients, realtimeHandlers } from './realtime/server'

const worker = setupWorker(...healthHandlers, ...realtimeHandlers)

export async function startMocks() {
  await worker.start({ onUnhandledRequest: 'bypass', quiet: true })
  Object.assign(window, { mockServer: { disconnectClients } })
}
