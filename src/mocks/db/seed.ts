import { collections, type Nft, networks } from '@/contracts/nft'

const CATALOG_SIZE = 36
const FIRST_LISTING = Date.UTC(2026, 8, 1)
const DAY = 86_400_000

const images = ['emerald-ape', 'sage-nomad', 'neon-vessel', 'golden-beat']

const featured = [
  { name: 'Emerald Ape #042', image: 'emerald-ape', price: '1.19' },
  { name: 'Sage Nomad #009', image: 'sage-nomad', price: '1.69' },
  {
    name: 'Neon Vessel #552',
    image: 'neon-vessel',
    price: '1.99',
    previousPrice: '2.29',
  },
  { name: 'Cosmic Bloom #118', image: 'sage-nomad', price: '1.29' },
  { name: 'Violet Nomad #314', image: 'sage-nomad', price: '1.39' },
  { name: 'Ivory Baron #088', image: 'neon-vessel', price: '1.79' },
  { name: 'Golden Beat #207', image: 'golden-beat', price: '0.99' },
  { name: 'Golden Echo #183', image: 'golden-beat', price: '1.09' },
  { name: 'Golden Signal #160', image: 'golden-beat', price: '0.39' },
]

function pick<T>(items: readonly T[], index: number) {
  return items[index % items.length] as T
}

function createNft(index: number): Nft {
  const highlight = featured[index]
  const number = String(index + 1).padStart(3, '0')

  return {
    id: `nft-${number}`,
    name: highlight?.name ?? `Kurio Genesis #${number}`,
    description: 'Arte digital colecionável com procedência verificada.',
    creator: pick(['Aurora Lab', 'Mono Studio', 'Lia Prado'], index),
    image: `/nfts/${highlight?.image ?? pick(images, index)}.webp`,
    collection: pick(collections, index),
    network: pick(networks, Math.floor(index / 2)),
    price: highlight?.price ?? (0.02 + index * 0.34).toFixed(2),
    previousPrice: highlight?.previousPrice ?? null,
    trending: index % 4 === 0,
    rare: highlight?.name.startsWith('Neon') ?? false,
    listedAt: new Date(FIRST_LISTING - index * DAY).toISOString(),
    editions: [
      { id: 'standard', name: 'Padrão', available: 10 },
      { id: 'rare', name: 'Rara', available: index % 5 },
    ],
    version: 1,
  }
}

export function createCatalog() {
  return Array.from({ length: CATALOG_SIZE }, (_, index) => createNft(index))
}
