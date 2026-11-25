import type { Connection } from '@/contracts/wallet'
import { db } from './store'

export function listWallets(userId: string) {
  return db.getState().wallets[userId] ?? []
}

export function findConnection(userId: string): Connection {
  return db.getState().connections[userId] ?? null
}

export function saveConnection(userId: string, connection: Connection) {
  db.setState(({ connections }) => ({
    connections: { ...connections, [userId]: connection },
  }))
}
