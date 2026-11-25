import { persist } from 'zustand/middleware'
import { createStore } from 'zustand/vanilla'
import type { Nft } from '@/contracts/nft'
import { createCatalog } from './seed'

interface Database {
  nfts: Nft[]
}

export const db = createStore<Database>()(
  persist((): Database => ({ nfts: createCatalog() }), {
    name: 'kurio-mock-db',
    version: 1,
  }),
)

export function resetDb() {
  db.setState(db.getInitialState(), true)
}
