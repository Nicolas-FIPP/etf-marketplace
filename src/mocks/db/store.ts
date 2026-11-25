import { persist } from 'zustand/middleware'
import { createStore } from 'zustand/vanilla'
import type { User } from '@/contracts/auth'
import type { NewCartItem } from '@/contracts/cart'
import type { Nft } from '@/contracts/nft'
import { createCatalog } from './seed'
import users from './users.json'

export interface StoredUser extends User {
  passwordHash: string
}

interface StoredSession {
  token: string
  userId: string
}

export interface StoredCart {
  items: (NewCartItem & { id: string })[]
  coupon: string | null
}

interface Database {
  nfts: Nft[]
  users: StoredUser[]
  sessions: StoredSession[]
  favorites: Record<string, string[]>
  carts: Record<string, StoredCart>
}

function createDatabase(): Database {
  return { nfts: createCatalog(), users, sessions: [], favorites: {}, carts: {} }
}

export const db = createStore<Database>()(
  persist(createDatabase, {
    name: 'kurio-mock-db',
    version: 5,
    migrate: createDatabase,
  }),
)

export function resetDb() {
  db.setState(db.getInitialState(), true)
}
