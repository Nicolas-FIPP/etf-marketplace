import { sortBy } from 'es-toolkit'
import type { Connection, Wallet } from '@/contracts/wallet'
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

export function isAddressTaken(userId: string, address: string) {
  return Object.entries(db.getState().wallets).some(
    ([owner, wallets]) =>
      owner !== userId && wallets.some((wallet) => wallet.address === address),
  )
}

export function saveWallet(userId: string, wallet: Wallet) {
  const others = listWallets(userId).filter(({ id }) => id !== wallet.id)

  db.setState(({ wallets }) => ({
    wallets: { ...wallets, [userId]: sortBy([...others, wallet], ['id']) },
  }))
}
