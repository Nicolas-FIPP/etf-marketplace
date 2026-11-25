import { updateNft } from './db/nfts'
import { resetDb } from './db/store'
import { expireSessions } from './db/users'
import { broadcast, connectedClients, disconnectClients } from './realtime/server'

function changeNft(...args: Parameters<typeof updateNft>) {
  const nft = updateNft(...args)

  broadcast('nft.updated', {
    id: `${nft.id}:${nft.version}`,
    resourceId: nft.id,
    version: nft.version,
    data: nft,
  })
}

export const mockServer = {
  changeNft,
  broadcast,
  connectedClients,
  disconnectClients,
  expireSessions,
  resetDb,
}

export type MockServer = typeof mockServer & { failOnce: (path: string) => void }
