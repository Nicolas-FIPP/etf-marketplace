import { persist } from 'zustand/middleware'
import { createStore } from 'zustand/vanilla'
import type { User } from '@/contracts/auth'
import type { NewCartItem } from '@/contracts/cart'
import type { Nft } from '@/contracts/nft'
import type { NewOrder, Order } from '@/contracts/order'
import type { Profile } from '@/contracts/profile'
import type { Connection, Wallet } from '@/contracts/wallet'
import type { NetworkCondition } from '../network'
import { createCatalog } from './seed'
import users from './users.json'
import wallets from './wallets.json'

export interface StoredUser extends User {
  passwordHash: string
}

export type StoredProfile = Omit<Profile, 'username' | 'email'>

interface StoredSession {
  token: string
  userId: string
}

export interface StoredCart {
  items: (NewCartItem & { id: string })[]
  coupon: string | null
  checkoutId: string
}

export interface StoredOrder extends Order {
  userId: string
  idempotencyKey: string
  request: NewOrder
}

export type PaymentOutcome = Order['status']

interface Database {
  nfts: Nft[]
  users: StoredUser[]
  sessions: StoredSession[]
  favorites: Record<string, string[]>
  carts: Record<string, StoredCart>
  profiles: Record<string, StoredProfile>
  wallets: Record<string, Wallet[]>
  connections: Record<string, Connection>
  orders: StoredOrder[]
  paymentOutcome: PaymentOutcome
  network: NetworkCondition
}

function createDatabase(): Database {
  return {
    nfts: createCatalog(),
    users,
    sessions: [],
    favorites: {},
    carts: {},
    profiles: {},
    wallets: wallets as Database['wallets'],
    connections: {},
    orders: [],
    paymentOutcome: 'confirmed',
    network: 'normal',
  }
}

export const db = createStore<Database>()(
  persist(createDatabase, {
    name: 'kurio-mock-db',
    version: 8,
    migrate: createDatabase,
  }),
)

export function resetDb() {
  db.setState(db.getInitialState(), true)
}
