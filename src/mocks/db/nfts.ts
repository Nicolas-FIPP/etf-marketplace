import Big from 'big.js'
import { isAfter, subDays } from 'date-fns'
import { chunk, countBy } from 'es-toolkit'
import type { Nft, NftFilters, NftPage } from '@/contracts/nft'
import { latestListing } from './seed'
import { db } from './store'

const PAGE_SIZE = 9
const RELATED_LIMIT = 15
const NEW_LISTING_DAYS = 12

const sorters: Record<NftFilters['sort'], (a: Nft, b: Nft) => number> = {
  recent: (a, b) => b.listedAt.localeCompare(a.listedAt),
  'price-asc': (a, b) => Big(a.price).cmp(b.price),
  'price-desc': (a, b) => Big(b.price).cmp(a.price),
}

const tabFilters: Record<NftFilters['tab'], (nft: Nft) => boolean> = {
  all: () => true,
  new: (nft) => isAfter(nft.listedAt, subDays(latestListing, NEW_LISTING_DAYS)),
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

function getFacets(nfts: Nft[]) {
  const prices = nfts.map(({ price }) => price).sort((a, b) => Big(a).cmp(b))

  return {
    collections: countBy(nfts, ({ collection }) => collection),
    networks: countBy(nfts, ({ network }) => network),
    price: { min: prices[0] ?? '0', max: prices.at(-1) ?? '0' },
  }
}

export function listNfts(filters: NftFilters): NftPage {
  const { nfts } = db.getState()
  const found = nfts.filter((nft) => matches(nft, filters)).sort(sorters[filters.sort])
  const pages = chunk(found, PAGE_SIZE)
  const totalPages = Math.max(1, pages.length)
  const page = Math.min(filters.page, totalPages)

  return {
    items: pages[page - 1] ?? [],
    page,
    totalPages,
    total: found.length,
    facets: getFacets(nfts),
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
