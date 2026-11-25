import { persist } from 'zustand/middleware'
import { createStore } from 'zustand/vanilla'
import type { Nft } from '@/contracts/nft'
import { createCatalog } from './seed'

interface Database {
  nfts: Nft[]
}

function createDatabase(): Database {
  return { nfts: createCatalog() }
}

export const db = createStore<Database>()(
  persist(createDatabase, {
    name: 'kurio-mock-db',
    version: 3,
    migrate: createDatabase,
  }),
)

export function resetDb() {
  db.setState(db.getInitialState(), true)
}
