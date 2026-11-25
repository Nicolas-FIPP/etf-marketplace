import Big from 'big.js'
import {
  collections,
  type Nft,
  type NftFilters,
  type NftPage,
  networks,
} from '@/contracts/nft'
import { db } from './store'

const PAGE_SIZE = 9
const RELATED_LIMIT = 15
const NEW_LISTINGS_LIMIT = Date.UTC(2026, 7, 20)

type Sorter = (a: Nft, b: Nft) => number

const sorters: Record<NftFilters['sort'], Sorter> = {
  recent: (a, b) => b.listedAt.localeCompare(a.listedAt),
  'price-asc': (a, b) => Big(a.price).cmp(b.price),
  'price-desc': (a, b) => Big(b.price).cmp(a.price),
}

const tabFilters: Record<NftFilters['tab'], (nft: Nft) => boolean> = {
  all: () => true,
  new: (nft) => Date.parse(nft.listedAt) >= NEW_LISTINGS_LIMIT,
  trending: (nft) => nft.trending,
}

function matches(nft: Nft, filters: NftFilters) {
  const { search, collections, networks, minPrice, maxPrice, tab } = filters

  return (
    tabFilters[tab](nft) &&
    (!search || nft.name.toLowerCase().includes(search.toLowerCase())) &&
    (!collections?.length || collections.includes(nft.collection)) &&
    (!networks?.length || networks.includes(nft.network)) &&
    (!minPrice || Big(nft.price).gte(minPrice)) &&
    (!maxPrice || Big(nft.price).lte(maxPrice))
  )
}

function countBy<Key extends 'collection' | 'network'>(
  nfts: Nft[],
  key: Key,
  values: readonly Nft[Key][],
) {
  const entries = values.map((value) => [
    value,
    nfts.filter((nft) => nft[key] === value).length,
  ])
  return Object.fromEntries(entries) as Record<Nft[Key], number>
}

export function listNfts(filters: NftFilters): NftPage {
  const { nfts } = db.getState()
  const found = nfts.filter((nft) => matches(nft, filters)).sort(sorters[filters.sort])

  const totalPages = Math.max(1, Math.ceil(found.length / PAGE_SIZE))
  const page = Math.min(filters.page, totalPages)
  const start = (page - 1) * PAGE_SIZE

  return {
    items: found.slice(start, start + PAGE_SIZE),
    page,
    totalPages,
    total: found.length,
    facets: {
      collections: countBy(nfts, 'collection', collections),
      networks: countBy(nfts, 'network', networks),
    },
  }
}

export function findNft(id: string) {
  return db.getState().nfts.find((nft) => nft.id === id)
}

export function listRelated({ id, series }: Nft) {
  return db
    .getState()
    .nfts.filter((nft) => nft.series === series && nft.id !== id)
    .slice(0, RELATED_LIMIT)
}

export function updateNft(id: string, changes: Partial<Pick<Nft, 'price' | 'editions'>>) {
  const current = findNft(id)
  if (!current) throw new Error(`NFT ${id} not found`)

  const updated: Nft = { ...current, ...changes, version: current.version + 1 }
  db.setState(({ nfts }) => ({
    nfts: nfts.map((nft) => (nft.id === id ? updated : nft)),
  }))

  return updated
}
