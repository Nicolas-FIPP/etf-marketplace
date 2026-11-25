import { updateNft } from './db/nfts'
import { resetDb } from './db/store'
import { expireSessions } from './db/users'
import { setNetwork } from './network'
import { publishNft, setPaymentOutcome, settlePayments } from './payments'
import { broadcast, connectedClients, disconnectClients } from './realtime/server'

function changeNft(...args: Parameters<typeof updateNft>) {
  publishNft(updateNft(...args))
}

export const mockServer = {
  changeNft,
  setNetwork,
  setPaymentOutcome,
  settlePayments,
  broadcast,
  connectedClients,
  disconnectClients,
  expireSessions,
  resetDb,
}

export type MockServer = typeof mockServer & {
  failOnce: (path: string) => void
  loseResponseOnce: (path: string) => void
}
