import Big from 'big.js'
import { subDays } from 'date-fns'
import { range } from 'es-toolkit'
import { collections, type Network, type Nft, networks } from '@/contracts/nft'
import featured from './featured.json'

interface Highlight {
  name: string
  image: string
  price: string
  previousPrice?: string
  attributes?: string[]
  rare?: boolean
}

const CATALOG_SIZE = 36
const images = ['emerald-ape', 'sage-nomad', 'neon-vessel', 'golden-beat'] as const

const networkNames: Record<Network, string> = {
  ethereum: 'Ethereum',
  polygon: 'Polygon',
  solana: 'Solana',
}

const views = ['front', 'left', 'right', 'detail']

export const latestListing = new Date('2026-09-01T00:00:00Z')

function cycle<T>(items: readonly T[], index: number) {
  return items[index % items.length] as T
}

function createHighlight(index: number): Highlight {
  return {
    name: `Kurio Genesis #${index}`,
    image: cycle(images, index),
    price: Big(index - featured.length)
      .times('0.4723')
      .plus('0.02')
      .toFixed(2),
  }
}

function createNft(index: number): Nft {
  const highlight: Highlight = featured[index] ?? createHighlight(index)
  const network = cycle(networks, Math.floor(index / 2))
  const image = `/nfts/${highlight.image}.webp`

  return {
    id: `nft-${index + 1}`,
    name: highlight.name,
    description: `Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na ${networkNames[network]}, com arte desbloqueável e acesso para colecionadores.`,
    creator: 'Nova Sato',
    series: 'Kurio Apes',
    tokenId: `#0${highlight.name.split('#')[1]}`,
    contract: '0x7A42...19E8',
    attributes: highlight.attributes ?? ['Edição verificada'],
    rating: 4.8,
    reviews: 19,
    image,
    gallery: views.map((id) => ({ id, src: image })),
    collection: cycle(collections, index),
    network,
    price: highlight.price,
    previousPrice: highlight.previousPrice ?? null,
    trending: index % 4 === 0,
    rare: highlight.rare ?? false,
    listedAt: subDays(latestListing, index).toISOString(),
    defaultEdition: 'fifty',
    editions: [
      { id: 'unique', name: '1/1', available: (index + 1) % 2 },
      { id: 'ten', name: '1/10', available: 4 },
      { id: 'fifty', name: '1/50', available: 12 },
      { id: 'open', name: 'ABERTA', available: 99 },
    ],
    version: 1,
  }
}

export function createCatalog() {
  return range(CATALOG_SIZE).map(createNft)
}
